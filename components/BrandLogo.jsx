export default function BrandLogo({ className = "nav-logo-svg", width = 168, height = 34, style }) {
  return (
    <>
      <img
        src="/brand/tucu-logo.svg"
        alt="TuCu Studio"
        className={`${className} logo-for-dark`.trim()}
        width={width}
        height={height}
        style={style}
      />
      <img
        src="/brand-kit/04-Logo/TuCu-Studio-Signature-Light.svg"
        alt="TuCu Studio"
        className={`${className} logo-for-light`.trim()}
        width={width}
        height={height}
        style={style}
      />
    </>
  );
}
