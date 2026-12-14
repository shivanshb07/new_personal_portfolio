import { Logo } from "./Logo";

/**
 * Opening screen. It is animated purely in CSS, so it plays immediately and
 * always lifts away, even if JavaScript is slow. It lives in the root layout,
 * so it shows on a full page load and not when moving between pages.
 */
export function Loader() {
  return (
    <div className="loader fixed inset-0 z-[60] flex flex-col items-center justify-center gap-7 bg-bg">
      <Logo size={112} stroke={3} label="SB logo" />
      <div className="h-0.5 w-[200px] overflow-hidden bg-line">
        <div className="loader-bar h-full origin-left bg-acc" />
      </div>
      <p className="label">Loading portfolio</p>
    </div>
  );
}
