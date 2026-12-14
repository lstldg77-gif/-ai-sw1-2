import { getStatusLabel } from '../lib/books';

/** status 값에 따라 색상/문구가 달라지는 뱃지 */
export default function StatusBadge({ status }) {
  return <span className={`badge badge-${status}`}>{getStatusLabel(status)}</span>;
}
