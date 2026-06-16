'use client';

import { useState, type ReactNode } from 'react';
import clsx from 'clsx';
import { ChevronUpIcon } from '@/components/icons/ChevronUpIcon';
import * as styles from './orderDetailAccordion.css';

interface Props {
  title: ReactNode;
  date?: string;
  defaultOpen?: boolean;
  /** 1400px 미만에서만 접기 */
  collapsibleUntilDesktop?: boolean;
  /** 날짜를 제목 우측이 아닌 본문 상단 좌측 */
  leadingDate?: boolean;
  /** 제목 텍스트 바로 아래 구분선 */
  titleDivider?: boolean;
  children: ReactNode;
}

export default function OrderDetailAccordion({
  title,
  date,
  defaultOpen,
  collapsibleUntilDesktop,
  leadingDate,
  titleDivider,
  children,
}: Props) {
  const [open, setOpen] = useState(defaultOpen ?? true);

  const headerBtnClass = clsx(
    styles.sectionHeaderBtn,
    collapsibleUntilDesktop ? styles.sectionHeaderBtnUntilDesktop : undefined,
  );
  const chevronClass = clsx(
    styles.accordionChevron,
    collapsibleUntilDesktop ? styles.accordionChevronUntilDesktop : undefined,
    open ? undefined : styles.accordionChevronCollapsed,
  );
  const bodyCollapsedClass = collapsibleUntilDesktop
    ? styles.sectionBodyCollapsedUntilDesktop
    : styles.sectionBodyCollapsed;
  const headerDateClass = collapsibleUntilDesktop
    ? styles.sectionDateInHeaderUntilDesktop
    : styles.sectionDateInHeader;

  const showTitleDivider = Boolean(titleDivider && open);
  const showLeadingDate = Boolean(date && leadingDate && open);

  return (
    <section className={styles.sectionBlock}>
      <button
        type="button"
        className={headerBtnClass}
        aria-expanded={open}
        onClick={() => {
          setOpen((v) => !v);
        }}
      >
        <span className={styles.sectionTitle}>{title}</span>
        {date && !leadingDate ? (
          <time className={clsx(styles.sectionDate, headerDateClass)}>{date}</time>
        ) : null}
        <ChevronUpIcon className={chevronClass} />
      </button>
      {showTitleDivider ? <hr className={styles.titleBelowDivider} aria-hidden /> : null}
      <div className={clsx(styles.sectionBody, open ? undefined : bodyCollapsedClass)}>
        {showLeadingDate ? <time className={styles.sectionDateLeading}>{date}</time> : null}
        {date && !leadingDate && open ? (
          <time
            className={clsx(styles.sectionDate, styles.sectionDateTrailingInBody)}
            style={{ alignSelf: 'flex-end' }}
          >
            {date}
          </time>
        ) : null}
        {children}
      </div>
    </section>
  );
}
