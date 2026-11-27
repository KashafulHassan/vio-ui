export type AvatarProps = { name: string; size?: 'sm' | 'md' | 'lg' };

export function Avatar({ name, size = 'md' }: AvatarProps) {
  const initials = name.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  const sizeStyles = { sm: 'size-8 text-xs', md: 'size-10 text-sm', lg: 'size-14 text-lg' }[size];
  return (
    <span
      aria-label={name}
      role="img"
      className={`inline-flex items-center justify-center rounded-full bg-plum font-semibold text-mint-light ${sizeStyles}`}
    >
      {initials}
    </span>
  );
}