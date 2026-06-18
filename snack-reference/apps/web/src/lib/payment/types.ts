export interface PaymentBatch {
  groupId: string;
  totalAmount: number;
  orderName: string;
  orderIds: string[];
}
