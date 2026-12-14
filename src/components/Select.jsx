import FormField from './FormField';

/** options: [{ value, label }] 배열을 받아 렌더링하는 select */
export default function Select({ label, error, hint, required, id, name, options, ...rest }) {
  const inputId = id || name;
  return (
    <FormField label={label} htmlFor={inputId} required={required} error={error} hint={hint}>
      <select
        id={inputId}
        name={name}
        className="input select"
        aria-invalid={Boolean(error)}
        {...rest}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}
