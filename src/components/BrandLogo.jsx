/**
 * Renders the official ADOLF Solutions logo lockup ("Together.... we can go miles").
 * Uses `brightness-0 invert` on dark backgrounds since the source WebP is black on transparent.
 */
export default function BrandLogo({ theme = 'light', size = 'md', className = '' }) {
  const heightClass =
    size === 'sm'
      ? 'h-8 sm:h-9'
      : size === 'lg'
        ? 'h-11 sm:h-12'
        : 'h-9 sm:h-10';

  return (
    <img
      src="/images/adolf-logo.webp"
      alt="ADOLF Solutions — Together.... we can go miles"
      className={`w-auto object-contain select-none transition-all duration-200 ${heightClass} ${
        theme === 'dark' ? 'brightness-0 invert' : ''
      } ${className}`}
    />
  );
}
