"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Mic, Play, Clock, Filter, Search, Radio, Sparkles, TrendingUp, Headphones, Users, Award } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Pagination } from "@/components/pagination"
import { useState } from "react"
import Link from "next/link"

const allPodcasts = [
  {
    id: 1,
    title: "داستان‌های شب",
    host: "رضا امیرخانی",
    duration: "45 دقیقه",
    episodes: 24,
    category: "داستان",
    description: "هر شب یک داستان جذاب از ادبیات کلاسیک و معاصر",
    cover: "/persian-podcast-night-stories.jpg",
  },
  {
    id: 2,
    title: "کتاب‌خوانی با دوستان",
    host: "سارا محمدی",
    duration: "30 دقیقه",
    episodes: 18,
    category: "بحث و گفتگو",
    description: "بررسی و نقد کتاب‌های پرفروش با حضور مهمانان ویژه",
    cover: "/persian-book-reading-podcast.jpg",
  },
  {
    id: 3,
    title: "ادبیات معاصر",
    host: "علی کریمی",
    duration: "50 دقیقه",
    episodes: 32,
    category: "آموزشی",
    description: "آشنایی با نویسندگان و آثار برجسته ادبیات معاصر ایران",
    cover: "/contemporary-literature-podcast.jpg",
  },
  {
    id: 4,
    title: "شعر و موسیقی",
    host: "مریم احمدی",
    duration: "40 دقیقه",
    episodes: 15,
    category: "شعر",
    description: "ترکیب زیبای شعر کلاسیک و موسیقی سنتی ایرانی",
    cover: "/poetry-music-persian-podcast.jpg",
  },
  {
    id: 5,
    title: "تاریخ ادبیات",
    host: "محمد رضایی",
    duration: "55 دقیقه",
    episodes: 28,
    category: "تاریخی",
    description: "سفری در تاریخ ادبیات فارسی از گذشته تا امروز",
    cover: "/literature-history-podcast.jpg",
  },
  {
    id: 6,
    title: "نویسندگان جوان",
    host: "نگار حسینی",
    duration: "35 دقیقه",
    episodes: 12,
    category: "مصاحبه",
    description: "گفتگو با نویسندگان نسل جدید و آشنایی با آثارشان",
    cover: "/young-writers-podcast.jpg",
  },
  {
    id: 7,
    title: "کتاب‌های صوتی کلاسیک",
    host: "حسین مرادی",
    duration: "60 دقیقه",
    episodes: 40,
    category: "کتاب صوتی",
    description: "خواندن کامل آثار کلاسیک ادبیات فارسی",
    cover: "/classic-audiobook-persian.jpg",
  },
  {
    id: 8,
    title: "فلسفه و ادبیات",
    host: "دکتر امین صادقی",
    duration: "48 دقیقه",
    episodes: 22,
    category: "فلسفی",
    description: "بررسی مفاهیم فلسفی در آثار ادبی",
    cover: "/persian-podcast-night-stories.jpg",
  },
  {
    id: 9,
    title: "رمان‌های پلیسی",
    host: "کامران نوری",
    duration: "42 دقیقه",
    episodes: 16,
    category: "پلیسی",
    description: "بررسی و تحلیل بهترین رمان‌های پلیسی جهان",
    cover: "/persian-book-reading-podcast.jpg",
  },
  {
    id: 10,
    title: "ادبیات جهان",
    host: "لیلا رضوی",
    duration: "38 دقیقه",
    episodes: 25,
    category: "بین‌المللی",
    description: "آشنایی با آثار برجسته ادبیات جهان",
    cover: "/contemporary-literature-podcast.jpg",
  },
]

const categories = [
  { id: "all", name: "همه", count: 10 },
  { id: "story", name: "داستان", count: 1 },
  { id: "discussion", name: "بحث و گفتگو", count: 1 },
  { id: "educational", name: "آموزشی", count: 1 },
  { id: "poetry", name: "شعر", count: 1 },
  { id: "history", name: "تاریخی", count: 1 },
  { id: "interview", name: "مصاحبه", count: 1 },
  { id: "audiobook", name: "کتاب صوتی", count: 1 },
]

const ITEMS_PER_PAGE = 6

export default function PodcastsPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const totalPages = Math.ceil(allPodcasts.length / ITEMS_PER_PAGE)

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const currentPodcasts = allPodcasts.slice(startIndex, endIndex)

  return (
    <div className="min-h-screen relative">
      {/* Advanced Gradient Background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-background via-accent/3 to-background" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      {/* Decorative Elements */}
      <div className="fixed top-20 left-10 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -z-10" />
      <div className="fixed bottom-20 right-10 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-accent/3 to-primary/3 rounded-full blur-3xl opacity-20 -z-10" />

      <main className="py-8 md:py-12 lg:py-16 relative">
        <div className="container-responsive px-4 md:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="mb-10 md:mb-12 lg:mb-16 text-center">
            <Badge variant="secondary" className="gap-2 px-4 py-2 text-sm neomorph bg-accent/10 text-accent border-accent/20 hover:bg-accent/20 mb-6">
              <Radio className="h-4 w-4" />
              <span>پادکست‌های فارسی</span>
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-balance leading-tight">
              گوش دادن به{" "}
              <span className="bg-gradient-to-l from-accent to-primary bg-clip-text text-transparent">
                پادکست‌ها
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed mb-8">
              بهترین پادکست‌های ادبی، فرهنگی و آموزشی را در هر زمان و مکان گوش دهید. از داستان‌های شب تا بررسی آثار کلاسیک
            </p>

            {/* Stats Section */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mb-8">
              <Card className="neomorph border-0 bg-background/50 backdrop-blur-sm">
                <CardContent className="p-4 md:p-6 flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-accent/10">
                    <Headphones className="h-6 w-6 text-accent" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl md:text-3xl font-bold text-accent">۱۲۰۰+</div>
                    <div className="text-sm text-muted-foreground">پادکست موجود</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="neomorph border-0 bg-background/50 backdrop-blur-sm">
                <CardContent className="p-4 md:p-6 flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl md:text-3xl font-bold text-primary">۵۰K+</div>
                    <div className="text-sm text-muted-foreground">شنونده فعال</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="neomorph border-0 bg-background/50 backdrop-blur-sm">
                <CardContent className="p-4 md:p-6 flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-chart-3/10">
                    <Award className="h-6 w-6 text-chart-3" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl md:text-3xl font-bold text-chart-3">۴.۹</div>
                    <div className="text-sm text-muted-foreground">رتبه کاربران</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Categories Section */}
          <div className="mb-8 md:mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-accent/10 neomorph-sm">
                <Filter className="h-5 w-5 text-accent" />
              </div>
              <h2 className="text-xl md:text-2xl font-bold">دسته‌بندی‌ها</h2>
            </div>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="default"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`neomorph-sm transition-all duration-300 h-11 md:h-12 px-5 md:px-6 ${selectedCategory === category.id
                      ? "bg-gradient-to-r from-accent to-primary text-primary-foreground shadow-lg scale-105"
                      : "bg-card/80 backdrop-blur-sm hover:bg-accent/20 hover:scale-105"
                    }`}
                >
                  {category.name}
                  <span className="mr-2 px-2 py-0.5 rounded-full bg-background/20 text-xs font-bold">
                    {category.count}
                  </span>
                </Button>
              ))}
            </div>
          </div>

          {/* Search Section */}
          <div className="mb-10 md:mb-12">
            <Card className="neomorph border-0 bg-card/80 backdrop-blur-sm">
              <CardContent className="p-4 md:p-6">
                <div className="flex flex-col md:flex-row gap-3 md:gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      placeholder="جستجوی پادکست، مجری یا موضوع..."
                      className="pr-12 h-12 md:h-14 text-base md:text-lg bg-background/50 border-border/50 focus:border-accent/50 neomorph-inset"
                    />
                  </div>
                  <Button
                    size="lg"
                    className="h-12 md:h-14 px-6 md:px-8 neomorph shadow-lg hover:shadow-xl transition-all bg-gradient-to-r from-accent to-primary"
                  >
                    <Search className="h-5 w-5 ml-2" />
                    جستجو
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Podcasts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mb-12">
            {currentPodcasts.map((podcast, index) => (
              <Link href={`/podcasts/${podcast.id}`} key={podcast.id}>
                <Card 
                  className="neomorph border-0 overflow-hidden hover:shadow-2xl transition-all cursor-pointer group bg-card/80 backdrop-blur-sm h-full hover:scale-[1.03] duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-accent/5 to-primary/5">
                    <img
                      src={podcast.cover || "/placeholder.svg"}
                      alt={podcast.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Gradient Overlay with Play Button */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-r from-accent to-primary flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform neomorph animate-pulse">
                        <Play className="h-7 w-7 md:h-9 md:w-9 text-white mr-1" fill="currentColor" />
                      </div>
                    </div>
                    
                    {/* Type Badge */}
                    <div className="absolute top-3 left-3 backdrop-blur-md bg-background/90 rounded-full p-2.5 shadow-lg neomorph-sm">
                      <Mic className="h-4 w-4 text-accent" />
                    </div>
                    
                    {/* Category Badge */}
                    <div className="absolute top-3 right-3 backdrop-blur-md bg-background/90 rounded-lg px-3 py-1.5 shadow-lg">
                      <span className="text-xs font-semibold text-accent">{podcast.category}</span>
                    </div>

                    {/* Episode Count Badge */}
                    <div className="absolute bottom-3 left-3 backdrop-blur-md bg-background/90 rounded-lg px-3 py-1.5 shadow-lg">
                      <span className="text-xs font-bold text-primary">{podcast.episodes} قسمت</span>
                    </div>
                  </div>

                  <CardContent className="p-5 space-y-3">
                    <h3 className="font-bold text-base md:text-lg line-clamp-1 leading-tight group-hover:text-accent transition-colors">
                      {podcast.title}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Radio className="h-4 w-4 text-accent" />
                      <p className="line-clamp-1">{podcast.host}</p>
                    </div>
                    
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed min-h-[2.5rem]">
                      {podcast.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t border-border/50">
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-accent" />
                        <span className="font-medium">{podcast.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-primary" />
                        <span className="font-medium">جدید</span>
                      </div>
                    </div>
                    
                    <Button
                      size="default"
                      className="w-full h-11 neomorph shadow-lg bg-gradient-to-r from-accent/90 to-primary/90 hover:from-accent hover:to-primary text-primary-foreground transition-all group-hover:shadow-xl"
                    >
                      <Play className="h-4 w-4 ml-2" fill="currentColor" />
                      <span className="font-semibold">گوش دادن</span>
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </div>
      </main>
    </div>
  )
}
