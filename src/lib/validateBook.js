export const TITLE_MAX = 100;
export const AUTHOR_MAX = 50;
export const REVIEW_MIN = 10;
export const REVIEW_MAX = 1000;

/**
 * 폼 값 유효성 검증.
 * @returns {Record<string, string>} 필드명 → 에러 메시지 (비어 있으면 통과)
 */
export function validateBook(values) {
  const errors = {};
  const title = values.title.trim();
  const author = values.author.trim();
  const review = values.review.trim();
  const rating = Number(values.rating);

  if (!title) errors.title = '제목을 입력해주세요.';
  else if (title.length > TITLE_MAX) errors.title = `제목은 ${TITLE_MAX}자 이내로 입력해주세요.`;

  if (!author) errors.author = '저자를 입력해주세요.';
  else if (author.length > AUTHOR_MAX) errors.author = `저자는 ${AUTHOR_MAX}자 이내로 입력해주세요.`;

  if (!(rating >= 1 && rating <= 5)) errors.rating = '별점을 선택해주세요.';

  if (!['wish', 'reading', 'done'].includes(values.status)) {
    errors.status = '독서 상태를 선택해주세요.';
  }

  if (!review) errors.review = '감상평을 입력해주세요.';
  else if (review.length < REVIEW_MIN) errors.review = `감상평은 ${REVIEW_MIN}자 이상 입력해주세요.`;
  else if (review.length > REVIEW_MAX) errors.review = `감상평은 ${REVIEW_MAX}자 이내로 입력해주세요.`;

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
