import { useState } from 'react';

/**
 * 별점 컴포넌트.
 * - readOnly: 표시 전용 (카드/상세)
 * - onChange: 클릭 시 부모에게 새 값 전달 (폼)
 * hover 상태는 이 컴포넌트 안에서만 필요하므로 로컬 state 로 둔다.
 */
export default function StarRating({ value = 0, onChange, readOnly = false, size = 'md' }) {
  const [hovered, setHovered] = useState(0);
  const display = hovered || value;

  if (readOnly) {
    return (
      <span className={`stars stars-${size}`} role="img" aria-label={`별점 ${value}점`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={n <= value ? 'star on' : 'star'}>
            ★
          </span>
        ))}
      </span>
    );
  }

  return (
    <div className={`stars stars-${size}`} onMouseLeave={() => setHovered(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className={n <= display ? 'star star-btn on' : 'star star-btn'}
          onClick={() => onChange(n)}
          onMouseEnter={() => setHovered(n)}
          aria-label={`${n}점`}
          aria-pressed={n === value}
        >
          ★
        </button>
      ))}
      <span className="stars-text">{value ? `${value}점` : '선택 안 함'}</span>
    </div>
  );
}
