"use client"

import { cn } from "@/lib/utils"

interface CategoryFilterProps {
  categories: string[]
  selectedCategory: string | null
  onSelectCategory: (category: string | null) => void
}

export function CategoryFilter({ categories, selectedCategory, onSelectCategory }: CategoryFilterProps) {
  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={() => onSelectCategory(null)}
          className={cn(
            "px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
            selectedCategory === null
              ? "bg-primary text-primary-foreground shadow-lg scale-105"
              : "bg-card border border-border text-card-foreground hover:bg-secondary hover:scale-105 hover:shadow-md"
          )}
        >
          All Cards
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={cn(
              "px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
              selectedCategory === category
                ? "bg-primary text-primary-foreground shadow-lg scale-105"
                : "bg-card border border-border text-card-foreground hover:bg-secondary hover:scale-105 hover:shadow-md"
            )}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  )
}
