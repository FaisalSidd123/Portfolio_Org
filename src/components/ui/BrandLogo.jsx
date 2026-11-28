/**
 * The F&W mark. variant="badge" is the round logo image; variant="mark" is the
 * bare line mark, drawn in the current text colour so it suits any background.
 */
export default function BrandLogo({ variant = "badge", className = "" }) {
  if (variant === "mark") {
    return <span className={`brand-mark ${className}`} aria-hidden="true" />;
  }
  return (
    <span className={`brand-logo ${className}`} aria-hidden="true">
      <img className="brand-logo-dark" src="/New logo 2.png" alt="" />
      <img className="brand-logo-light" src="/New Logo.png" alt="" />
    </span>
  );
}
