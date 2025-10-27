import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Star, Headphones, BookOpen, ShoppingCart, Heart, Share2, Download, Sparkles } from "lucide-react"
import { notFound } from "next/navigation"

const books = [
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
    description:
      "مجموعه داستان‌های کوتاه صادق هدایت که در سال ۱۳۱۵ منتشر شد. این اثر شامل داستان‌هایی است که با نگاهی سورئالیستی و تاریک به زندگی و مرگ می‌پردازد.",
    pages: 156,
    language: "فارسی",
    publisher: "نشر چشمه",
    publishYear: "۱۳۹۸",
    isbn: "978-964-386-245-7",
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
    description:
      "رمان حماسی کلیدر داستان زندگی مردم یک روستا در دوران قحطی و خشکسالی است. این اثر یکی از برجسته‌ترین آثار ادبیات معاصر ایران محسوب می‌شود.",
    pages: 1200,
    language: "فارسی",
    publisher: "نشر چشمه",
    publishYear: "۱۳۹۷",
    isbn: "978-964-386-189-4",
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
    description:
      "داستان شازده کوچولویی که از سیاره‌ای کوچک به زمین سفر می‌کند و در این سفر با شخصیت‌های مختلفی آشنا می‌شود. این کتاب یکی از محبوب‌ترین کتاب‌های جهان است.",
    pages: 96,
    language: "فارسی",
    publisher: "نشر افق",
    publishYear: "۱۳۹۹",
    isbn: "978-964-445-678-2",
  },
]

export default function BookDetailPage({ params }: { params: { id: string } }) {
  const book = books.find((b) => b.id === Number.parseInt(params.id))

  if (!book) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-40 right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <main className="py-8 md:py-12 lg:py-16">
        <div className="container-responsive px-4 md:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>جزئیات کتاب</span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10 lg:gap-12">
            {/* Book Cover Section */}
            <div className="lg:col-span-2">
              <div className="neomorph rounded-3xl overflow-hidden bg-card/80 backdrop-blur-sm sticky top-8 shadow-xl">
                <div className="relative aspect-[2/3] bg-muted">
                  <img src={book.cover || "/placeholder.svg"} alt={book.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 glass rounded-full p-2 shadow-lg">
                    {book.type === "audiobook" ? (
                      <Headphones className="h-5 w-5 text-primary" />
                    ) : (
                      <BookOpen className="h-5 w-5 text-primary" />
                    )}
                  </div>
                  <div className="absolute top-4 right-4 glass rounded-lg px-3 py-1.5 shadow-lg">
                    <span className="text-sm font-medium">{book.category}</span>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      {book.price}
                    </span>
                    <div className="flex items-center gap-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="neomorph-sm bg-transparent hover:bg-primary/10 transition-colors"
                      >
                        <Heart className="h-5 w-5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        className="neomorph-sm bg-transparent hover:bg-accent/10 transition-colors"
                      >
                        <Share2 className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                  <Button size="lg" className="w-full neomorph shadow-lg gap-2 h-12 md:h-14 text-base">
                    <ShoppingCart className="h-5 w-5" />
                    <span>افزودن به سبد خرید</span>
                  </Button>
                  {book.type === "ebook" && (
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full neomorph-sm gap-2 h-12 bg-transparent hover:bg-muted/50 transition-colors"
                    >
                      <Download className="h-5 w-5" />
                      <span>دانلود نمونه رایگان</span>
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Book Details Section */}
            <div className="lg:col-span-3 space-y-6 md:space-y-8">
              <div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 leading-tight text-balance">
                  {book.title}
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-4">نویسنده: {book.author}</p>
                <div className="flex items-center gap-3 mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${i < Math.floor(book.rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "fill-muted text-muted-foreground"
                          }`}
                      />
                    ))}
                  </div>
                  <span className="text-lg font-medium">{book.rating}</span>
                  <span className="text-muted-foreground">({book.reviews.toLocaleString("fa-IR")} نظر)</span>
                </div>
              </div>

              <div className="neomorph rounded-2xl p-6 md:p-8 bg-card/80 backdrop-blur-sm shadow-lg">
                <h2 className="text-xl md:text-2xl font-bold mb-4">درباره کتاب</h2>
                <p className="text-base md:text-lg leading-relaxed text-muted-foreground">{book.description}</p>
              </div>

              <div className="neomorph rounded-2xl p-6 md:p-8 bg-card/80 backdrop-blur-sm shadow-lg">
                <h2 className="text-xl md:text-2xl font-bold mb-6">مشخصات</h2>
                <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-1 p-4 rounded-xl bg-muted/30">
                    <p className="text-sm text-muted-foreground">تعداد صفحات</p>
                    <p className="text-base md:text-lg font-medium">{book.pages.toLocaleString("fa-IR")} صفحه</p>
                  </div>
                  <div className="space-y-1 p-4 rounded-xl bg-muted/30">
                    <p className="text-sm text-muted-foreground">زبان</p>
                    <p className="text-base md:text-lg font-medium">{book.language}</p>
                  </div>
                  <div className="space-y-1 p-4 rounded-xl bg-muted/30">
                    <p className="text-sm text-muted-foreground">ناشر</p>
                    <p className="text-base md:text-lg font-medium">{book.publisher}</p>
                  </div>
                  <div className="space-y-1 p-4 rounded-xl bg-muted/30">
                    <p className="text-sm text-muted-foreground">سال انتشار</p>
                    <p className="text-base md:text-lg font-medium">{book.publishYear}</p>
                  </div>
                  <div className="space-y-1 sm:col-span-2 p-4 rounded-xl bg-muted/30">
                    <p className="text-sm text-muted-foreground">شابک (ISBN)</p>
                    <p className="text-base md:text-lg font-medium">{book.isbn}</p>
                  </div>
                </div>
              </div>

              <div className="neomorph rounded-2xl p-6 md:p-8 bg-card/80 backdrop-blur-sm shadow-lg">
                <h2 className="text-xl md:text-2xl font-bold mb-6">نظرات خوانندگان</h2>
                <div className="space-y-6">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="border-b border-border pb-6 last:border-0 last:pb-0">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0 neomorph-sm">
                          <span className="text-lg font-bold text-primary">ک</span>
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold">کاربر {i.toLocaleString("fa-IR")}</h4>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, j) => (
                                <Star
                                  key={j}
                                  className={`h-3.5 w-3.5 ${j < 4 ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted-foreground"
                                    }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                            کتاب بسیار جذاب و خواندنی بود. به همه علاقه‌مندان به ادبیات فارسی توصیه می‌کنم.
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
