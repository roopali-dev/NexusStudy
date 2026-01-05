import { cn } from '@/lib/utils';

const Logo = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn('h-8 w-8', className)}
  >
    <path
      d="M12 2L4 4.5V19.5L12 22L20 19.5V4.5L12 2Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M12 2V22"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M18 6L8 9V17L18 14V6Z"
      fill="currentColor"
    />
  </svg>
);

export default Logo;
