"use client"

import { useState, useCallback, useMemo, useEffect } from "react"
import { flashcards as allFlashcards, categories, type Flashcard as FlashcardType } from "@/lib/flashcards-data"
import { Flashcard } from "./flashcard"
import { FlashcardControls } from "./flashcard-controls"
import { ProgressBar } from "./progress-bar"
import { CategoryFilter } from "./category-filter"
import { IntroScreen } from "./intro-screen"
import { GraduationCap, BookOpen, Trophy, Home, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array]
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[newArray[i], newArray[j]] = [newArray[j], newArray[i]]
  }
  return newArray
}

export function FlashcardsApp() {
  const [showIntro, setShowIntro] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [masteredIds, setMasteredIds] = useState<Set<number>>(new Set())
  const [cards, setCards] = useState<FlashcardType[]>(allFlashcards)
  const [showCelebration, setShowCelebration] = useState(false)
  const [confettiParticles, setConfettiParticles] = useState<Array<{id: number, left: number, delay: number, color: string}>>([])

  const filteredCards = useMemo(() => {
    if (selectedCategory === null) return cards
    return cards.filter(card => card.category === selectedCategory)
  }, [cards, selectedCategory])

  const currentCard = filteredCards[currentIndex]
  const totalCards = filteredCards.length
  const masteredCount = filteredCards.filter(card => masteredIds.has(card.id)).length

  useEffect(() => {
    if (masteredCount === totalCards && totalCards > 0 && !showIntro) {
      setShowCelebration(true)
      // Generate confetti particles
      const colors = ['#22577A', '#38A3A5', '#57CC99', '#80ED99', '#C7F9CC']
      const particles = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        color: colors[Math.floor(Math.random() * colors.length)]
      }))
      setConfettiParticles(particles)
    }
  }, [masteredCount, totalCards, showIntro])

  const handleFlip = useCallback(() => {
    setIsFlipped(prev => !prev)
  }, [])

  const handleNext = useCallback(() => {
    if (currentIndex < totalCards - 1) {
      setIsFlipped(false)
      setTimeout(() => setCurrentIndex(prev => prev + 1), 150)
    }
  }, [currentIndex, totalCards])

  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      setIsFlipped(false)
      setTimeout(() => setCurrentIndex(prev => prev - 1), 150)
    }
  }, [currentIndex])

  const handleShuffle = useCallback(() => {
    setIsFlipped(false)
    setCurrentIndex(0)
    setCards(shuffleArray(allFlashcards))
  }, [])

  const handleReset = useCallback(() => {
    setMasteredIds(new Set())
    setCurrentIndex(0)
    setIsFlipped(false)
    setCards(allFlashcards)
    setShowCelebration(false)
  }, [])

  const handleMarkMastered = useCallback(() => {
    if (currentCard) {
      setMasteredIds(prev => new Set(prev).add(currentCard.id))
      // Auto-advance to next card
      if (currentIndex < totalCards - 1) {
        handleNext()
      }
    }
  }, [currentCard, currentIndex, totalCards, handleNext])

  const handleMarkNotMastered = useCallback(() => {
    if (currentCard) {
      setMasteredIds(prev => {
        const newSet = new Set(prev)
        newSet.delete(currentCard.id)
        return newSet
      })
    }
  }, [currentCard])

  const handleCategoryChange = useCallback((category: string | null) => {
    setSelectedCategory(category)
    setCurrentIndex(0)
    setIsFlipped(false)
    setShowCelebration(false)
  }, [])

  const handleStartStudying = useCallback(() => {
    setShowIntro(false)
  }, [])

  const handleGoHome = useCallback(() => {
    setShowIntro(true)
    setShowCelebration(false)
  }, [])

  // Keyboard navigation
  useEffect(() => {
    if (showIntro) return
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrevious()
      if (e.key === "ArrowRight") handleNext()
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault()
        handleFlip()
      }
      if (e.key === "Escape") handleGoHome()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [showIntro, handlePrevious, handleNext, handleFlip, handleGoHome])

  // Show intro screen
  if (showIntro) {
    return (
      <IntroScreen 
        onStart={handleStartStudying}
        onSelectCategory={handleCategoryChange}
      />
    )
  }

  // Show celebration screen when all mastered
  if (showCelebration) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center overflow-hidden relative">
        {/* Confetti */}
        {confettiParticles.map(particle => (
          <div
            key={particle.id}
            className="absolute w-3 h-3 rounded-sm animate-confetti"
            style={{
              left: `${particle.left}%`,
              top: '-20px',
              backgroundColor: particle.color,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
        
        <div className="bg-card rounded-3xl p-10 shadow-2xl text-center max-w-lg mx-4 border border-border animate-in zoom-in-95 duration-500 relative z-10">
          <div className="relative inline-flex mb-6">
            <div className="p-5 rounded-2xl bg-accent/20">
              <Trophy className="w-16 h-16 text-accent" />
            </div>
            <div className="absolute -top-2 -right-2 p-2 rounded-full bg-primary animate-pulse">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-foreground mb-3">
            Congratulations!
          </h2>
          <p className="text-muted-foreground mb-6 text-lg">
            You&apos;ve mastered all {totalCards} cards
            {selectedCategory ? ` in "${selectedCategory}"` : ""}!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button 
              onClick={handleReset}
              variant="outline"
              size="lg"
              className="rounded-full gap-2"
            >
              Study Again
            </Button>
            <Button 
              onClick={handleGoHome}
              size="lg"
              className="rounded-full gap-2"
            >
              <Home className="w-4 h-4" />
              Back to Topics
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (!currentCard) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">No cards found for this category.</p>
          <Button onClick={handleGoHome} variant="outline" className="rounded-full">
            <Home className="w-4 h-4 mr-2" />
            Back to Topics
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 md:py-10 space-y-6">
        {/* Header */}
        <header className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={handleGoHome}
            className="rounded-full gap-2 text-muted-foreground hover:text-foreground"
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">Topics</span>
          </Button>
          
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-primary/10">
              <GraduationCap className="w-5 h-5 text-primary" />
            </div>
            <h1 className="text-lg font-bold text-foreground hidden md:block">
              Learning Environments
            </h1>
          </div>
          
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">{totalCards}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/20">
              <Trophy className="w-4 h-4 text-accent-foreground" />
              <span className="text-accent-foreground font-semibold">{masteredCount}</span>
            </div>
          </div>
        </header>

        {/* Category Filter */}
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategoryChange}
        />

        {/* Progress */}
        <ProgressBar
          current={currentIndex}
          total={totalCards}
          mastered={masteredCount}
        />

        {/* Flashcard */}
        <div className="py-2">
          <Flashcard
            front={currentCard.front}
            back={currentCard.back}
            category={currentCard.category}
            isFlipped={isFlipped}
            isMastered={masteredIds.has(currentCard.id)}
            onFlip={handleFlip}
          />
        </div>

        {/* Controls */}
        <FlashcardControls
          onPrevious={handlePrevious}
          onNext={handleNext}
          onShuffle={handleShuffle}
          onReset={handleReset}
          onMarkMastered={handleMarkMastered}
          onMarkNotMastered={handleMarkNotMastered}
          canGoPrevious={currentIndex > 0}
          canGoNext={currentIndex < totalCards - 1}
          isMastered={masteredIds.has(currentCard.id)}
        />

        {/* Keyboard hints */}
        <div className="text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-2 flex-wrap">
            <kbd className="px-2 py-1 rounded-lg bg-card border border-border text-xs font-mono shadow-sm">←</kbd>
            <kbd className="px-2 py-1 rounded-lg bg-card border border-border text-xs font-mono shadow-sm">→</kbd>
            <span>Navigate</span>
            <span className="mx-2">·</span>
            <kbd className="px-2 py-1 rounded-lg bg-card border border-border text-xs font-mono shadow-sm">Space</kbd>
            <span>Flip</span>
            <span className="mx-2">·</span>
            <kbd className="px-2 py-1 rounded-lg bg-card border border-border text-xs font-mono shadow-sm">Esc</kbd>
            <span>Topics</span>
          </p>
        </div>
      </div>
    </div>
  )
}
