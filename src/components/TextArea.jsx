import FormField from './FormField';

/** 글자 수 카운터를 표시할 수 있는 controlled textarea */
export default function TextArea({ label, error, hint, required, id, name, value, maxLength, rows = 6, ...rest }) {
  const inputId = id || name;
  const counter = maxLength ? `${value.length} / ${maxLength}` : null;

  return (
    <FormField
      label={label}
      htmlFor={inputId}
      required={required}
      error={error}
      hint={hint ?? counter}
    >
      <textarea
        id={inputId}
        name={name}
        value={value}
        rows={rows}
        className="input textarea"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...rest}
      />
    </FormField>
  );
}
