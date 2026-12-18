/**
 * Route-level loading state: fills the viewport (so the footer never jumps into view while a
 * page streams in) and shows the EMPAYRO logo with "Loading...".
 */
export default function Loading() {
  return (
    <div className="flex min-h-[100svh] flex-col items-center justify-center" role="status" aria-live="polite">
      {/* eslint-disable-next-line @next/next/no-img-element -- same S3 logo as the first-load splash */}
      <img
        src="https://empayro-assets.s3.ap-south-1.amazonaws.com/assets/EMPAYRO/1500-BY-260.png"
        alt="EMPAYRO"
        width={1500}
        height={260}
        className="splash-logo"
      />
      <span className="splash-loading">
        Loading<i>.</i>
        <i>.</i>
        <i>.</i>
      </span>
    </div>
  );
}
