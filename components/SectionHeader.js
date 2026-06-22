export default function SectionHeader({ eyebrow, title, text }) {
  return (
    <div className="sectionHeading">
      {eyebrow ? <p className="eyebrow compact">{eyebrow}</p> : null}
      <h2>{title}</h2>
      {text ? <p className="sectionText">{text}</p> : null}
    </div>
  );
}
