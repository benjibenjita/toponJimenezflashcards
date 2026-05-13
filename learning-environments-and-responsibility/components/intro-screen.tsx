"use client"

import { Button } from "@/components/ui/button"
import { GraduationCap, BookOpen, Layers, MousePointer, ArrowRight, Sparkles } from "lucide-react"
import { categories } from "@/lib/flashcards-data"

interface IntroScreenProps {
  onStart: () => void
  onSelectCategory: (category: string | null) => void
}

export function IntroScreen({ onStart, onSelectCategory }: IntroScreenProps) {
  const handleCategoryClick = (category: string | null) => {
    onSelectCategory(category)
    onStart()
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          {/* Icon */}
          <div className="relative inline-flex">
            <div className="p-5 rounded-2xl bg-primary/20 backdrop-blur-sm">
              <GraduationCap className="w-12 h-12 text-primary" />
            </div>
            <div className="absolute -top-2 -right-2 p-2 rounded-full bg-accent animate-bounce">
              <Sparkles className="w-4 h-4 text-accent-foreground" />
            </div>
          </div>

          {/* Title */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground text-balance leading-tight">
              Learning Environments & Responsibility
            </h1>
            <p className="text-lg text-muted-foreground max-w-lg mx-auto text-balance">
              Master the Hezemans & Ritzen model with 20 interactive flashcards covering key concepts in educational environments
            </p>
          </div>

          {/* How to use */}
          <div className="bg-card rounded-2xl p-6 border border-border shadow-lg max-w-md mx-auto">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              How to Study
            </h3>
            <ul className="space-y-3 text-left text-sm text-card-foreground">
              <li className="flex items-start gap-3">
                <MousePointer className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span><strong>Click the card</strong> to flip and reveal the answer</span>
              </li>
              <li className="flex items-start gap-3">
                <Layers className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span><strong>Filter by topic</strong> below to focus on specific concepts</span>
              </li>
              <li className="flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                <span><strong>Mark as mastered</strong> when you know a card well</span>
              </li>
            </ul>
          </div>

          {/* Start Button */}
          <Button 
            size="lg" 
            onClick={() => handleCategoryClick(null)}
            className="rounded-full px-8 py-6 text-lg font-semibold gap-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Start Learning
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Topics Section */}
      <div className="bg-card/50 backdrop-blur-sm border-t border-border py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-center font-semibold text-foreground mb-6">
            Or jump to a specific topic:
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryClick(category)}
                className="px-5 py-3 rounded-xl bg-card border border-border text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 hover:scale-105 hover:shadow-md"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
