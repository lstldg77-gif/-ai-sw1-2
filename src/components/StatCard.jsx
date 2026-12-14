/** 통계 숫자 카드 */
export default function StatCard({ label, value, unit, accent = false }) {
  return (
    <div className={`stat-card ${accent ? 'stat-card-accent' : ''}`}>
      <p className="stat-label">{label}</p>
      <p className="stat-value">
        {value}
        {unit && <span className="stat-unit">{unit}</span>}
      </p>
    </div>
  );
}
