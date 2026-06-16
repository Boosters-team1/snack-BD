'use client';

/* eslint-disable react-hooks/incompatible-library -- react-hook-form watch() */
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { updatePassword, Role } from '@/lib/api/profile.api';
import { profileSchema, type ProfileFormValues } from '@/lib/schemas/profile.schema';
import { useAuth } from '@/providers/AuthProvider';
import ProfileField from './ProfileField';
import ProfilePasswordSection from './ProfilePasswordSection';
import ProfileSubmitButton from './ProfileSubmitButton';
import Toast from '@/components/ui/Toast';
import * as styles from './profile.css';

export default function ProfileForm() {
  const { user } = useAuth();
  const typedUser = user;
  const queryClient = useQueryClient();
  const router = useRouter();

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVariant, setToastVariant] = useState<'success' | 'error'>('success');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
    reset,
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    mode: 'onChange',
  });

  const password = watch('password');

  const hasPasswordChanged = (password?.length ?? 0) > 0;
  const isFormValid = hasPasswordChanged && isValid;

  const showToast = (message: string, variant: 'success' | 'error') => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToastMessage(message);
    setToastVariant(variant);
    setToastVisible(true);
    timerRef.current = setTimeout(() => {
      setToastVisible(false);
    }, 3000);
  };

  const updateProfile = useMutation({
    mutationFn: async (data: ProfileFormValues) => {
      if (!user) {
        throw new Error('사용자 정보를 찾을 수 없습니다.');
      }
      const pwd = data.password?.trim();
      if (!pwd) {
        throw new Error('비밀번호를 입력해주세요.');
      }
      /** 백엔드는 `/users/:id/password` 한 경로로 통일 (슈퍼관리자 전용 company PATCH는 미구현) */
      return await updatePassword(user.id, pwd);
    },
    onSuccess: () => {
      setIsSuccess(true);
      if (typedUser?.role === Role.SUPER_ADMIN) {
        showToast('정보가 변경되었습니다.', 'success');
      } else {
        showToast('비밀번호가 변경되었습니다.', 'success');
      }
      setValue('password', '');
      setValue('confirmPassword', '');
      void queryClient.invalidateQueries({ queryKey: ['user'] });
      setTimeout(() => {
        if (globalThis.window.history.length > 1) {
          router.back();
        } else {
          router.push('/');
        }
      }, 1000);
    },
    onError: (error: Error) => {
      showToast(error.message || '업데이트 실패', 'error');
    },
  });

  useEffect(() => {
    if (typedUser) {
      reset({
        company: typedUser.company?.name ?? '',
        password: '',
        confirmPassword: '',
      });
    }
  }, [typedUser, reset]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const getRoleLabel = (role: Role | string | null | undefined) => {
    switch (role) {
      case Role.USER: {
        return '일반 유저';
      }
      case Role.ADMIN: {
        return '관리자';
      }
      case Role.SUPER_ADMIN: {
        return '최고 관리자';
      }
      default: {
        return '';
      }
    }
  };

  const onSubmit = (data: ProfileFormValues) => {
    if (!isFormValid) {
      showToast('입력 정보를 확인해주세요.', 'error');
      return;
    }
    updateProfile.mutate(data);
  };

  return (
    <main aria-label="프로필 페이지" className={styles.main}>
      {toastVisible ? <Toast text={toastMessage} variant={toastVariant} isVisible={toastVisible} /> : null}

      <form
        onSubmit={(event) => {
          void handleSubmit(onSubmit)(event);
        }}
        className={styles.form}
        aria-label="내 프로필"
        noValidate
      >
        <h1 className={styles.formTitle}>내 프로필</h1>
        <p className={styles.srOnly}>
          권한: {getRoleLabel(typedUser?.role as Role)}
        </p>

        <div className={styles.fieldStack}>
          <ProfileField
            key={`company-${typedUser?.id ?? '0'}`}
            id="profile-company"
            label="기업명"
            placeholder="코드잇"
            readOnly
            defaultValue={typedUser?.company?.name ?? ''}
          />

          <ProfileField
            key={`name-${typedUser?.id ?? '0'}`}
            id="profile-name"
            label="이름"
            placeholder="김스낵"
            readOnly
            defaultValue={typedUser?.name ?? ''}
          />

          <ProfileField
            key={`email-${typedUser?.id ?? '0'}`}
            id="profile-email"
            label="이메일"
            placeholder="codeit@email.com"
            readOnly
            type="email"
            defaultValue={typedUser?.email ?? ''}
          />

          <ProfilePasswordSection
            passwordRegister={register('password')}
            confirmPasswordRegister={register('confirmPassword')}
            passwordError={errors.password?.message}
            confirmPasswordError={errors.confirmPassword?.message}
          />

          <ProfileSubmitButton
            isFormValid={isFormValid && !isSuccess}
            isSubmitting={updateProfile.isPending}
            onSubmit={() => {
              void handleSubmit(onSubmit)();
            }}
          />
        </div>
      </form>
    </main>
  );
}
