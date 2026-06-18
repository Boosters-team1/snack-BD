'use client';

/* eslint-disable react-hooks/incompatible-library -- react-hook-form watch() */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import clsx from 'clsx';
import { useAuth } from '@/providers/AuthProvider';
import { loginSchema, type LoginFormValues } from '@/lib/schemas/login.schema';
import { formFieldText } from '@/lib/utils/formFieldText';
import { inlineFormError } from '@/lib/utils/inlineFormError';
import AppButton from '@/components/ui/AppButton';
import FormErrorMessage from '@/components/form/FormErrorMessage';
import Toast from '@/components/ui/Toast';
import { VisibilityOffIcon, VisibilityOnIcon } from '@/components/icons/VisibilityIcons';
import * as styles from './login.css';

const EMAIL_PLACEHOLDER = '이메일을 입력해주세요';
const PASSWORD_PLACEHOLDER = '비밀번호를 입력해주세요';

export default function LoginPage() {
  const [pwVisible, setPwVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastText, setToastText] = useState('');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onChange',
    defaultValues: { email: '', password: '' },
  });

  const emailVal = watch('email');
  const passwordVal = watch('password');
  const hasFormInput =
    Boolean(formFieldText(emailVal)) || Boolean(formFieldText(passwordVal));

  const formValid = useMemo(
    () =>
      loginSchema.safeParse({
        email: formFieldText(emailVal),
        password: formFieldText(passwordVal),
      }).success,
    [emailVal, passwordVal],
  );

  const submitDisabled = isSubmitting || !formValid;

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const onSubmit = async (body: LoginFormValues) => {
    try {
      setIsSubmitting(true);
      await login(body.email, body.password);
      router.push('/products');
    } catch (error) {
      if (error instanceof Error) {
        setToastOpen(true);
        setToastText(
          error.message === '이메일 또는 비밀번호가 일치하지 않습니다.'
            ? '이메일 또는 비밀번호가 일치하지 않습니다.'
            : '로그인 요청이 실패했습니다.',
        );
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          setToastOpen(false);
          timerRef.current = null;
        }, 3000);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const emailReg = register('email');
  const passwordReg = register('password');

  const emailInline = inlineFormError(errors.email?.message, EMAIL_PLACEHOLDER);
  const passwordInline = inlineFormError(
    errors.password?.message,
    PASSWORD_PLACEHOLDER,
  );

  return (
    <div className={styles.page}>
      <Toast text={toastText} isVisible={toastOpen} />
      <div className={styles.loginFrame}>
        <div className={styles.titleBlock}>
          <div className={styles.titleStack}>
            <h2 className={clsx(styles.title, hasFormInput ? styles.titleActive : undefined)}>로그인</h2>
          </div>
        </div>
        <section className={styles.card}>
          <form
            className={styles.form}
            onSubmit={(event) => {
              void handleSubmit(onSubmit)(event);
            }}
            noValidate
          >
            <div className={styles.fieldStack}>
              <div className={styles.fieldCol}>
                <label htmlFor="email" className={styles.fieldLabel}>
                  이메일
                </label>
                <div
                  className={clsx(styles.inputRow, emailInline ? styles.inputRowError : undefined)}
                >
                  <input
                    {...emailReg}
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder={EMAIL_PLACEHOLDER}
                    className={styles.textInput}
                  />
                </div>
                <FormErrorMessage message={emailInline} />
              </div>
              <div className={styles.fieldCol}>
                <label htmlFor="password" className={styles.fieldLabel}>
                  비밀번호
                </label>
                <div
                  className={clsx(
                    styles.passwordRow,
                    passwordInline ? styles.passwordRowError : undefined,
                  )}
                >
                  <div className={styles.passwordCol}>
                    <input
                      {...passwordReg}
                      id="password"
                      type={pwVisible ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder={PASSWORD_PLACEHOLDER}
                      className={clsx(styles.textInput, pwVisible ? undefined : styles.textInputMasked)}
                    />
                  </div>
                  <button
                    type="button"
                    className={clsx(styles.eyeBtn, passwordVal ? styles.eyeBtnOn : undefined)}
                    onClick={() => { setPwVisible((v) => !v); }}
                    aria-label={pwVisible ? '비밀번호 숨기기' : '비밀번호 보기'}
                  >
                    {pwVisible ? <VisibilityOnIcon /> : <VisibilityOffIcon />}
                  </button>
                </div>
                <FormErrorMessage message={passwordInline} />
              </div>
            </div>
            <AppButton
              nativeType="submit"
              variant="primary"
              label={isSubmitting ? '로그인 중...' : '로그인'}
              disabled={submitDisabled}
            />
          </form>
          <nav className={styles.bottomNav} aria-label="회원가입 안내">
            <p className={styles.muted}>기업 담당자이신가요? </p>
            <Link href="/signup/super-admin" className={styles.signupLink}>
              가입하기
            </Link>
          </nav>
        </section>
      </div>
    </div>
  );
}
