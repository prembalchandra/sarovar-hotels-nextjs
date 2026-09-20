export default function Container({ children, className = "", ...props }) {
  return (
    <div className={["srcn-container", className].filter(Boolean).join(" ")} {...props}>
      {children}
    </div>
  );
}
