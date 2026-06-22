'use client';

/* eslint-disable react-hooks/incompatible-library -- react-hook-form watch() */
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import clsx from 'clsx';
import AppButton from '@/components/ui/AppButton';
import FormErrorMessage from '@/components/form/FormErrorMessage';
import Toast from '@/components/ui/Toast';
import PasswordVisibilityField from '@/app/(auth)/_components/PasswordVisibilityField';
import { useTimedToast } from '@/hooks/useTimedToast';
import {
  superAdminSignupSchema,
  type SuperAdminSignupFormValues,
} from '@/lib/schemas/superAdminSignup.schema';
import { signUpSuperAdminApi } from '@/lib/api/auth.api';
import { formFieldText } from '@/lib/utils/formFieldText';
import { inlineFormError } from '@/lib/utils/inlineFormError';
import * as styles from '@/app/(auth)/login/login.css';

const NAME_PLACEHOLDER = '이름(기업 담당자)을 입력해주세요';
const EMAIL_PLACEHOLDER = '이메일을 입력해주세요';
const PASSWORD_PLACEHOLDER = '비밀번호를 입력해주세요';
const PASSWORD_CONFIRM_PLACEHOLDER = '비밀번호를 한 번 더 입력해주세요';
const COMPANY_PLACEHOLDER = '회사명을 입력해주세요';
const BIZ_PLACEHOLDER = '사업자 번호를 입력해주세요';

export default function SuperAdminSignupPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast, showToast, toastOpen, toastText } = useTimedToast(3000);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SuperAdminSignupFormValues>({
    resolver: zodResolver(superAdminSignupSchema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      email: '',
      password: '',
      passwordConfirm: '',
      companyName: '',
      bizNumber: '',
    },
  });

  const nameVal = watch('name');
  const emailVal = watch('email');
  const passwordVal = watch('password');
  const passwordConfirmVal = watch('passwordConfirm');
  const companyVal = watch('companyName');
  const bizVal = watch('bizNumber');

  const hasFormInput = useMemo(
    () =>
      Boolean(formFieldText(nameVal)) ||
      Boolean(formFieldText(emailVal)) ||
      Boolean(formFieldText(passwordVal)) ||
      Boolean(formFieldText(passwordConfirmVal)) ||
      Boolean(formFieldText(companyVal)) ||
      Boolean(formFieldText(bizVal)),
    [nameVal, emailVal, passwordVal, passwordConfirmVal, companyVal, bizVal],
  );

  const formValid = useMemo(
    () =>
      superAdminSignupSchema.safeParse({
        name: formFieldText(nameVal),
        email: formFieldText(emailVal),
        password: formFieldText(passwordVal),
        passwordConfirm: formFieldText(passwordConfirmVal),
        companyName: formFieldText(companyVal),
        bizNumber: formFieldText(bizVal),
      }).success,
    [nameVal, emailVal, passwordVal, passwordConfirmVal, companyVal, bizVal],
  );

  const submitDisabled = isSubmitting || !formValid;

  const onSubmit = async (body: SuperAdminSignupFormValues) => {
    try {
      setIsSubmitting(true);
      await signUpSuperAdminApi({
        email: body.email.trim(),
        name: body.name.trim(),
        companyName: body.companyName.trim(),
        bizNumber: body.bizNumber,
        password: body.password,
        passwordConfirm: body.passwordConfirm,
      });
      router.push('/login');
    } catch (error) {
      if (error instanceof Error) {
        showToast(error.message, 'error');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const nameReg = register('name');
  const emailReg = register('email');
  const passwordReg = register('password');
  const passwordConfirmReg = register('passwordConfirm');
  const companyReg = register('companyName');
  const bizReg = register('bizNumber');

  const nameInline = inlineFormError(errors.name?.message, NAME_PLACEHOLDER);
  const emailInline = inlineFormError(errors.email?.message, EMAIL_PLACEHOLDER);
  const passwordInline = inlineFormError(
    errors.password?.message,
    PASSWORD_PLACEHOLDER,
  );
  const passwordConfirmInline = inlineFormError(
    errors.passwordConfirm?.message,
    PASSWORD_CONFIRM_PLACEHOLDER,
  );
  const companyInline = inlineFormError(
    errors.companyName?.message,
    COMPANY_PLACEHOLDER,
  );
  const bizInline = inlineFormError(errors.bizNumber?.message, BIZ_PLACEHOLDER);

  return (
    <div className={styles.page}>
      {toast ? <Toast text={toastText} variant={toast.variant} isVisible={toastOpen} /> : null}
      <div className={styles.loginFrame}>
        <div className={styles.titleBlock}>
          <div className={styles.titleStack}>
            <h2 className={clsx(styles.title, hasFormInput ? styles.titleActive : undefined)}>
              기업 담당자 회원가입
            </h2>
            <p className={styles.signupNote}>
              * 그룹 내 유저는 기업 담당자의 초대 메일을 통해 가입이 가능합니다.
            </p>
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
                <label htmlFor="super-admin-name" className={styles.fieldLabel}>
                  이름(기업 담당자)
                </label>
                <div
                  className={clsx(styles.inputRow, nameInline ? styles.inputRowError : undefined)}
                >
                  <input
                    {...nameReg}
                    id="super-admin-name"
                    type="text"
                    autoComplete="name"
                    placeholder={NAME_PLACEHOLDER}
                    className={styles.textInput}
                  />
                </div>
                <FormErrorMessage message={nameInline} />
              </div>
              <div className={styles.fieldCol}>
                <label htmlFor="super-admin-email" className={styles.fieldLabel}>
                  이메일
                </label>
                <div
                  className={clsx(styles.inputRow, emailInline ? styles.inputRowError : undefined)}
                >
                  <input
                    {...emailReg}
                    id="super-admin-email"
                    type="email"
                    autoComplete="email"
                    placeholder={EMAIL_PLACEHOLDER}
                    className={styles.textInput}
                  />
                </div>
                <FormErrorMessage message={emailInline} />
              </div>
              <PasswordVisibilityField
                id="super-admin-password"
                label="비밀번호"
                placeholder={PASSWORD_PLACEHOLDER}
                errorMessage={passwordInline}
                hasValue={Boolean(passwordVal)}
                registration={passwordReg}
              />
              <PasswordVisibilityField
                id="super-admin-password-confirm"
                label="비밀번호 확인"
                placeholder={PASSWORD_CONFIRM_PLACEHOLDER}
                errorMessage={passwordConfirmInline}
                hasValue={Boolean(passwordConfirmVal)}
                registration={passwordConfirmReg}
                showAriaLabel="비밀번호 확인 보기"
                hideAriaLabel="비밀번호 확인 숨기기"
              />
              <div className={styles.fieldCol}>
                <label htmlFor="super-admin-company" className={styles.fieldLabel}>
                  회사명
                </label>
                <div
                  className={clsx(styles.inputRow, companyInline ? styles.inputRowError : undefined)}
                >
                  <input
                    {...companyReg}
                    id="super-admin-company"
                    type="text"
                    autoComplete="organization"
                    placeholder={COMPANY_PLACEHOLDER}
                    className={styles.textInput}
                  />
                </div>
                <FormErrorMessage message={companyInline} />
              </div>
              <div className={styles.fieldCol}>
                <label htmlFor="super-admin-biz" className={styles.fieldLabel}>
                  사업자 번호
                </label>
                <div className={clsx(styles.inputRow, bizInline ? styles.inputRowError : undefined)}>
                  <input
                    {...bizReg}
                    id="super-admin-biz"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    placeholder={BIZ_PLACEHOLDER}
                    className={styles.textInput}
                  />
                </div>
                <FormErrorMessage message={bizInline} />
              </div>
            </div>
            <AppButton
              nativeType="submit"
              variant="primary"
              label={isSubmitting ? '처리 중...' : '시작하기'}
              disabled={submitDisabled}
            />
          </form>
          <nav className={styles.bottomNav} aria-label="로그인 안내">
            <p className={styles.muted}>이미 계정이 있으신가요? </p>
            <Link href="/login">
              <p className={styles.signupLink}>로그인</p>
            </Link>
          </nav>
        </section>
      </div>
    </div>
  );
}
