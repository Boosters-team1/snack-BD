import MyOrderDetail from './MyOrderDetail';

interface Props {
  params: Promise<{ orderId: string }>;
}

export default async function MyOrderDetailPage({ params }: Props) {
  const { orderId } = await params;
  return <MyOrderDetail orderId={orderId} />;
}
