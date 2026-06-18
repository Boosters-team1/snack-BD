import FailClient from './FailClient';

interface Props {
  searchParams: Promise<{ message?: string; orderId?: string }>;
}

export default async function FailPage({ searchParams }: Props) {
  const params = await searchParams;
  return <FailClient message={params.message} orderId={params.orderId} />;
}
