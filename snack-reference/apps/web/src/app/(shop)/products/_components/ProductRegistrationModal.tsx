'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  productRegistrationFieldsSchema,
  type ProductRegistrationFormValues,
  validateProductImageFile,
} from '@/lib/schemas/productRegistration.schema';
import { useCreateProduct } from '@/hooks/useCreateProduct';
import { objectContain } from '@/styles/image.css';
import { useUpdateProduct } from '@/hooks/useUpdateProduct';
import type { CategoryTree, ProductListItem } from '@/types/product.types';
import * as styles from './productRegistration.css';

function getCategoryId(tree: CategoryTree, parentName: string, childName: string): number {
  const list = tree.childrenCategory[parentName] ?? [];
  const found = list.find((c) => c.name === childName);
  if (!found) {
    throw new Error('소분류를 선택해주세요');
  }
  return found.id;
}

function getCategoryLabelsForProduct(
  tree: CategoryTree,
  product: ProductListItem,
): { parentCategory: string; childrenCategory: string } {
  const { category } = product;
  if (category.parentId === null) {
    return { parentCategory: category.name, childrenCategory: '' };
  }
  const parent = tree.parentCategory.find((p) => p.id === category.parentId);
  const parentCategory = parent ? parent.name : (tree.parentCategory[0]?.name ?? '');
  return { parentCategory, childrenCategory: category.name };
}

interface ProductRegistrationModalProps {
  open: boolean;
  onClose: () => void;
  tree: CategoryTree;
  onSuccess?: () => void;
  /** When set while `open`, the modal runs in edit mode for this product. */
  editingProduct?: ProductListItem | null;
}

export default function ProductRegistrationModal({
  open,
  onClose,
  tree,
  onSuccess,
  editingProduct = null,
}: ProductRegistrationModalProps) {
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const isEdit = editingProduct !== null;
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<ProductRegistrationFormValues>({
    resolver: zodResolver(productRegistrationFieldsSchema),
    mode: 'onChange',
    defaultValues: {
      productName: '',
      price: '',
      productLink: '',
      parentCategory: '',
      childrenCategory: '',
    },
  });

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isValid },
  } = form;

  useEffect(() => {
    if (!open) return;
    if (editingProduct) {
      const { parentCategory, childrenCategory } = getCategoryLabelsForProduct(tree, editingProduct);
      reset({
        productName: editingProduct.name,
        price: String(editingProduct.price),
        productLink: editingProduct.linkUrl,
        parentCategory: parentCategory || (tree.parentCategory[0]?.name ?? ''),
        childrenCategory,
      });
      setImagePreviewUrl(editingProduct.imageUrl);
      setImageFile(null);
    } else {
      const firstParent = tree.parentCategory[0]?.name ?? '';
      reset({
        productName: '',
        price: '',
        productLink: '',
        parentCategory: firstParent,
        childrenCategory: '',
      });
      setImagePreviewUrl(null);
      setImageFile(null);
    }
    setImageError(null);
    setSubmitError(null);
  }, [open, tree, editingProduct, reset]);

  // eslint-disable-next-line react-hooks/incompatible-library -- RHF watch() is intentionally live
  const parentName = watch('parentCategory');
  const childOptions = parentName ? (tree.childrenCategory[parentName] ?? []) : [];

  if (!open) {
    return null;
  }

  const onSubmit = handleSubmit(async (data) => {
    if (imageFile !== null) {
      const imgErr = validateProductImageFile(imageFile);
      if (imgErr) {
        setImageError(imgErr);
        return;
      }
    } else if (!isEdit) {
      setImageError('이미지를 업로드해주세요');
      return;
    } else if (!imagePreviewUrl) {
      setImageError('이미지를 업로드해주세요');
      return;
    }
    setImageError(null);
    setSubmitError(null);

    const categoryId = getCategoryId(tree, data.parentCategory, data.childrenCategory);
    const formData = new FormData();
    formData.append('name', data.productName);
    formData.append('price', data.price);
    formData.append('linkUrl', data.productLink);
    formData.append('categoryId', String(categoryId));
    if (imageFile) {
      formData.append('image', imageFile);
    }

    try {
      await (isEdit ? updateMutation.mutateAsync({ id: editingProduct.id, formData }) : createMutation.mutateAsync(formData));
      onSuccess?.();
      onClose();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : isEdit ? '수정에 실패했습니다.' : '등록에 실패했습니다.',
      );
    }
  });

  const handleImagePick = (file: File | undefined) => {
    if (!file) {
      setImageFile(null);
      setImagePreviewUrl(null);
      setImageError(null);
      return;
    }
    const err = validateProductImageFile(file);
    setImageError(err);
    setImageFile(err ? null : file);
    setImagePreviewUrl(err ? null : URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreviewUrl(null);
    setImageError(null);
  };

  const hasValidImage =
    (imageFile !== null && validateProductImageFile(imageFile) === null) ||
    (isEdit && imageFile === null && imagePreviewUrl !== null);
  const pending = isEdit ? updateMutation.isPending : createMutation.isPending;
  const canSubmit = isValid && hasValidImage && !pending;

  return (
    <>
      <div className={styles.backdrop} role="presentation" onClick={onClose} />
      <div className={styles.dialogShell}>
        <div
          className={styles.dialog}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-reg-title"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
        <div className={styles.header}>
          <h2 id="product-reg-title" className={styles.title}>
            {isEdit ? '상품 수정' : '상품 등록'}
          </h2>
          <div className={styles.headerRule} aria-hidden />
        </div>

        <form className={styles.formFields} onSubmit={(e) => void onSubmit(e)}>
          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="product-reg-name">
              상품명
            </label>
            <input
              id="product-reg-name"
              type="text"
              className={styles.input}
              placeholder="상품명을 입력해주세요."
              autoComplete="off"
              {...register('productName')}
            />
            {errors.productName?.message ? (
              <span className={styles.fieldError}>{errors.productName.message}</span>
            ) : null}
          </div>

          <div className={styles.fieldGroup}>
            <span className={styles.label} id="product-reg-category-label">
              카테고리
            </span>
            <div className={styles.rowTwo}>
              <div className={styles.flex1}>
                <select
                  id="product-reg-parent"
                  className={styles.select}
                  aria-labelledby="product-reg-category-label"
                  title="대분류"
                  {...register('parentCategory', {
                    onChange: () => {
                      setValue('childrenCategory', '', { shouldValidate: true });
                    },
                  })}
                >
                  <option value="">대분류</option>
                  {tree.parentCategory.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.flex1}>
                <select
                  id="product-reg-child"
                  className={styles.select}
                  aria-labelledby="product-reg-category-label"
                  title="소분류"
                  disabled={childOptions.length === 0}
                  {...register('childrenCategory')}
                >
                  <option value="">소분류</option>
                  {childOptions.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            {errors.parentCategory?.message ? (
              <span className={styles.fieldError}>{errors.parentCategory.message}</span>
            ) : null}
            {errors.childrenCategory?.message ? (
              <span className={styles.fieldError}>{errors.childrenCategory.message}</span>
            ) : null}
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="product-reg-price">
              가격
            </label>
            <input
              id="product-reg-price"
              type="text"
              inputMode="numeric"
              className={styles.input}
              placeholder="가격을 입력해주세요."
              autoComplete="off"
              {...register('price')}
            />
            {errors.price?.message ? <span className={styles.fieldError}>{errors.price.message}</span> : null}
          </div>

          <div className={styles.imageBlock}>
            <span className={styles.label} id="product-reg-image-label">
              상품 이미지
            </span>
            <div className={styles.imagePreviewWrap} role="group" aria-labelledby="product-reg-image-label">
              {imagePreviewUrl ? (
                <>
                  <div style={{ position: 'relative', width: '75%', height: '75%' }}>
                    <Image src={imagePreviewUrl} alt="" fill sizes="140px" unoptimized className={objectContain} />
                  </div>
                  <button type="button" className={styles.removeImageBtn} onClick={handleRemoveImage} aria-label="이미지 제거">
                    ×
                  </button>
                </>
              ) : (
                <label htmlFor="product-reg-image" className={styles.imageDrop}>
                  <span style={{ fontSize: 12, fontWeight: 600 }}>이미지 선택</span>
                  <input
                    id="product-reg-image"
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    className={styles.hiddenFile}
                    onChange={(e) => {
                      handleImagePick(e.target.files?.[0]);
                    }}
                  />
                </label>
              )}
            </div>
            {imageError ? <span className={styles.fieldError}>{imageError}</span> : null}
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="product-reg-link">
              제품링크
            </label>
            <input
              id="product-reg-link"
              type="url"
              className={styles.input}
              placeholder="링크를 입력해주세요."
              autoComplete="off"
              {...register('productLink')}
            />
            {errors.productLink?.message ? (
              <span className={styles.fieldError}>{errors.productLink.message}</span>
            ) : null}
          </div>

          {submitError ? <span className={styles.fieldError}>{submitError}</span> : null}

          <div className={styles.actions}>
            <button type="button" className={styles.cancelBtn} disabled={pending} onClick={onClose}>
              취소
            </button>
            <button type="submit" className={styles.submitBtn} disabled={pending || !canSubmit}>
              {pending ? (isEdit ? '수정 중...' : '등록 중...') : isEdit ? '수정하기' : '등록하기'}
            </button>
          </div>
        </form>
        </div>
      </div>
    </>
  );
}
