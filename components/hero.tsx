import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, BookOpen, Headphones, Star, Users, TrendingUp, Sparkles, Play, ArrowLeft } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-fluid-lg md:py-fluid-xl lg:py-20">
      {/* Advanced Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/3 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent" />
      
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary/3 to-accent/3 rounded-full blur-3xl opacity-30" />

      <div className="container-responsive relative z-10">
        <div className="grid gap-fluid lg:grid-cols-2 lg:gap-12 items-center">
          {/* Text Content */}
          <div className="flex flex-col justify-center space-y-6 md:space-y-8 text-center lg:text-right">
            {/* Badge */}
            <div className="flex justify-center lg:justify-start">
              <Badge variant="secondary" className="gap-2 px-4 py-2 text-sm neomorph bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
                <Sparkles className="h-4 w-4" />
                <span>جدیدترین کتاب‌ها و پادکست‌ها</span>
              </Badge>
            </div>

            {/* Heading */}
            <div className="space-y-4 md:space-y-6">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-[1.1]">
                لذت خواندن و شنیدن
                <span className="block mt-2 md:mt-3 bg-gradient-to-l from-primary to-accent bg-clip-text text-transparent">
                  کتاب‌های فارسی
                </span>
              </h1>
              <p className="mx-auto max-w-[600px] text-muted-foreground text-lg md:text-xl leading-relaxed text-pretty lg:mx-0">
                دسترسی رایگان به هزاران کتاب الکترونیکی و صوتی فارسی. هر جا که هستید، کتاب‌هایتان همراه شماست.
              </p>
            </div>

            {/* Stats */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-4 md:gap-6 p-6 rounded-2xl neomorph bg-background/50 backdrop-blur-sm w-fit mx-auto lg:mx-0">
              <div className="text-center px-2">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <BookOpen className="h-5 w-5 text-primary" />
                  <div className="text-2xl md:text-3xl font-bold text-primary">۵۰۰۰+</div>
                </div>
                <div className="text-sm text-muted-foreground">کتاب الکترونیکی</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-center px-2">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Headphones className="h-5 w-5 text-accent" />
                  <div className="text-2xl md:text-3xl font-bold text-accent">۱۲۰۰+</div>
                </div>
                <div className="text-sm text-muted-foreground">پادکست فارسی</div>
              </div>
              <div className="h-12 w-px bg-border" />
              <div className="text-center px-2">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Users className="h-5 w-5 text-chart-2" />
                  <div className="text-2xl md:text-3xl font-bold text-chart-2">۱۰۰K+</div>
                </div>
                <div className="text-sm text-muted-foreground">کاربر فعال</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="gap-2 text-base md:text-lg h-12 md:h-14 px-8 md:px-10 neomorph shadow-lg hover:shadow-xl transition-all"
                asChild
              >
                <Link href="/books">
                  <BookOpen className="h-5 w-5" />
                  <span>مشاهده کتاب‌ها</span>
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 text-base md:text-lg h-12 md:h-14 px-8 md:px-10 neomorph bg-background/50 backdrop-blur-sm hover:bg-background"
                asChild
              >
                <Link href="/podcasts">
                  <Play className="h-5 w-5" />
                  <span>گوش دادن به پادکست</span>
                </Link>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-background neomorph"
                    />
                  ))}
                </div>
                <span>+۱۰۰ هزار کاربر راضی</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <span>۴.۸ از ۵</span>
              </div>
            </div>
          </div>

          {/* Enhanced Phone Mockup */}
          <div className="relative flex justify-center lg:justify-end mt-8 lg:mt-0">
            <div className="relative w-[280px] sm:w-[320px] md:w-[360px] lg:w-[400px]">
              {/* Floating Badge 1 */}
              <div className="absolute -top-4 -right-4 z-20 animate-float">
                <div className="px-4 py-2 rounded-xl neomorph bg-background/90 backdrop-blur-sm shadow-lg">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-chart-3" />
                    <div>
                      <div className="text-xs text-muted-foreground">پرفروش‌ترین</div>
                      <div className="text-sm font-bold">کتاب هفته</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge 2 */}
              <div className="absolute -bottom-6 -left-6 z-20 animate-float" style={{ animationDelay: "1s" }}>
                <div className="px-4 py-2 rounded-xl neomorph bg-background/90 backdrop-blur-sm shadow-lg">
                  <div className="flex items-center gap-2">
                    <Headphones className="h-4 w-4 text-accent" />
                    <div>
                      <div className="text-xs text-muted-foreground">جدیدترین</div>
                      <div className="text-sm font-bold">پادکست امروز</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Phone Device */}
              <div className="relative aspect-[9/19] rounded-[2.5rem] neomorph bg-card overflow-hidden shadow-2xl">
                {/* Phone Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-foreground/90 rounded-b-3xl z-10" />
                
                {/* Phone Content */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
                <div className="relative h-full p-6 flex flex-col">
                  {/* Header */}
                  <div className="pt-6 pb-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-8 w-24 bg-foreground/10 rounded-lg neomorph-inset" />
                      <div className="h-8 w-8 bg-foreground/10 rounded-full neomorph-inset" />
                    </div>
                  </div>

                  {/* Book Grid */}
                  <div className="flex-1 space-y-4">
                    {/* Featured Book */}
                    <div className="h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl neomorph-inset p-3">
                      <div className="flex gap-3 h-full">
                        <div className="w-20 bg-foreground/10 rounded-lg" />
                        <div className="flex-1 space-y-2">
                          <div className="h-3 w-full bg-foreground/10 rounded" />
                          <div className="h-3 w-3/4 bg-foreground/10 rounded" />
                          <div className="h-3 w-1/2 bg-foreground/10 rounded" />
                        </div>
                      </div>
                    </div>

                    {/* Book Grid */}
                    <div className="grid grid-cols-3 gap-2">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="aspect-[2/3] bg-foreground/10 rounded-lg neomorph-inset" />
                      ))}
                    </div>
                  </div>

                  {/* Bottom Nav */}
                  <div className="pt-4 pb-2">
                    <div className="flex justify-around">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-8 w-8 bg-foreground/10 rounded-full neomorph-inset" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Glow Effects */}
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl" />
              <div className="absolute -z-10 top-0 right-0 w-40 h-40 bg-primary/30 rounded-full blur-2xl" />
              <div className="absolute -z-10 bottom-0 left-0 w-40 h-40 bg-accent/30 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave or Separator */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  )
}
