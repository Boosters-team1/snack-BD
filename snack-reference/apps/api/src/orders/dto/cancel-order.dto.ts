import { IsIn } from 'class-validator';

export class CancelOrderDto {
  @IsIn(['CANCELED'])
  status!: 'CANCELED';
}
