import { Link } from 'react-router-dom';

/**
 * 공통 버튼.
 * - variant: primary | secondary | danger | ghost
 * - size: sm | md
 * - loading: true 면 스피너 표시 + 비활성화 (제출 중 상태)
 * - to: 지정하면 <Link> 로 렌더링 (페이지 이동용 버튼)
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  disabled = false,
  to,
  className = '',
  children,
  ...rest
}) {
  const classes = `btn btn-${variant} btn-${size} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled || loading} {...rest}>
      {loading && <span className="spinner spinner-sm" aria-hidden="true" />}
      {children}
    </button>
  );
}
