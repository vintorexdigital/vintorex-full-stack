import { cn } from '@/lib/utils';

export default function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-muted',
        className,
      )}
    >
      <span className="h-px w-6 bg-vintorex/60" aria-hidden />
      {children}
    </span>
  );
}
