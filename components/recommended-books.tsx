"use client"

import { Button } from "@/components/ui/button"
import { Star, Headphones, BookOpen, ChevronLeft, ChevronRight } from "lucide-react"
import { useRef } from "react"

const books = [
  {
    id: 1,
    title: "سفر به ولایت عزرائیل",
    author: "صادق هدایت",
    rating: 4.5,
    reviews: 1250,
    type: "ebook",
    cover: "/persian-classic-book-cover.jpg",
  },
  {
    id: 2,
    title: "کلیدر",
    author: "محمود دولت‌آبادی",
    rating: 4.8,
    reviews: 890,
    type: "audiobook",
    cover: "/modern-persian-novel-cover.jpg",
  },
  {
    id: 3,
    title: "شازده کوچولو",
    author: "آنتوان دو سنت‌اگزوپری",
    rating: 4.9,
    reviews: 2100,
    type: "ebook",
    cover: "/little-prince-persian-edition.jpg",
  },
  {
    id: 4,
    title: "سووشون",
    author: "سیمین دانشور",
    rating: 4.7,
    reviews: 1450,
    type: "audiobook",
    cover: "/persian-literature-suvashun.jpg",
  },
  {
    id: 5,
    title: "گاوخونی",
    author: "غلامحسین ساعدی",
    rating: 4.6,
    reviews: 780,
    type: "ebook",
    cover: "/gavkhuni-persian-book.jpg",
  },
  {
    id: 6,
    title: "مثل همیشه",
    author: "زویا پیرزاد",
    rating: 4.4,
    reviews: 920,
    type: "audiobook",
    cover: "/contemporary-persian-fiction.jpg",
  },
]

export function RecommendedBooks() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300
      scrollRef.current.scrollBy({
        left: direction === "right" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section className="py-fluid-lg md:py-fluid-xl bg-secondary/30">
      <div className="container-responsive">
        <div className="flex items-center justify-between mb-fluid md:mb-fluid-lg">
          <h2 className="text-fluid-2xl md:text-fluid-3xl font-bold">کتاب‌های پیشنهادی</h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              className="rounded-full h-9 w-9 md:h-10 md:w-10 neomorph-sm"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              className="rounded-full h-9 w-9 md:h-10 md:w-10 neomorph-sm"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-fluid overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {books.map((book) => (
            <div
              key={book.id}
              className="neomorph flex-shrink-0 w-[180px] sm:w-[200px] md:w-[220px] lg:w-[240px] overflow-hidden hover:neomorph-sm transition-all cursor-pointer group snap-start rounded-2xl bg-card"
            >
              <div className="relative aspect-[2/3] overflow-hidden bg-muted">
                <img
                  src={book.cover || "/placeholder.svg"}
                  alt={book.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2 left-2 glass rounded-full p-1.5">
                  {book.type === "audiobook" ? (
                    <Headphones className="h-3.5 w-3.5 md:h-4 md:w-4 text-primary" />
                  ) : (
                    <BookOpen className="h-3.5 w-3.5 md:h-4 md:w-4 text-primary" />
                  )}
                </div>
              </div>
              <div className="p-3 md:p-4 space-y-1.5 md:space-y-2">
                <h3 className="font-semibold text-fluid-sm md:text-fluid-base line-clamp-1 leading-snug">
                  {book.title}
                </h3>
                <p className="text-fluid-sm text-muted-foreground line-clamp-1">{book.author}</p>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 md:h-3.5 md:w-3.5 fill-yellow-400 text-yellow-400" />
                  <span className="text-fluid-sm font-medium">{book.rating}</span>
                  <span className="text-xs text-muted-foreground">({book.reviews})</span>
                </div>
                <Button
                  size="sm"
                  className="w-full text-fluid-sm h-8 md:h-9 neomorph-inset bg-transparent"
                  variant="outline"
                >
                  مشاهده کتاب
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
