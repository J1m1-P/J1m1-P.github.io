export const ProjectMetrics = ({ metrics, label }) => {
  if (!metrics?.length) return null;

  return (
    <dl className="project-metrics" aria-label={label}>
      {metrics.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
};
