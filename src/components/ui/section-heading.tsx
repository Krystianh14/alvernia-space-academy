export function SectionHeading({
  id,
  label,
  title,
  description,
}: {
  id: string;
  label?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}
