export type SpinnerProps = { size?: 'sm' | 'md' | 'lg' };

export function Spinner({ size = 'md' }: SpinnerProps) {
  const sizeStyles = { sm: 'size-4', md: 'size-6', lg: 'size-10' }[size];
  return (
    <span role="status" aria-label="Loading" className={`inline-block animate-spin rounded-full border-2 border-mint border-t-plum ${sizeStyles}`} />
  );
}