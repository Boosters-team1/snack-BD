import SuccessClient from './SuccessClient';

interface Props {
  searchParams: Promise<{ orderId?: string; amount?: string; paymentKey?: string }>;
}

export default async function SuccessPage({ searchParams }: Props) {
  const params = await searchParams;
  return (
    <SuccessClient
      orderId={params.orderId}
      amount={params.amount}
      paymentKey={params.paymentKey}
    />
  );
}
