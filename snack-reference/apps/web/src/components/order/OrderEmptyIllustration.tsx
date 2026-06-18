import Image from 'next/image';
import type { ReactNode } from 'react';

export interface OrderEmptyClassNames {
  wrap: string;
  artBlock: string;
  illustration: string;
  title: string;
  subtitle: string;
}

interface Props {
  title: string;
  subtitle: ReactNode;
  classNames: OrderEmptyClassNames;
  ariaLabel?: string;
  cta?: ReactNode;
}

export default function OrderEmptyIllustration({
  title,
  subtitle,
  classNames,
  ariaLabel,
  cta,
}: Props) {
  return (
    <section className={classNames.wrap} role="status" aria-label={ariaLabel}>
      <div className={classNames.artBlock}>
        <Image
          src="/ic_empty_order.svg"
          alt=""
          className={classNames.illustration}
          width={280}
          height={200}
        />
      </div>
      <h2 className={classNames.title}>{title}</h2>
      <p className={classNames.subtitle}>{subtitle}</p>
      {cta}
    </section>
  );
}
