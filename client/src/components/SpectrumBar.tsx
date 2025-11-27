interface SpectrumBarProps {
  title: string;
  leftLabel: string;
  rightLabel: string;
  value: number; // 0-100
  leftColor?: string;
  rightColor?: string;
}

export function SpectrumBar({
  title,
  leftLabel,
  rightLabel,
  value,
  leftColor = '#E9D5FF',
  rightColor = '#D1FAE5'
}: SpectrumBarProps) {
  // value를 0-100 범위로 정규화
  const normalizedValue = Math.max(0, Math.min(100, value));

  return (
    <div className="mb-6" data-testid={`spectrum-${title}`}>
      <h4 className="text-sm font-semibold text-foreground mb-2">{title}</h4>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs text-muted-foreground flex-shrink-0 w-16">{leftLabel}</span>
        <div className="flex-1 relative h-8 rounded-full overflow-hidden bg-gradient-to-r border border-border/50" style={{
          backgroundImage: `linear-gradient(to right, ${leftColor}, ${rightColor})`
        }}>
          {/* 포인터 */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-0 h-0 transition-all duration-300"
            style={{
              left: `${normalizedValue}%`,
              borderLeft: '6px solid transparent',
              borderRight: '6px solid transparent',
              borderTop: '10px solid hsl(var(--foreground))',
              transform: 'translateX(-50%) translateY(-50%)',
            }}
          />
        </div>
        <span className="text-xs text-muted-foreground flex-shrink-0 w-16 text-right">{rightLabel}</span>
      </div>
      <div className="text-xs text-muted-foreground text-center">
        {Math.round(normalizedValue)}%
      </div>
    </div>
  );
}
