import Image from 'next/image';
import Link from 'next/link';
import { belowDesktopImageSizes } from '@/styles/breakpoints';
import { LANDING_BUBBLES, type LandingBubbleNarrowClass } from './landingConstants';
import * as styles from './landing.css';

const NARROW_BUBBLE_CLASS: Record<LandingBubbleNarrowClass, string> = {
  gWant: styles.gWant,
  gAdmin: styles.gAdmin,
  gVariety: styles.gVariety,
  gFast: styles.gFast,
};

function LandingBubble({ label, className }: { label: string; className: string }) {
  return (
    <div className={className}>
      <p className={styles.bubbleLabelClass}>{label}</p>
    </div>
  );
}

export function LandingContent() {
  return (
    <section className={styles.main} aria-label="스낵 랜딩">
      <div className={styles.topStack}>
        <div className={styles.logoRow}>
          <Image
            src="/ic_logo.svg"
            alt="Snack Logo"
            width={504}
            height={128}
            priority
            unoptimized
            className={styles.logoImg}
            style={{ height: 'auto' }}
          />
        </div>

        <div className={styles.mobileAuth}>
          <Link href="/login" className={styles.mobileAuthBtn}>
            로그인
          </Link>
          <Link href="/signup/super-admin" className={styles.mobileAuthBtn}>
            기업 담당자 회원가입
          </Link>
        </div>

        <p className={styles.pillOutline}>
          흩어진 간식 구매처를 통합하고, 기수별 지출을 똑똑하게 관리하세요
        </p>
      </div>

      <div className={styles.stage}>
        <div className={styles.heroSlot}>
          <div className={styles.heroBreakout}>
            <div className={styles.heroScene}>
              <div className={styles.heroImageWrap}>
                <Image
                  src="/ic_hero_landing.svg"
                  alt="스낵 서비스 일러스트"
                  fill
                  sizes={belowDesktopImageSizes('670px', '1200px')}
                  unoptimized
                  priority
                  className={styles.heroImg}
                />
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bubbleOverlay}>
          <div className={styles.bubbleGridNarrow}>
            {LANDING_BUBBLES.map((bubble) => (
              <LandingBubble
                key={bubble.id}
                label={bubble.label}
                className={`${styles.bubbleWrap} ${NARROW_BUBBLE_CLASS[bubble.narrowClass]}`}
              />
            ))}
          </div>

          <div className={styles.bubbleDesktopRows}>
            <div className={styles.bubbleRow1}>
              {LANDING_BUBBLES.slice(0, 2).map((bubble) => (
                <LandingBubble
                  key={bubble.id}
                  label={bubble.label}
                  className={styles.bubbleWrap}
                />
              ))}
            </div>
            <div className={styles.bubbleRow2}>
              {LANDING_BUBBLES.slice(2).map((bubble) => (
                <LandingBubble
                  key={bubble.id}
                  label={bubble.label}
                  className={styles.bubbleWrap}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
