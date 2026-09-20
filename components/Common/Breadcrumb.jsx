export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={item.href || item.label}>
          {index > 0 ? " / " : ""}
          {item.label}
        </span>
      ))}
    </nav>
  );
}
