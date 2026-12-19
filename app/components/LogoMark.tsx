type LogoMarkProps = {
  className?: string;
  title?: string;
};

/** Crisp WP monogram. Decorative unless a title is passed. */
export default function LogoMark({ className, title }: LogoMarkProps) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 52 32"
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M1.2 2h5.2L12 21.2 17.6 2h5.3L28.5 21.2 34.1 2h5.2L30.2 30h-6.2l-4.7-16.2L14.6 30H8.4L1.2 2Z" />
      <path
        fillRule="evenodd"
        d="M40.4 2H48c3.1 0 5.1 2 5.1 4.9S51.1 11.8 48 11.8h-3.2V30h-4.4V2Zm4.4 3.4v2.9H48c1.1 0 1.8-.6 1.8-1.45S49.1 5.4 48 5.4h-3.2Z"
      />
    </svg>
  );
}
