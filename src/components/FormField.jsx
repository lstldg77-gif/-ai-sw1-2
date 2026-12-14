/**
 * 라벨 + 입력요소 + 에러/도움말을 묶는 래퍼.
 * Input / TextArea / Select 가 공통으로 사용해 에러 표시 방식을 통일한다.
 */
export default function FormField({ label, htmlFor, required, error, hint, children }) {
  return (
    <div className={`field ${error ? 'field-invalid' : ''}`}>
      {label && (
        <label htmlFor={htmlFor} className="field-label">
          {label}
          {required && <span className="field-required"> *</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="field-error" id={`${htmlFor}-error`} role="alert">
          {error}
        </p>
      ) : (
        hint && <p className="field-hint">{hint}</p>
      )}
    </div>
  );
}
