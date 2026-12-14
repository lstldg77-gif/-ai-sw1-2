import { Link } from 'react-router-dom';

/** 기본 카드 컨테이너. to 를 넘기면 클릭 가능한 링크 카드가 된다. */
export default function Card({ to, className = '', children, ...rest }) {
  const classes = `card ${to ? 'card-link' : ''} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
