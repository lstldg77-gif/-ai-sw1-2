import { useState } from 'react';
import Button from './Button';
import Input from './Input';
import TextArea from './TextArea';
import Select from './Select';
import StarRating from './StarRating';
import FormField from './FormField';
import BookCard from './BookCard';
import ErrorState from './ErrorState';
import { STATUS_OPTIONS } from '../lib/books';
import { REVIEW_MAX, hasErrors, validateBook } from '../lib/validateBook';

const EMPTY_VALUES = { title: '', author: '', rating: 0, status: 'reading', review: '' };

// 수정 화면에서 받은 DB 행(id, created_at 포함)에서 폼에 필요한 값만 꺼낸다
function toFormValues(initial) {
  if (!initial) return EMPTY_VALUES;
  return {
    title: initial.title ?? '',
    author: initial.author ?? '',
    rating: initial.rating ?? 0,
    status: initial.status ?? 'reading',
    review: initial.review ?? '',
  };
}

/**
 * 등록/수정 공용 폼.
 * - 폼 입력값 / 에러 / 제출 중 / 제출 실패 상태를 이 컴포넌트가 소유한다.
 * - 실제 저장 방법(create or update)과 성공 후 이동은 부모 페이지가 onSubmit 으로 결정한다.
 */
export default function BookForm({ initialValues, onSubmit, onCancel, submitLabel = '저장' }) {
  const [values, setValues] = useState(() => toFormValues(initialValues));
  const [errors, setErrors] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  function updateField(name, value) {
    const next = { ...values, [name]: value };
    setValues(next);
    // 한 번 제출을 시도한 뒤부터는 입력할 때마다 실시간으로 다시 검증
    if (submitAttempted) setErrors(validateBook(next));
  }

  function handleChange(event) {
    updateField(event.target.name, event.target.value);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitAttempted(true);

    const nextErrors = validateBook(values);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return; // 검증 실패 → 제출 불가

    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit(values); // 성공 시 부모가 페이지를 이동시킨다
    } catch (err) {
      setSubmitError(err); // 네트워크/권한 오류 등 → 화면에 표시
    } finally {
      setSubmitting(false);
    }
  }

  const showSummary = submitAttempted && hasErrors(errors);

  return (
    <div className="form-layout">
      <form className="card form" onSubmit={handleSubmit} noValidate>
        {showSummary && (
          <div className="form-summary" role="alert">
            입력값을 확인해주세요. ({Object.keys(errors).length}개 항목)
          </div>
        )}
        {submitError && (
          <ErrorState compact title="저장에 실패했습니다. 다시 시도하세요." error={submitError} />
        )}

        <Input
          label="제목"
          name="title"
          required
          value={values.title}
          onChange={handleChange}
          error={errors.title}
          placeholder="예) 클린 코드"
          disabled={submitting}
        />
        <Input
          label="저자"
          name="author"
          required
          value={values.author}
          onChange={handleChange}
          error={errors.author}
          placeholder="예) 로버트 C. 마틴"
          disabled={submitting}
        />

        <div className="form-row">
          <FormField label="별점" required error={errors.rating}>
            <StarRating value={Number(values.rating)} onChange={(n) => updateField('rating', n)} />
          </FormField>
          <Select
            label="독서 상태"
            name="status"
            required
            options={STATUS_OPTIONS}
            value={values.status}
            onChange={handleChange}
            error={errors.status}
            disabled={submitting}
          />
        </div>

        <TextArea
          label="감상평"
          name="review"
          required
          value={values.review}
          onChange={handleChange}
          error={errors.review}
          maxLength={REVIEW_MAX}
          placeholder="10자 이상 자유롭게 적어주세요."
          disabled={submitting}
        />

        <div className="form-actions">
          {onCancel && (
            <Button variant="ghost" onClick={onCancel} disabled={submitting}>
              취소
            </Button>
          )}
          <Button type="submit" loading={submitting}>
            {submitting ? '저장 중...' : submitLabel}
          </Button>
        </div>
      </form>

      {/* 입력값 변경 → 미리보기 즉시 변경 */}
      <aside className="form-preview">
        <p className="form-preview-label">미리보기</p>
        <BookCard book={values} />
      </aside>
    </div>
  );
}
