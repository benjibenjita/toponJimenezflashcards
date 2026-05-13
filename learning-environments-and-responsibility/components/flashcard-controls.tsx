"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Shuffle, RotateCcw, Check, X, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface FlashcardControlsProps {
  onPrevious: () => void
  onNext: () => void
  onShuffle: () => void
  onReset: () => void
  onMarkMastered: () => void
  onMarkNotMastered: () => void
  canGoPrevious: boolean
  canGoNext: boolean
  isMastered: boolean
}

export function FlashcardControls({
  onPrevious,
  onNext,
  onShuffle,
  onReset,
  onMarkMastered,
  onMarkNotMastered,
  canGoPrevious,
  canGoNext,
  isMastered
}: FlashcardControlsProps) {
  return (
    <div className="w-full max-w-2xl mx-auto space-y-5">
      {/* Navigation */}
      <div className="flex items-center justify-center gap-4">
        <Button
          variant="outline"
          size="lg"
          onClick={onPrevious}
          disabled={!canGoPrevious}
          className="rounded-full w-14 h-14 p-0 border-2 hover:scale-110 transition-transform duration-200 disabled:opacity-40"
        >
          <ChevronLeft className="w-6 h-6" />
          <span className="sr-only">Previous card</span>
        </Button>
        
        <div className="flex gap-3">
          <Button
            size="lg"
            onClick={onMarkMastered}
            className={cn(
              "rounded-full gap-2 px-6 transition-all duration-300 hover:scale-105",
              isMastered 
                ? "bg-accent text-accent-foreground hover:bg-accent/90" 
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            )}
          >
            {isMastered ? (
              <>
                <Sparkles className="w-4 h-4" />
                Mastered
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
                Got it!
              </>
            )}
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={onMarkNotMastered}
            className="rounded-full gap-2 border-2 hover:scale-105 transition-all duration-200"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Study again</span>
          </Button>
        </div>
        
        <Button
          variant="outline"
          size="lg"
          onClick={onNext}
          disabled={!canGoNext}
          className="rounded-full w-14 h-14 p-0 border-2 hover:scale-110 transition-transform duration-200 disabled:opacity-40"
        >
          <ChevronRight className="w-6 h-6" />
          <span className="sr-only">Next card</span>
        </Button>
      </div>
      
      {/* Utility buttons */}
      <div className="flex items-center justify-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onShuffle}
          className="text-muted-foreground hover:text-foreground gap-2 rounded-full hover:bg-card hover:shadow-md transition-all duration-200"
        >
          <Shuffle className="w-4 h-4" />
          Shuffle
        </Button>
        <div className="w-px h-4 bg-border" />
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          className="text-muted-foreground hover:text-foreground gap-2 rounded-full hover:bg-card hover:shadow-md transition-all duration-200"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
      </div>
    </div>
  )
}
