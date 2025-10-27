import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BookOpen, Target, Users, Heart, Award, TrendingUp, Mail, Phone, MapPin, User } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-primary/5 to-background">
      {/* Hero Section */}
      <section className="py-fluid-xl border-b border-border/50">
        <div className="container-responsive">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-2xl bg-primary/10 neomorph">
                <BookOpen className="h-16 w-16 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance">
              درباره <span className="text-primary">کتابخانه</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed">
              پلتفرم جامع کتاب‌های الکترونیکی و پادکست‌های فارسی، با هدف ترویج فرهنگ مطالعه و دسترسی آسان به محتوای با
              کیفیت
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-fluid-xl">
        <div className="container-responsive">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                <Target className="h-4 w-4" />
                <span>ماموریت ما</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-balance">دسترسی آسان به دانش برای همه</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  کتابخانه با هدف ایجاد بزرگترین مجموعه کتاب‌های الکترونیکی و پادکست‌های فارسی راه‌اندازی شده است. ما
                  معتقدیم که دسترسی به دانش و اطلاعات باید برای همه آسان و مقرون‌به‌صرفه باشد.
                </p>
                <p>
                  با گردآوری بهترین آثار ادبی، علمی، و آموزشی، تلاش می‌کنیم تا فضایی امن و کاربرپسند برای علاقه‌مندان به
                  مطالعه و یادگیری فراهم کنیم.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-4">
                <Button size="lg" asChild>
                  <Link href="/books">
                    <span>مشاهده کتاب‌ها</span>
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/podcasts">
                    <span>گوش دادن به پادکست‌ها</span>
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden neomorph">
                <Image
                  src="/persian-book-cover-classic.jpg"
                  alt="کتابخانه دیجیتال"
                  width={600}
                  height={600}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Owner Section */}
      <section className="py-fluid-xl bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container-responsive">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
                <User className="h-4 w-4" />
                <span>بنیانگذار</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">درباره بنیانگذار</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                داستان تاسیس کتابخانه و چشم‌انداز آینده فرهنگ مطالعه در ایران
              </p>
            </div>

            {/* Main Profile Card */}
            <Card className="neomorph border-0 overflow-hidden mb-8">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-5 gap-0">
                  <div className="md:col-span-2 bg-gradient-to-br from-primary/20 to-accent/20 p-8 md:p-10 flex items-center justify-center">
                    <div className="text-center space-y-6">
                      <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-primary/30 to-accent/30 neomorph flex items-center justify-center ring-4 ring-background/50">
                        <User className="h-20 w-20 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold mb-2">علی محمدی</h3>
                        <p className="text-muted-foreground text-lg mb-4">بنیانگذار و مدیرعامل</p>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-center justify-center gap-2">
                            <MapPin className="h-4 w-4 text-primary" />
                            <span>تهران، ایران</span>
                          </div>
                          <div className="flex items-center justify-center gap-2">
                            <Mail className="h-4 w-4 text-primary" />
                            <span>ali@ketabkhane.ir</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-3 p-8 md:p-10 space-y-6">
                    <div className="space-y-4">
                      <h4 className="text-xl font-bold text-primary">زندگینامه</h4>
                      <p className="text-muted-foreground leading-relaxed">
                        علی محمدی، متولد ۱۳۶۵ در تهران، از همان دوران کودکی عاشق کتاب و داستان بود. پس از اتمام دوره
                        متوسطه، وارد دانشگاه تهران شد و لیسانس خود را در رشته ادبیات فارسی دریافت کرد.
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        علاقه عمیق او به فناوری و نوآوری، او را به ادامه تحصیل در مقطع کارشناسی ارشد مهندسی نرم‌افزار
                        سوق داد. این ترکیب منحصر به فرد از ادبیات و تکنولوژی، بذر ایده کتابخانه دیجیتال را در ذهن او کاشت.
                      </p>
                    </div>
                    <blockquote className="border-r-4 border-primary pr-4 py-2 italic text-muted-foreground bg-primary/5 rounded-l-lg">
                      "هدف من این است که هر ایرانی، در هر نقطه از جهان، بتواند به راحتی به میراث فرهنگی و ادبی خود
                      دسترسی داشته باشد."
                    </blockquote>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Education & Experience */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card className="neomorph border-0">
                <CardContent className="p-6 md:p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-primary/10">
                      <BookOpen className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">تحصیلات</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                        <div>
                          <h4 className="font-bold">کارشناسی ارشد مهندسی نرم‌افزار</h4>
                          <p className="text-sm text-muted-foreground">دانشگاه صنعتی شریف</p>
                          <p className="text-xs text-muted-foreground">۱۳۸۸ - ۱۳۹۰</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                        <div>
                          <h4 className="font-bold">لیسانس ادبیات فارسی</h4>
                          <p className="text-sm text-muted-foreground">دانشگاه تهران</p>
                          <p className="text-xs text-muted-foreground">۱۳۸۴ - ۱۳۸۸</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                        <div>
                          <h4 className="font-bold">دوره‌های تخصصی</h4>
                          <p className="text-sm text-muted-foreground">مدیریت استارتاپ، بازاریابی دیجیتال، UI/UX</p>
                          <p className="text-xs text-muted-foreground">۱۳۹۰ - ۱۳۹۵</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="neomorph border-0">
                <CardContent className="p-6 md:p-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-accent/10">
                      <TrendingUp className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-xl font-bold">تجربیات کاری</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                        <div>
                          <h4 className="font-bold">بنیانگذار و مدیرعامل - کتابخانه</h4>
                          <p className="text-sm text-muted-foreground">راه‌اندازی و مدیریت پلتفرم</p>
                          <p className="text-xs text-muted-foreground">۱۳۹۸ - اکنون</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                        <div>
                          <h4 className="font-bold">مدیر فنی - انتشارات دیجیتال نگاه</h4>
                          <p className="text-sm text-muted-foreground">توسعه نرم‌افزارهای نشر دیجیتال</p>
                          <p className="text-xs text-muted-foreground">۱۳۹۳ - ۱۳۹۸</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-start gap-3">
                        <div className="w-2 h-2 rounded-full bg-chart-2 mt-2 shrink-0" />
                        <div>
                          <h4 className="font-bold">توسعه‌دهنده ارشد - شرکت فناوری پارس</h4>
                          <p className="text-sm text-muted-foreground">برنامه‌نویسی و طراحی سیستم</p>
                          <p className="text-xs text-muted-foreground">۱۳۹۰ - ۱۳۹۳</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Vision & Achievements */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card className="neomorph border-0 bg-gradient-to-br from-primary/5 to-accent/5">
                <CardContent className="p-6 md:p-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-primary/10">
                      <Target className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold">چشم‌انداز</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    ایجاد بزرگترین کتابخانه دیجیتال فارسی در جهان که به میلیون‌ها ایرانی در داخل و خارج از کشور امکان
                    دسترسی آسان، سریع و رایگان به میراث فرهنگی و ادبی خود را بدهد.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    ما می‌خواهیم پلتفرمی باشیم که نه تنها کتاب‌ها را در اختیار می‌گذارد، بلکه فرهنگ مطالعه و یادگیری
                    مادام‌العمر را در جامعه ترویج می‌دهد.
                  </p>
                </CardContent>
              </Card>

              <Card className="neomorph border-0">
                <CardContent className="p-6 md:p-8 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-chart-2/10">
                      <Award className="h-6 w-6 text-chart-2" />
                    </div>
                    <h3 className="text-xl font-bold">افتخارات و دستاوردها</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Award className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="font-semibold">جایزه بهترین استارتاپ فرهنگی</p>
                        <p className="text-sm text-muted-foreground">رویداد تهران استارتاپ، ۱۴۰۰</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Award className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                      <div>
                        <p className="font-semibold">نشان نوآوری در نشر دیجیتال</p>
                        <p className="text-sm text-muted-foreground">وزارت فرهنگ و ارشاد اسلامی، ۱۴۰۱</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Award className="h-5 w-5 text-chart-2 mt-0.5 shrink-0" />
                      <div>
                        <p className="font-semibold">تقدیرنامه خدمات فرهنگی</p>
                        <p className="text-sm text-muted-foreground">خانه کتاب و ادبیات ایران، ۱۴۰۲</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Journey Timeline */}
            <Card className="neomorph border-0">
              <CardContent className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-accent/10">
                    <TrendingUp className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold">مسیر ایجاد کتابخانه</h3>
                </div>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center neomorph-sm shrink-0">
                        <span className="text-sm font-bold text-primary">۹۷</span>
                      </div>
                      <div className="w-0.5 flex-1 bg-border mt-2" />
                    </div>
                    <div className="pb-6">
                      <h4 className="font-bold mb-1">ایده اولیه</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        شکل‌گیری ایده کتابخانه دیجیتال پس از مشاهده نیاز جامعه به دسترسی آسان‌تر به کتاب‌های فارسی
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center neomorph-sm shrink-0">
                        <span className="text-sm font-bold text-accent">۹۸</span>
                      </div>
                      <div className="w-0.5 flex-1 bg-border mt-2" />
                    </div>
                    <div className="pb-6">
                      <h4 className="font-bold mb-1">راه‌اندازی نسخه آزمایشی</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        عرضه اولین نسخه پلتفرم با ۵۰۰ عنوان کتاب و دریافت بازخوردهای اولیه کاربران
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-chart-2/20 flex items-center justify-center neomorph-sm shrink-0">
                        <span className="text-sm font-bold text-chart-2">۹۹</span>
                      </div>
                      <div className="w-0.5 flex-1 bg-border mt-2" />
                    </div>
                    <div className="pb-6">
                      <h4 className="font-bold mb-1">گسترش محتوا</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        افزایش به ۲۰۰۰ کتاب و اضافه شدن بخش پادکست‌های فارسی به پلتفرم
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-chart-3/20 flex items-center justify-center neomorph-sm shrink-0">
                        <span className="text-sm font-bold text-chart-3">۰۲</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">دستیابی به ۱۰۰ هزار کاربر</h4>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        رشد چشمگیر پلتفرم با بیش از ۵۰۰۰ کتاب، ۱۲۰۰ پادکست و جامعه فعال ۱۰۰ هزار نفری
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-fluid-xl bg-muted/30">
        <div className="container-responsive">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">ارزش‌های ما</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              اصولی که ما را در مسیر خدمت‌رسانی به جامعه فرهنگی هدایت می‌کند
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="neomorph border-0 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center space-y-4">
                <div className="inline-flex p-3 rounded-xl bg-primary/10">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold">عشق به دانش</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  ترویج فرهنگ مطالعه و یادگیری مادام‌العمر در جامعه
                </p>
              </CardContent>
            </Card>

            <Card className="neomorph border-0 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center space-y-4">
                <div className="inline-flex p-3 rounded-xl bg-accent/10">
                  <Users className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold">جامعه‌محوری</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  ایجاد فضایی برای تعامل و تبادل نظر بین علاقه‌مندان
                </p>
              </CardContent>
            </Card>

            <Card className="neomorph border-0 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center space-y-4">
                <div className="inline-flex p-3 rounded-xl bg-chart-2/10">
                  <Award className="h-8 w-8 text-chart-2" />
                </div>
                <h3 className="text-xl font-bold">کیفیت محتوا</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  انتخاب و ارائه بهترین آثار با کیفیت بالا
                </p>
              </CardContent>
            </Card>

            <Card className="neomorph border-0 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center space-y-4">
                <div className="inline-flex p-3 rounded-xl bg-chart-3/10">
                  <TrendingUp className="h-8 w-8 text-chart-3" />
                </div>
                <h3 className="text-xl font-bold">نوآوری مستمر</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">بهبود مداوم خدمات و تجربه کاربری</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>



      {/* Contact Section */}
      <section className="py-fluid-xl">
        <div className="container-responsive">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">تماس با ما</h2>
              <p className="text-lg text-muted-foreground">
                سوال، پیشنهاد یا انتقادی دارید؟ خوشحال می‌شویم از شما بشنویم
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
              <Card className="neomorph border-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center space-y-3">
                  <div className="inline-flex p-3 rounded-xl bg-primary/10">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">ایمیل</h3>
                    <p className="text-sm text-muted-foreground">info@ketabkhane.ir</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="neomorph border-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center space-y-3">
                  <div className="inline-flex p-3 rounded-xl bg-accent/10">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">تلفن</h3>
                    <p className="text-sm text-muted-foreground" dir="ltr">
                      021-1234-5678
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="neomorph border-0 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center space-y-3">
                  <div className="inline-flex p-3 rounded-xl bg-chart-2/10">
                    <MapPin className="h-6 w-6 text-chart-2" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">آدرس</h3>
                    <p className="text-sm text-muted-foreground">تهران، ایران</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
