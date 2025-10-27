"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Headphones, BookOpen, Filter, Search, Sparkles, TrendingUp, Award, Users, Library } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Pagination } from "@/components/pagination"
import { useState } from "react"
import Link from "next/link"

const allBooks = [
  {
    id: 1,
    title: "سفر به ولایت عزرائیل",
    author: "صادق هدایت",
    rating: 4.5,
    reviews: 1250,
    type: "ebook",
    category: "داستان کوتاه",
    price: "۲۵,۰۰۰ تومان",
    cover: "/persian-classic-literature-book.jpg",
  },
  {
    id: 2,
    title: "کلیدر",
    author: "محمود دولت‌آبادی",
    rating: 4.8,
    reviews: 890,
    type: "audiobook",
    category: "رمان",
    price: "۴۵,۰۰۰ تومان",
    cover: "/modern-persian-novel.jpg",
  },
  {
    id: 3,
    title: "شازده کوچولو",
    author: "آنتوان دو سنت‌اگزوپری",
    rating: 4.9,
    reviews: 2100,
    type: "ebook",
    category: "ادبیات کودک",
    price: "۳۰,۰۰۰ تومان",
    cover: "/little-prince-persian.jpg",
  },
  {
    id: 4,
    title: "سووشون",
    author: "سیمین دانشور",
    rating: 4.7,
    reviews: 1450,
    type: "audiobook",
    category: "رمان",
    price: "۵۰,۰۰۰ تومان",
    cover: "/suvashun-persian-book.jpg",
  },
  {
    id: 5,
    title: "گاوخونی",
    author: "غلامحسین ساعدی",
    rating: 4.6,
    reviews: 780,
    type: "ebook",
    category: "داستان",
    price: "۲۸,۰۰۰ تومان",
    cover: "/gavkhuni-persian-literature.jpg",
  },
  {
    id: 6,
    title: "مثل همیشه",
    author: "زویا پیرزاد",
    rating: 4.4,
    reviews: 920,
    type: "audiobook",
    category: "رمان معاصر",
    price: "۳۵,۰۰۰ تومان",
    cover: "/contemporary-persian-fiction.jpg",
  },
  {
    id: 7,
    title: "بوف کور",
    author: "صادق هدایت",
    rating: 4.7,
    reviews: 1680,
    type: "ebook",
    category: "رمان",
    price: "۳۲,۰۰۰ تومان",
    cover: "/blind-owl-persian-book.jpg",
  },
  {
    id: 8,
    title: "شهر قصه",
    author: "محمدرضا شفیعی کدکنی",
    rating: 4.5,
    reviews: 650,
    type: "ebook",
    category: "شعر",
    price: "۲۲,۰۰۰ تومان",
    cover: "/persian-poetry-book.jpg",
  },
  {
    id: 9,
    title: "گلستان",
    author: "سعدی شیرازی",
    rating: 4.9,
    reviews: 3200,
    type: "ebook",
    category: "شعر کلاسیک",
    price: "۲۰,۰۰۰ تومان",
    cover: "/persian-classic-literature-book.jpg",
  },
  {
    id: 10,
    title: "دیوان حافظ",
    author: "حافظ شیرازی",
    rating: 5.0,
    reviews: 4500,
    type: "ebook",
    category: "شعر کلاسیک",
    price: "۲۸,۰۰۰ تومان",
    cover: "/modern-persian-novel.jpg",
  },
  {
    id: 11,
    title: "مثنوی معنوی",
    author: "مولانا جلال‌الدین رومی",
    rating: 4.9,
    reviews: 2800,
    type: "audiobook",
    category: "عرفان",
    price: "۵۵,۰۰۰ تومان",
    cover: "/persian-classic-literature-book.jpg",
  },
  {
    id: 12,
    title: "شاهنامه",
    author: "فردوسی",
    rating: 4.8,
    reviews: 3600,
    type: "ebook",
    category: "حماسه",
    price: "۶۰,۰۰۰ تومان",
    cover: "/modern-persian-novel.jpg",
  },
]

const categories = [
  { id: "all", name: "همه", count: 12 },
  { id: "novel", name: "رمان", count: 4 },
  { id: "story", name: "داستان", count: 2 },
  { id: "poetry", name: "شعر", count: 3 },
  { id: "children", name: "کودک", count: 1 },
  { id: "mysticism", name: "عرفان", count: 1 },
  { id: "epic", name: "حماسه", count: 1 },
]

const ITEMS_PER_PAGE = 8

export default function BooksPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const totalPages = Math.ceil(allBooks.length / ITEMS_PER_PAGE)

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE
  const currentBooks = allBooks.slice(startIndex, endIndex)

  return (
    <div className="min-h-screen relative">
      {/* Advanced Gradient Background */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-background via-primary/3 to-background" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent" />

      {/* Decorative Elements */}
      <div className="fixed top-20 right-10 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="fixed bottom-20 left-10 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl -z-10" />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-primary/3 to-accent/3 rounded-full blur-3xl opacity-20 -z-10" />

      <main className="py-8 md:py-12 lg:py-16 relative">
        <div className="container-responsive px-4 md:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="mb-10 md:mb-12 lg:mb-16 text-center">
            <Badge variant="secondary" className="gap-2 px-4 py-2 text-sm neomorph bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 mb-6">
              <Sparkles className="h-4 w-4" />
              <span>کتابخانه دیجیتال</span>
            </Badge>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-balance leading-tight">
              مجموعه کامل{" "}
              <span className="bg-gradient-to-l from-primary to-accent bg-clip-text text-transparent">
                کتاب‌ها
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed mb-8">
              دسترسی به هزاران کتاب الکترونیکی و صوتی فارسی در یک مکان. از کلاسیک‌های ادبیات تا جدیدترین نشریات
            </p>

            {/* Stats Section */}
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mb-8">
              <Card className="neomorph border-0 bg-background/50 backdrop-blur-sm">
                <CardContent className="p-4 md:p-6 flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Library className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl md:text-3xl font-bold text-primary">۵۰۰۰+</div>
                    <div className="text-sm text-muted-foreground">کتاب موجود</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="neomorph border-0 bg-background/50 backdrop-blur-sm">
                <CardContent className="p-4 md:p-6 flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-accent/10">
                    <Users className="h-6 w-6 text-accent" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl md:text-3xl font-bold text-accent">۱۰۰K+</div>
                    <div className="text-sm text-muted-foreground">خواننده فعال</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="neomorph border-0 bg-background/50 backdrop-blur-sm">
                <CardContent className="p-4 md:p-6 flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-chart-2/10">
                    <Award className="h-6 w-6 text-chart-2" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl md:text-3xl font-bold text-chart-2">۴.۸</div>
                    <div className="text-sm text-muted-foreground">رتبه کاربران</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Categories Section */}
          <div className="mb-8 md:mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-primary/10 neomorph-sm">
                <Filter className="h-5 w-5 text-primary" />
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
                      ? "bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg scale-105"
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
                      placeholder="جستجوی کتاب، نویسنده یا موضوع..."
                      className="pr-12 h-12 md:h-14 text-base md:text-lg bg-background/50 border-border/50 focus:border-primary/50 neomorph-inset"
                    />
                  </div>
                  <Button
                    size="lg"
                    className="h-12 md:h-14 px-6 md:px-8 neomorph shadow-lg hover:shadow-xl transition-all"
                  >
                    <Search className="h-5 w-5 ml-2" />
                    جستجو
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Books Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 lg:gap-6 mb-12">
            {currentBooks.map((book, index) => (
              <Link href={`/books/${book.id}`} key={book.id}>
                <Card
                  className="neomorph border-0 overflow-hidden hover:shadow-2xl transition-all cursor-pointer group bg-card/80 backdrop-blur-sm h-full hover:scale-[1.03] duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="relative aspect-[2/3] overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5">
                    <img
                      src={book.cover || "/placeholder.svg"}
                      alt={book.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Floating Type Badge */}
                    <div className="absolute top-3 left-3 backdrop-blur-md bg-background/90 rounded-full p-2 shadow-lg neomorph-sm">
                      {book.type === "audiobook" ? (
                        <Headphones className="h-4 w-4 text-primary" />
                      ) : (
                        <BookOpen className="h-4 w-4 text-primary" />
                      )}
                    </div>

                    {/* Category Badge */}
                    <div className="absolute top-3 right-3 backdrop-blur-md bg-background/90 rounded-lg px-3 py-1.5 shadow-lg">
                      <span className="text-xs font-semibold text-primary">{book.category}</span>
                    </div>


                  </div>

                  <CardContent className="space-y-3">
                    <h3 className="font-bold text-sm md:text-base line-clamp-2 leading-tight group-hover:text-primary transition-colors min-h-[1.5rem]">
                      {book.title}
                    </h3>

                    <p className="text-xs md:text-sm text-muted-foreground line-clamp-1">{book.author}</p>

                    {/* Quick View Button (appears on hover) */}
                    <div className="">
                      <Button
                        size="sm"
                        className="w-full neomorph shadow-lg backdrop-blur-md bg-primary/90 hover:bg-primary text-primary-foreground h-9"
                      >
                        مشاهده جزییات
                      </Button>
                    </div>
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
