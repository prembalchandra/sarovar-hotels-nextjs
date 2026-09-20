export default function Button({ children, className = "common-btn-area", ...props }) {
  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}
