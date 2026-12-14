import FormField from './FormField';

/** 라벨/에러 메시지를 포함한 controlled input */
export default function Input({ label, error, hint, required, id, name, className = '', ...rest }) {
  const inputId = id || name;
  return (
    <FormField label={label} htmlFor={inputId} required={required} error={error} hint={hint}>
      <input
        id={inputId}
        name={name}
        className={`input ${className}`.trim()}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...rest}
      />
    </FormField>
  );
}
