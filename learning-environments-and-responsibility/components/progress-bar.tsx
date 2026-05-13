"use client"

interface ProgressBarProps {
  current: number
  total: number
  mastered: number
}

export function ProgressBar({ current, total, mastered }: ProgressBarProps) {
  const progressPercentage = ((current + 1) / total) * 100
  const masteredPercentage = (mastered / total) * 100

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-3 text-sm">
        <span className="text-muted-foreground">
          Card <span className="text-foreground font-bold text-lg">{current + 1}</span> of {total}
        </span>
        <span className="text-accent-foreground font-semibold px-3 py-1 rounded-full bg-accent/20">
          {Math.round(masteredPercentage)}% mastered
        </span>
      </div>
      
      {/* Main progress bar */}
      <div className="h-3 bg-card rounded-full overflow-hidden border border-border shadow-inner">
        <div 
          className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500 ease-out rounded-full relative"
          style={{ width: `${progressPercentage}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </div>
      
      {/* Mastered indicator dots */}
      <div className="mt-3 flex justify-center gap-1.5">
        {Array.from({ length: total }, (_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === current 
                ? "bg-primary scale-125" 
                : i < current 
                  ? "bg-accent" 
                  : "bg-border"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
