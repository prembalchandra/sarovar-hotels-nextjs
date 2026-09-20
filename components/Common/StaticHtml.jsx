export default function StaticHtml({ html }) {
  return <div className="static-html-block" dangerouslySetInnerHTML={{ __html: html }} />;
}
