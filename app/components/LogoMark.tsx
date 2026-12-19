import { WP_BADGE } from "../lib/wpBadge";

type LogoMarkProps = {
  className?: string;
  title?: string;
};

/** Rounded-square WP badge. Decorative unless a title is passed. */
export default function LogoMark({ className, title }: LogoMarkProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={WP_BADGE.viewBox}
      fill="none"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect width="32" height="32" rx={WP_BADGE.rx} fill={WP_BADGE.background} />
      <path fill={WP_BADGE.foreground} fillRule="evenodd" d={WP_BADGE.w} />
      <path fill={WP_BADGE.foreground} fillRule="evenodd" d={WP_BADGE.p} />
    </svg>
  );
}
