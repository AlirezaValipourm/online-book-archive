"use client"

import { Button } from "@/components/ui/button"
import { Mic, Play, Clock, ChevronLeft, ChevronRight } from "lucide-react"
import { useRef } from "react"
import Link from "next/link"

const podcasts = [
  {
    id: 1,
    title: "داستان‌های شب",
    host: "رضا امیرخانی",
    duration: "45 دقیقه",
    episodes: 24,
    cover: "/persian-podcast-night-stories.jpg",
  },
  {
    id: 2,
    title: "کتاب‌خوانی با دوستان",
    host: "سارا محمدی",
    duration: "30 دقیقه",
    episodes: 18,
    cover: "/persian-book-reading-podcast.jpg",
  },
  {
    id: 3,
    title: "ادبیات معاصر",
    host: "علی کریمی",
    duration: "50 دقیقه",
    episodes: 32,
    cover: "/contemporary-literature-podcast.jpg",
  },
  {
    id: 4,
    title: "شعر و موسیقی",
    host: "مریم احمدی",
    duration: "40 دقیقه",
    episodes: 15,
    cover: "/poetry-music-persian-podcast.jpg",
  },
  {
    id: 5,
    title: "تاریخ ادبیات",
    host: "محمد رضایی",
    duration: "55 دقیقه",
    episodes: 28,
    cover: "/literature-history-podcast.jpg",
  },
]

export function PodcastsSection() {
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
    <section className="py-fluid-lg md:py-fluid-xl bg-background">
      <div className="container-responsive">
        <div className="flex items-center justify-between mb-fluid md:mb-fluid-lg">
          <div>
            <h2 className="text-fluid-2xl md:text-fluid-3xl font-bold mb-2">پادکست‌های محبوب</h2>
            <p className="text-fluid-sm md:text-fluid-base text-muted-foreground">به بهترین پادکست‌های ادبی گوش دهید</p>
          </div>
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
          {podcasts.map((podcast) => (
            <div
              key={podcast.id}
              className="neomorph flex-shrink-0 w-[180px] sm:w-[200px] md:w-[220px] lg:w-[240px] overflow-hidden hover:neomorph-sm transition-all cursor-pointer group snap-start rounded-2xl bg-card"
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={podcast.cover || "/placeholder.svg"}
                  alt={podcast.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary flex items-center justify-center">
                    <Play className="h-5 w-5 md:h-6 md:w-6 text-primary-foreground mr-0.5" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute top-2 left-2 glass rounded-full p-1.5">
                  <Mic className="h-3.5 w-3.5 md:h-4 md:w-4 text-primary" />
                </div>
              </div>
              <div className="p-3 md:p-4 space-y-1.5 md:space-y-2">
                <h3 className="font-semibold text-fluid-sm md:text-fluid-base line-clamp-1 leading-snug">
                  {podcast.title}
                </h3>
                <p className="text-fluid-sm text-muted-foreground line-clamp-1">{podcast.host}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{podcast.duration}</span>
                  </div>
                  <span>{podcast.episodes} قسمت</span>
                </div>
                <Button
                  size="sm"
                  className="w-full text-fluid-sm h-8 md:h-9 neomorph-inset bg-transparent"
                  variant="outline"
                >
                  گوش دادن
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-fluid-lg text-center">
          <Link href="/podcasts">
            <Button variant="outline" size="lg" className="neomorph-sm bg-transparent">
              مشاهده همه پادکست‌ها
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
