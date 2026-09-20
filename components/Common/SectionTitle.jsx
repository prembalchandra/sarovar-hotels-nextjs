export default function SectionTitle({ kicker, title, text }) {
  return (
    <div className="destinations-head">
      {kicker ? <span className="destinations-kicker">{kicker}</span> : null}
      {title ? <h2 className="destinations-title">{title}</h2> : null}
      {text ? <p className="destinations-text">{text}</p> : null}
    </div>
  );
}
