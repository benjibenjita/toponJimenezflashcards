"use client"

import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

interface FlashcardProps {
  front: string
  back: string
  category: string
  isFlipped: boolean
  isMastered?: boolean
  onFlip: () => void
}

export function Flashcard({ front, back, category, isFlipped, isMastered, onFlip }: FlashcardProps) {
  return (
    <div 
      className="perspective-1000 w-full max-w-2xl mx-auto cursor-pointer group"
      onClick={onFlip}
      style={{ perspective: "1000px" }}
    >
      <div 
        className={cn(
          "relative w-full min-h-[320px] md:min-h-[380px] transition-transform duration-700 ease-out",
          isFlipped && "[transform:rotateY(180deg)]"
        )}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front of card */}
        <div 
          className={cn(
            "absolute inset-0 w-full h-full rounded-3xl bg-card border-2 shadow-xl p-8 flex flex-col transition-all duration-300",
            isMastered ? "border-accent" : "border-border",
            "group-hover:shadow-2xl group-hover:scale-[1.02]"
          )}
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Mastered badge */}
          {isMastered && (
            <div className="absolute -top-3 -right-3 p-2 rounded-full bg-accent shadow-lg">
              <Check className="w-4 h-4 text-accent-foreground" />
            </div>
          )}
          
          <div className="flex items-center gap-2 mb-6">
            <span className="px-4 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium">
              {category}
            </span>
            <span className="text-muted-foreground text-sm ml-auto">Question</span>
          </div>
          <div className="flex-1 flex items-center justify-center px-4">
            <p className="text-xl md:text-2xl text-foreground text-center leading-relaxed font-medium text-balance">
              {front}
            </p>
          </div>
          <div className="text-center text-muted-foreground text-sm mt-4 flex items-center justify-center gap-2">
            <span className="inline-block w-8 h-0.5 bg-muted-foreground/30 rounded-full" />
            Tap to reveal
            <span className="inline-block w-8 h-0.5 bg-muted-foreground/30 rounded-full" />
          </div>
        </div>
        
        {/* Back of card */}
        <div 
          className={cn(
            "absolute inset-0 w-full h-full rounded-3xl shadow-xl p-8 flex flex-col [transform:rotateY(180deg)] transition-all duration-300",
            "bg-gradient-to-br from-primary via-primary to-accent",
            "group-hover:shadow-2xl"
          )}
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Mastered badge */}
          {isMastered && (
            <div className="absolute -top-3 -right-3 p-2 rounded-full bg-card shadow-lg">
              <Check className="w-4 h-4 text-accent" />
            </div>
          )}
          
          <div className="flex items-center gap-2 mb-6">
            <span className="px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-medium backdrop-blur-sm">
              {category}
            </span>
            <span className="text-white/70 text-sm ml-auto">Answer</span>
          </div>
          <div className="flex-1 flex items-center justify-center px-4">
            <p className="text-lg md:text-xl text-white text-center leading-relaxed whitespace-pre-line text-balance">
              {back}
            </p>
          </div>
          <div className="text-center text-white/60 text-sm mt-4 flex items-center justify-center gap-2">
            <span className="inline-block w-8 h-0.5 bg-white/30 rounded-full" />
            Tap to see question
            <span className="inline-block w-8 h-0.5 bg-white/30 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  )
}
