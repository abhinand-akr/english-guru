import "../Styles/StatsBar.css";

const stats = [
  { number: "2,400+", label: "Students taught" },
  { number: "6", label: "Course levels" },
  { number: "95%", label: "Satisfaction rate" },
  { number: "8 yrs", label: "Teaching experience" },
];

export default function StatsBar() {
  return (
    <div className="stats-bar">
      <div className="stats-inner">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-n">{s.number}</div>
            <div className="stat-l">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
