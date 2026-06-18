import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { Role } from '@prisma/client';
import axios, { isAxiosError } from 'axios';
import { OrderPaymentService } from '../orders/order-payment.service';

interface ConfirmPaymentBody {
  paymentKey: string;
  orderId: string;
  amount: string;
  adminMessage?: string;
}

export interface TossPaymentConfirmResponse {
  orderName: string;
  method: string;
  requestedAt: string;
  approvedAt: string;
  totalAmount: number;
  suppliedAmount: number;
  vat: number;
}

@Injectable()
export class PaymentsService {
  constructor(private readonly orderPayments: OrderPaymentService) {}

  private getSecretKey(): string {
    const key = process.env.SECRET_KEY;
    if (!key) {
      throw new InternalServerErrorException('결제 시크릿 키가 설정되지 않았습니다.');
    }
    return key;
  }

  private assertAdmin(role: Role): void {
    if (role !== Role.ADMIN && role !== Role.SUPER_ADMIN) {
      throw new ForbiddenException('권한이 없습니다.');
    }
  }

  private authHeader() {
    return 'Basic ' + Buffer.from(this.getSecretKey() + ':').toString('base64');
  }

  async createPaymentGroup(orderIds: string[], companyId: number) {
    return this.orderPayments.createPaymentGroup(orderIds, companyId);
  }

  async getPaymentGroup(groupId: string, companyId: number) {
    return this.orderPayments.getPaymentGroup(groupId, companyId);
  }

  async confirmPayment(
    body: ConfirmPaymentBody,
    user: { id: string; role: Role; name?: string | null },
    companyId: number,
  ): Promise<TossPaymentConfirmResponse> {
    this.assertAdmin(user.role);

    const { paymentKey, orderId, amount } = body;
    if (!paymentKey || !orderId || !amount) {
      throw new BadRequestException('paymentKey, orderId, amount가 필요합니다.');
    }

    const batchOrders = await this.orderPayments.findOrdersByPaymentGroupId(orderId, companyId);
    if (batchOrders.length > 0) {
      return this.confirmBatchPayment(body, user, companyId, batchOrders);
    }

    const order = await this.orderPayments.getOrderByIdForCompany(orderId, companyId);
    const expectedAmount = String(order.productsPriceTotal + order.deliveryFee);
    if (expectedAmount !== amount) {
      throw new BadRequestException('결제 금액이 일치하지 않습니다.');
    }

    try {
      const response = await axios.post(
        'https://api.tosspayments.com/v1/payments/confirm',
        { orderId, amount, paymentKey },
        {
          headers: {
            Authorization: this.authHeader(),
            'Content-Type': 'application/json',
          },
        },
      );

      const toss = response.data as TossPaymentConfirmResponse;

      await this.orderPayments.recordPaymentAndFinalize({
        orderId,
        companyId,
        approverName: user.name ?? '관리자',
        adminMessage: body.adminMessage ?? order.adminMessage,
        payment: {
          paymentKey,
          orderName: toss.orderName,
          method: toss.method,
          requestedAt: toss.requestedAt,
          approvedAt: toss.approvedAt,
          totalAmount: toss.totalAmount,
          suppliedAmount: toss.suppliedAmount,
          vat: toss.vat,
        },
      });

      return toss;
    } catch (error) {
      return await this.handleConfirmError(error, orderId, companyId);
    }
  }

  private async confirmBatchPayment(
    body: ConfirmPaymentBody,
    user: { name?: string | null },
    companyId: number,
    batchOrders: { productsPriceTotal: number; deliveryFee: number }[],
  ): Promise<TossPaymentConfirmResponse> {
    const { paymentKey, orderId, amount } = body;
    const expectedTotal = batchOrders.reduce(
      (sum, o) => sum + o.productsPriceTotal + o.deliveryFee,
      0,
    );
    if (String(expectedTotal) !== amount) {
      throw new BadRequestException('결제 금액이 일치하지 않습니다.');
    }

    try {
      const response = await axios.post(
        'https://api.tosspayments.com/v1/payments/confirm',
        { orderId, amount, paymentKey },
        {
          headers: {
            Authorization: this.authHeader(),
            'Content-Type': 'application/json',
          },
        },
      );

      const toss = response.data as TossPaymentConfirmResponse;

      await this.orderPayments.recordBatchPaymentAndFinalize({
        paymentGroupId: orderId,
        companyId,
        paymentKey,
        orderName: toss.orderName,
        method: toss.method,
        requestedAt: toss.requestedAt,
        approvedAt: toss.approvedAt,
        totalAmount: toss.totalAmount,
        suppliedAmount: toss.suppliedAmount,
        vat: toss.vat,
      });

      return toss;
    } catch (error) {
      return await this.handleConfirmError(error, orderId, companyId);
    }
  }

  private async handleConfirmError(
    error: unknown,
    orderId: string,
    companyId: number,
  ): Promise<never> {
    if (isAxiosError(error) && error.response) {
      await this.orderPayments.revertOrderAfterPaymentFailure(orderId, companyId);
      const tossMessage =
        (error.response.data as { message?: string }).message ?? '결제 승인에 실패했습니다.';
      throw new BadRequestException(tossMessage);
    }

    if (
      error instanceof BadRequestException ||
      error instanceof ForbiddenException ||
      error instanceof InternalServerErrorException
    ) {
      throw error;
    }

    await this.orderPayments.revertOrderAfterPaymentFailure(orderId, companyId);
    throw new InternalServerErrorException('결제 실패');
  }

  async cancelPayment(
    orderId: string,
    user: { id: string; role: Role },
    companyId: number,
  ) {
    this.assertAdmin(user.role);
    if (!orderId) {
      throw new BadRequestException('orderId가 필요합니다.');
    }

    return this.orderPayments.cancelUnpaidOrder(orderId, companyId, user.id);
  }
}
