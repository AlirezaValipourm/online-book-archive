import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Play, Mic, Clock, Calendar, Heart, Share2, Download, Radio } from "lucide-react"
import { notFound } from "next/navigation"

const podcasts = [
  {
    id: 1,
    title: "داستان‌های شب",
    host: "رضا امیرخانی",
    duration: "45 دقیقه",
    episodes: 24,
    category: "داستان",
    description: "هر شب یک داستان جذاب از ادبیات کلاسیک و معاصر",
    cover: "/persian-podcast-night-stories.jpg",
    fullDescription:
      "پادکست داستان‌های شب مجموعه‌ای از بهترین داستان‌های کوتاه و بلند ادبیات فارسی است که با صدای گرم و دلنشین رضا امیرخانی روایت می‌شود. در هر قسمت، یک داستان کامل یا بخشی از یک رمان معروف خوانده می‌شود.",
    releaseDate: "۱۴۰۲/۰۱/۱۵",
    language: "فارسی",
    rating: 4.8,
    listeners: 15000,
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
    fullDescription:
      "در این پادکست، سارا محمدی به همراه مهمانان ویژه، کتاب‌های پرفروش و محبوب را بررسی و نقد می‌کنند. گفتگوهای صمیمی و تحلیل‌های عمیق از آثار ادبی.",
    releaseDate: "۱۴۰۲/۰۳/۱۰",
    language: "فارسی",
    rating: 4.6,
    listeners: 12000,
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
    fullDescription:
      "پادکست ادبیات معاصر به بررسی جامع نویسندگان و آثار برجسته ادبیات معاصر ایران می‌پردازد. در هر قسمت، یک نویسنده یا جریان ادبی به طور کامل معرفی می‌شود.",
    releaseDate: "۱۴۰۱/۱۱/۲۰",
    language: "فارسی",
    rating: 4.9,
    listeners: 18000,
  },
]

const episodes = [
  { id: 1, title: "قسمت اول: آغاز سفر", duration: "45:30", date: "۱۴۰۲/۰۸/۱۵" },
  { id: 2, title: "قسمت دوم: داستان‌های کوتاه هدایت", duration: "42:15", date: "۱۴۰۲/۰۸/۰۸" },
  { id: 3, title: "قسمت سوم: رمان‌های معاصر", duration: "48:20", date: "۱۴۰۲/۰۸/۰۱" },
  { id: 4, title: "قسمت چهارم: شعر نو", duration: "40:45", date: "۱۴۰۲/۰۷/۲۵" },
  { id: 5, title: "قسمت پنجم: ادبیات کودک", duration: "38:30", date: "۱۴۰۲/۰۷/۱۸" },
]

export default function PodcastDetailPage({ params }: { params: { id: string } }) {
  const podcast = podcasts.find((p) => p.id === Number.parseInt(params.id))

  if (!podcast) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-40 left-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-chart-2/5 rounded-full blur-3xl" />
      </div>

      <main className="py-8 md:py-12 lg:py-16">
        <div className="container-responsive px-4 md:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Radio className="h-4 w-4 text-accent" />
            <span>جزئیات پادکست</span>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 md:gap-10 lg:gap-12">
            {/* Podcast Cover Section */}
            <div className="lg:col-span-2">
              <div className="neomorph rounded-3xl overflow-hidden bg-card/80 backdrop-blur-sm sticky top-8 shadow-xl">
                <div className="relative aspect-square bg-muted">
                  <img
                    src={podcast.cover || "/placeholder.svg"}
                    alt={podcast.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="flex items-center justify-center mb-4">
                      <Button
                        size="lg"
                        className="w-20 h-20 rounded-full neomorph shadow-2xl bg-gradient-to-r from-primary to-accent hover:scale-110 transition-transform"
                      >
                        <Play className="h-8 w-8 mr-1 text-white" fill="currentColor" />
                      </Button>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4 glass rounded-full p-2 shadow-lg">
                    <Mic className="h-5 w-5 text-accent" />
                  </div>
                  <div className="absolute top-4 right-4 glass rounded-lg px-3 py-1.5 shadow-lg">
                    <span className="text-sm font-medium">{podcast.category}</span>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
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
                      <Button
                        size="icon"
                        variant="outline"
                        className="neomorph-sm bg-transparent hover:bg-chart-2/10 transition-colors"
                      >
                        <Download className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                  <Button size="lg" className="w-full neomorph shadow-lg gap-2 h-12 md:h-14 text-base">
                    <Play className="h-5 w-5" />
                    <span>پخش آخرین قسمت</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Podcast Details Section */}
            <div className="lg:col-span-3 space-y-6 md:space-y-8">
              <div>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 leading-tight text-balance">
                  {podcast.title}
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-4">مجری: {podcast.host}</p>
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center gap-2 text-muted-foreground px-3 py-1.5 rounded-lg bg-muted/30">
                    <Clock className="h-5 w-5" />
                    <span>{podcast.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground px-3 py-1.5 rounded-lg bg-muted/30">
                    <Calendar className="h-5 w-5" />
                    <span>{podcast.episodes.toLocaleString("fa-IR")} قسمت</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground px-3 py-1.5 rounded-lg bg-muted/30">
                    <span>{podcast.listeners.toLocaleString("fa-IR")} شنونده</span>
                  </div>
                </div>
              </div>

              <div className="neomorph rounded-2xl p-6 md:p-8 bg-card/80 backdrop-blur-sm shadow-lg">
                <h2 className="text-xl md:text-2xl font-bold mb-4">درباره پادکست</h2>
                <p className="text-base md:text-lg leading-relaxed text-muted-foreground mb-4">{podcast.description}</p>
                <p className="text-base md:text-lg leading-relaxed text-muted-foreground">{podcast.fullDescription}</p>
              </div>

              <div className="neomorph rounded-2xl p-6 md:p-8 bg-card/80 backdrop-blur-sm shadow-lg">
                <h2 className="text-xl md:text-2xl font-bold mb-6">مشخصات</h2>
                <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-1 p-4 rounded-xl bg-muted/30">
                    <p className="text-sm text-muted-foreground">تاریخ انتشار</p>
                    <p className="text-base md:text-lg font-medium">{podcast.releaseDate}</p>
                  </div>
                  <div className="space-y-1 p-4 rounded-xl bg-muted/30">
                    <p className="text-sm text-muted-foreground">زبان</p>
                    <p className="text-base md:text-lg font-medium">{podcast.language}</p>
                  </div>
                  <div className="space-y-1 p-4 rounded-xl bg-muted/30">
                    <p className="text-sm text-muted-foreground">امتیاز</p>
                    <p className="text-base md:text-lg font-medium">{podcast.rating.toLocaleString("fa-IR")} از ۵</p>
                  </div>
                  <div className="space-y-1 p-4 rounded-xl bg-muted/30">
                    <p className="text-sm text-muted-foreground">تعداد شنوندگان</p>
                    <p className="text-base md:text-lg font-medium">{podcast.listeners.toLocaleString("fa-IR")} نفر</p>
                  </div>
                </div>
              </div>

              <div className="neomorph rounded-2xl p-6 md:p-8 bg-card/80 backdrop-blur-sm shadow-lg">
                <h2 className="text-xl md:text-2xl font-bold mb-6">قسمت‌ها</h2>
                <div className="space-y-4">
                  {episodes.map((episode) => (
                    <div
                      key={episode.id}
                      className="flex items-center gap-4 p-4 rounded-xl hover:bg-muted/50 transition-all cursor-pointer group neomorph-sm"
                    >
                      <Button
                        size="icon"
                        variant="outline"
                        className="neomorph-sm bg-transparent flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm md:text-base line-clamp-1 group-hover:text-primary transition-colors">
                          {episode.title}
                        </h4>
                        <div className="flex items-center gap-3 text-xs md:text-sm text-muted-foreground mt-1">
                          <span>{episode.duration}</span>
                          <span>•</span>
                          <span>{episode.date}</span>
                        </div>
                      </div>
                      <Button size="icon" variant="ghost" className="flex-shrink-0 hover:bg-accent/10">
                        <Download className="h-4 w-4" />
                      </Button>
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
