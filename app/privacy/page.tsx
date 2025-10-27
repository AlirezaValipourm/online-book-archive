import { Card, CardContent } from "@/components/ui/card"
import { Shield, Lock, Eye, Database, UserCheck, FileText, Mail, Bell, Cookie, Globe } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "سیاست حفظ حریم خصوصی - کتابخانه",
  description: "سیاست حفظ حریم خصوصی کتابخانه - نحوه جمع‌آوری، استفاده و حفاظت از اطلاعات شخصی کاربران",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-primary/5 to-background">
      {/* Hero Section */}
      <section className="py-fluid-xl border-b border-border/50">
        <div className="container-responsive">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-2xl bg-primary/10 neomorph">
                <Shield className="h-16 w-16 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance">
              سیاست <span className="text-primary">حفظ حریم خصوصی</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed">
              ما متعهد به حفاظت از اطلاعات شخصی و حریم خصوصی کاربران خود هستیم
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <FileText className="h-4 w-4" />
              <span>آخرین بروزرسانی: مهر ۱۴۰۳</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Overview Cards */}
      <section className="py-fluid-xl">
        <div className="container-responsive">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="neomorph border-0 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center space-y-3">
                <div className="inline-flex p-3 rounded-xl bg-primary/10">
                  <Lock className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-bold">رمزگذاری امن</h3>
                <p className="text-sm text-muted-foreground">
                  تمام اطلاعات شما با استفاده از رمزگذاری پیشرفته محافظت می‌شود
                </p>
              </CardContent>
            </Card>

            <Card className="neomorph border-0 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center space-y-3">
                <div className="inline-flex p-3 rounded-xl bg-accent/10">
                  <Eye className="h-8 w-8 text-accent" />
                </div>
                <h3 className="font-bold">شفافیت کامل</h3>
                <p className="text-sm text-muted-foreground">
                  ما به صراحت اعلام می‌کنیم چه اطلاعاتی جمع‌آوری و استفاده می‌کنیم
                </p>
              </CardContent>
            </Card>

            <Card className="neomorph border-0 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center space-y-3">
                <div className="inline-flex p-3 rounded-xl bg-chart-2/10">
                  <UserCheck className="h-8 w-8 text-chart-2" />
                </div>
                <h3 className="font-bold">کنترل کامل</h3>
                <p className="text-sm text-muted-foreground">
                  شما کنترل کامل بر اطلاعات شخصی خود دارید
                </p>
              </CardContent>
            </Card>

            <Card className="neomorph border-0 hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center space-y-3">
                <div className="inline-flex p-3 rounded-xl bg-chart-3/10">
                  <Database className="h-8 w-8 text-chart-3" />
                </div>
                <h3 className="font-bold">عدم اشتراک‌گذاری</h3>
                <p className="text-sm text-muted-foreground">
                  ما اطلاعات شما را با شخص ثالث به اشتراک نمی‌گذاریم
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="pb-fluid-xl">
        <div className="container-responsive">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Introduction */}
            <Card className="neomorph border-0">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 shrink-0">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-2xl font-bold">مقدمه</h2>
                    <div className="space-y-3 text-muted-foreground leading-relaxed">
                      <p>
                        به سیاست حفظ حریم خصوصی کتابخانه خوش آمدید. این سند نحوه جمع‌آوری، استفاده، ذخیره‌سازی و حفاظت از
                        اطلاعات شخصی شما را توضیح می‌دهد.
                      </p>
                      <p>
                        ما متعهد به احترام به حریم خصوصی شما و رعایت قوانین حفاظت از داده‌ها هستیم. با استفاده از خدمات ما،
                        شما موافقت خود را با این سیاست اعلام می‌کنید.
                      </p>
                      <p>
                        لطفاً این سند را به دقت مطالعه کنید. در صورت هرگونه سوال یا ابهام، می‌توانید با ما تماس بگیرید.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Information We Collect */}
            <Card className="neomorph border-0">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-accent/10 shrink-0">
                    <Database className="h-6 w-6 text-accent" />
                  </div>
                  <div className="space-y-4 flex-1">
                    <h2 className="text-2xl font-bold">اطلاعاتی که جمع‌آوری می‌کنیم</h2>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-semibold mb-2 text-primary">۱. اطلاعات شخصی</h3>
                        <p className="text-muted-foreground leading-relaxed mb-2">
                          هنگام ثبت‌نام یا استفاده از خدمات، ممکن است اطلاعات زیر را درخواست کنیم:
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-muted-foreground mr-4">
                          <li>نام و نام خانوادگی</li>
                          <li>آدرس ایمیل</li>
                          <li>شماره تلفن (اختیاری)</li>
                          <li>تاریخ تولد (برای تایید سن)</li>
                          <li>موقعیت جغرافیایی (شهر و کشور)</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold mb-2 text-primary">۲. اطلاعات استفاده</h3>
                        <p className="text-muted-foreground leading-relaxed mb-2">
                          به طور خودکار اطلاعاتی درباره نحوه استفاده شما از پلتفرم جمع‌آوری می‌کنیم:
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-muted-foreground mr-4">
                          <li>کتاب‌ها و پادکست‌هایی که مشاهده یا دانلود می‌کنید</li>
                          <li>علاقه‌مندی‌ها و نشانک‌های شما</li>
                          <li>تاریخچه جستجو</li>
                          <li>زمان صرف شده در پلتفرم</li>
                          <li>دستگاه و مرورگر مورد استفاده</li>
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold mb-2 text-primary">۳. اطلاعات فنی</h3>
                        <p className="text-muted-foreground leading-relaxed mb-2">
                          برای بهبود عملکرد و امنیت، اطلاعات فنی زیر را جمع‌آوری می‌کنیم:
                        </p>
                        <ul className="list-disc list-inside space-y-1 text-muted-foreground mr-4">
                          <li>آدرس IP</li>
                          <li>نوع و نسخه مرورگر</li>
                          <li>سیستم عامل</li>
                          <li>اطلاعات دستگاه (مدل، اندازه صفحه)</li>
                          <li>کوکی‌ها و فناوری‌های مشابه</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* How We Use Information */}
            <Card className="neomorph border-0">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-chart-2/10 shrink-0">
                    <UserCheck className="h-6 w-6 text-chart-2" />
                  </div>
                  <div className="space-y-4 flex-1">
                    <h2 className="text-2xl font-bold">نحوه استفاده از اطلاعات</h2>
                    <div className="space-y-3 text-muted-foreground leading-relaxed">
                      <p>اطلاعات جمع‌آوری شده را برای اهداف زیر استفاده می‌کنیم:</p>
                      
                      <div className="space-y-4 mt-4">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                            <span className="text-primary font-bold text-sm">۱</span>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">ارائه و بهبود خدمات</h4>
                            <p className="text-sm">
                              برای ارائه دسترسی به کتاب‌ها و پادکست‌ها، شخصی‌سازی تجربه کاربری و بهبود مستمر خدمات
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                            <span className="text-primary font-bold text-sm">۲</span>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">پیشنهادات هوشمند</h4>
                            <p className="text-sm">
                              برای ارائه پیشنهادات کتاب و پادکست متناسب با علاقه‌مندی‌های شما
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                            <span className="text-primary font-bold text-sm">۳</span>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">ارتباطات</h4>
                            <p className="text-sm">
                              برای ارسال اطلاعیه‌های مهم، پاسخ به سوالات و ارائه پشتیبانی فنی
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                            <span className="text-primary font-bold text-sm">۴</span>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">امنیت</h4>
                            <p className="text-sm">
                              برای شناسایی و جلوگیری از تقلب، سوءاستفاده و حملات سایبری
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                            <span className="text-primary font-bold text-sm">۵</span>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">تحلیل و آمار</h4>
                            <p className="text-sm">
                              برای تجزیه و تحلیل رفتار کاربران به صورت ناشناس و بهبود عملکرد پلتفرم
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                            <span className="text-primary font-bold text-sm">۶</span>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">رعایت قوانین</h4>
                            <p className="text-sm">
                              برای انطباق با الزامات قانونی و مقررات حفاظت از داده‌ها
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Protection */}
            <Card className="neomorph border-0">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-chart-3/10 shrink-0">
                    <Lock className="h-6 w-6 text-chart-3" />
                  </div>
                  <div className="space-y-4 flex-1">
                    <h2 className="text-2xl font-bold">حفاظت از اطلاعات</h2>
                    <div className="space-y-3 text-muted-foreground leading-relaxed">
                      <p>
                        ما از روش‌های امنیتی پیشرفته برای حفاظت از اطلاعات شخصی شما استفاده می‌کنیم:
                      </p>
                      
                      <div className="grid sm:grid-cols-2 gap-4 mt-4">
                        <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Lock className="h-4 w-4 text-primary" />
                            رمزگذاری SSL/TLS
                          </h4>
                          <p className="text-sm">
                            تمام ارتباطات بین دستگاه شما و سرورهای ما رمزگذاری شده است
                          </p>
                        </div>

                        <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Shield className="h-4 w-4 text-primary" />
                            فایروال پیشرفته
                          </h4>
                          <p className="text-sm">
                            سیستم‌های فایروال چندلایه برای جلوگیری از دسترسی غیرمجاز
                          </p>
                        </div>

                        <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Database className="h-4 w-4 text-primary" />
                            پایگاه داده امن
                          </h4>
                          <p className="text-sm">
                            ذخیره‌سازی اطلاعات در پایگاه‌های داده رمزگذاری شده با نسخه پشتیبان منظم
                          </p>
                        </div>

                        <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Eye className="h-4 w-4 text-primary" />
                            نظارت مستمر
                          </h4>
                          <p className="text-sm">
                            پایش ۲۴/۷ سیستم‌ها برای شناسایی و مقابله با تهدیدات امنیتی
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 p-4 rounded-lg bg-primary/5 border border-primary/20">
                        <p className="text-sm">
                          <strong>توجه:</strong> هیچ روش انتقال اطلاعات از طریق اینترنت یا ذخیره‌سازی الکترونیکی ۱۰۰٪
                          امن نیست. ما تلاش می‌کنیم از اطلاعات شما به بهترین شکل ممکن محافظت کنیم، اما نمی‌توانیم امنیت
                          مطلق را تضمین کنیم.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cookies */}
            <Card className="neomorph border-0">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 shrink-0">
                    <Cookie className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-4 flex-1">
                    <h2 className="text-2xl font-bold">کوکی‌ها و فناوری‌های ردیابی</h2>
                    <div className="space-y-3 text-muted-foreground leading-relaxed">
                      <p>
                        ما از کوکی‌ها و فناوری‌های مشابه برای بهبود تجربه کاربری و تجزیه و تحلیل استفاده می‌کنیم:
                      </p>
                      
                      <div className="space-y-3 mt-4">
                        <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                          <h4 className="font-semibold mb-2">کوکی‌های ضروری</h4>
                          <p className="text-sm">
                            برای عملکرد اصلی وب‌سایت ضروری هستند و نمی‌توان آنها را غیرفعال کرد (مثل احراز هویت و امنیت)
                          </p>
                        </div>

                        <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                          <h4 className="font-semibold mb-2">کوکی‌های عملکردی</h4>
                          <p className="text-sm">
                            برای ذخیره ترجیحات شما مانند زبان، قالب نمایش و تنظیمات شخصی استفاده می‌شوند
                          </p>
                        </div>

                        <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                          <h4 className="font-semibold mb-2">کوکی‌های تحلیلی</h4>
                          <p className="text-sm">
                            به ما کمک می‌کنند بفهمیم کاربران چگونه از وب‌سایت استفاده می‌کنند تا بتوانیم آن را بهبود دهیم
                          </p>
                        </div>
                      </div>

                      <p className="mt-4">
                        شما می‌توانید از طریق تنظیمات مرورگر خود کوکی‌ها را مدیریت یا حذف کنید. توجه داشته باشید که
                        غیرفعال کردن کوکی‌ها ممکن است بر عملکرد برخی از ویژگی‌های وب‌سایت تأثیر بگذارد.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* User Rights */}
            <Card className="neomorph border-0">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-accent/10 shrink-0">
                    <UserCheck className="h-6 w-6 text-accent" />
                  </div>
                  <div className="space-y-4 flex-1">
                    <h2 className="text-2xl font-bold">حقوق کاربران</h2>
                    <div className="space-y-3 text-muted-foreground leading-relaxed">
                      <p>شما در رابطه با اطلاعات شخصی خود دارای حقوق زیر هستید:</p>
                      
                      <div className="space-y-4 mt-4">
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                            <Eye className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">حق دسترسی</h4>
                            <p className="text-sm">
                              می‌توانید درخواست کنید تا اطلاعات شخصی که از شما نگهداری می‌کنیم را دریافت کنید
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                            <FileText className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">حق اصلاح</h4>
                            <p className="text-sm">
                              می‌توانید اطلاعات نادرست یا ناقص خود را تصحیح یا به‌روزرسانی کنید
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                            <Database className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">حق حذف</h4>
                            <p className="text-sm">
                              می‌توانید درخواست حذف اطلاعات شخصی خود را بدهید (حق فراموش شدن)
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                            <Lock className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">حق محدودسازی</h4>
                            <p className="text-sm">
                              می‌توانید درخواست محدودسازی پردازش اطلاعات شخصی خود را داشته باشید
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                            <Globe className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">حق قابلیت انتقال داده</h4>
                            <p className="text-sm">
                              می‌توانید درخواست کنید اطلاعات خود را در قالبی قابل استفاده دریافت کنید
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                            <Bell className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">حق اعتراض</h4>
                            <p className="text-sm">
                              می‌توانید به پردازش اطلاعات شخصی خود برای اهداف خاص اعتراض کنید
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 p-4 rounded-lg bg-accent/5 border border-accent/20">
                        <p className="text-sm">
                          برای اعمال هر یک از این حقوق، لطفاً با ما از طریق ایمیل{" "}
                          <Link href="mailto:privacy@ketabkhane.ir" className="text-primary hover:underline">
                            privacy@ketabkhane.ir
                          </Link>{" "}
                          تماس بگیرید. ما در اسرع وقت به درخواست شما رسیدگی خواهیم کرد.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Third Party Sharing */}
            <Card className="neomorph border-0">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-chart-2/10 shrink-0">
                    <Globe className="h-6 w-6 text-chart-2" />
                  </div>
                  <div className="space-y-4 flex-1">
                    <h2 className="text-2xl font-bold">اشتراک‌گذاری با اشخاص ثالث</h2>
                    <div className="space-y-3 text-muted-foreground leading-relaxed">
                      <p>
                        ما اطلاعات شخصی شما را به اشخاص ثالث نمی‌فروشیم و آن را به اشتراک نمی‌گذاریم، مگر در موارد زیر:
                      </p>
                      
                      <div className="space-y-3 mt-4">
                        <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                          <h4 className="font-semibold mb-2">ارائه‌دهندگان خدمات</h4>
                          <p className="text-sm">
                            شرکت‌هایی که به ما در ارائه خدمات کمک می‌کنند (مثل میزبانی وب، پشتیبانی فنی) با تعهد کامل به
                            حفظ حریم خصوصی
                          </p>
                        </div>

                        <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                          <h4 className="font-semibold mb-2">الزامات قانونی</h4>
                          <p className="text-sm">
                            در صورت درخواست مراجع قانونی یا برای رعایت قوانین و مقررات
                          </p>
                        </div>

                        <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                          <h4 className="font-semibold mb-2">حفاظت از حقوق</h4>
                          <p className="text-sm">
                            برای محافظت از حقوق، اموال یا امنیت کتابخانه، کاربران یا عموم مردم
                          </p>
                        </div>

                        <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                          <h4 className="font-semibold mb-2">با رضایت شما</h4>
                          <p className="text-sm">
                            در صورت اخذ رضایت صریح شما برای اهداف خاص
                          </p>
                        </div>
                      </div>

                      <p className="mt-4">
                        تمام شرکای ما ملزم به رعایت استانداردهای سختگیرانه حفاظت از داده‌ها و حفظ حریم خصوصی هستند.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data Retention */}
            <Card className="neomorph border-0">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-chart-3/10 shrink-0">
                    <Database className="h-6 w-6 text-chart-3" />
                  </div>
                  <div className="space-y-4 flex-1">
                    <h2 className="text-2xl font-bold">مدت نگهداری اطلاعات</h2>
                    <div className="space-y-3 text-muted-foreground leading-relaxed">
                      <p>
                        ما اطلاعات شخصی شما را تا زمانی که برای اهداف مشخص شده در این سیاست یا برای رعایت الزامات قانونی
                        ضروری است، نگهداری می‌کنیم.
                      </p>
                      
                      <div className="space-y-2 mt-4">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <p className="text-sm">
                            <strong>حساب‌های فعال:</strong> تا زمانی که حساب شما فعال است
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <p className="text-sm">
                            <strong>حساب‌های حذف شده:</strong> حداکثر ۳۰ روز پس از درخواست حذف
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <p className="text-sm">
                            <strong>اطلاعات نسخه پشتیبان:</strong> حداکثر ۹۰ روز
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary"></div>
                          <p className="text-sm">
                            <strong>داده‌های تحلیلی:</strong> به صورت ناشناس و تا زمان لزوم
                          </p>
                        </div>
                      </div>

                      <p className="mt-4">
                        پس از پایان مدت نگهداری، اطلاعات به صورت امن حذف یا ناشناس می‌شوند.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Children's Privacy */}
            <Card className="neomorph border-0">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 shrink-0">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-4 flex-1">
                    <h2 className="text-2xl font-bold">حریم خصوصی کودکان</h2>
                    <div className="space-y-3 text-muted-foreground leading-relaxed">
                      <p>
                        خدمات ما برای افراد بالای ۱۳ سال طراحی شده است. ما آگاهانه اطلاعات شخصی از کودکان زیر ۱۳ سال
                        جمع‌آوری نمی‌کنیم.
                      </p>
                      <p>
                        اگر والدین یا سرپرستان متوجه شوند که فرزندشان بدون رضایت آنها اطلاعات شخصی در اختیار ما قرار داده
                        است، باید فوراً با ما تماس بگیرند تا اطلاعات را حذف کنیم.
                      </p>
                      <p>
                        برای کاربران ۱۳ تا ۱۸ سال، توصیه می‌کنیم که تحت نظارت والدین یا سرپرستان از خدمات استفاده کنند.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* International Transfers */}
            <Card className="neomorph border-0">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-accent/10 shrink-0">
                    <Globe className="h-6 w-6 text-accent" />
                  </div>
                  <div className="space-y-4 flex-1">
                    <h2 className="text-2xl font-bold">انتقال بین‌المللی داده‌ها</h2>
                    <div className="space-y-3 text-muted-foreground leading-relaxed">
                      <p>
                        اطلاعات شما ممکن است به سرورها و پایگاه‌های داده در کشورهای مختلف منتقل و در آنجا پردازش شود. ما
                        اطمینان می‌دهیم که تمام انتقالات با استانداردهای حفاظت از داده‌های بین‌المللی مطابقت دارند.
                      </p>
                      <p>
                        در صورت انتقال اطلاعات به خارج از کشور، از مکانیزم‌های قانونی مناسب (مانند قراردادهای استاندارد
                        حفاظت از داده) استفاده می‌کنیم تا از حفاظت کافی اطلاعات شما اطمینان حاصل کنیم.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Updates to Policy */}
            <Card className="neomorph border-0">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-chart-2/10 shrink-0">
                    <Bell className="h-6 w-6 text-chart-2" />
                  </div>
                  <div className="space-y-4 flex-1">
                    <h2 className="text-2xl font-bold">تغییرات در سیاست حریم خصوصی</h2>
                    <div className="space-y-3 text-muted-foreground leading-relaxed">
                      <p>
                        ممکن است هر از گاهی این سیاست حفظ حریم خصوصی را به‌روزرسانی کنیم تا تغییرات در شیوه‌ها، فناوری‌ها
                        یا الزامات قانونی را منعکس کند.
                      </p>
                      <p>
                        در صورت هرگونه تغییر مهم در این سیاست، از طریق ایمیل و یا اعلان در وب‌سایت به شما اطلاع خواهیم داد.
                        توصیه می‌کنیم این صفحه را به صورت دوره‌ای مرور کنید.
                      </p>
                      <p>
                        استفاده مستمر شما از خدمات پس از اعمال تغییرات، به منزله پذیرش سیاست به‌روزرسانی شده تلقی می‌شود.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card className="neomorph border-0 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10">
              <CardContent className="p-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/20 shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div className="space-y-4 flex-1">
                    <h2 className="text-2xl font-bold">تماس با ما</h2>
                    <div className="space-y-3 leading-relaxed">
                      <p className="text-muted-foreground">
                        در صورت هرگونه سوال، نگرانی یا درخواست در رابطه با حریم خصوصی و اطلاعات شخصی خود، می‌توانید با ما
                        تماس بگیرید:
                      </p>
                      
                      <div className="space-y-3 mt-4">
                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-primary shrink-0" />
                          <div>
                            <p className="text-sm text-muted-foreground">ایمیل حریم خصوصی</p>
                            <Link href="mailto:privacy@ketabkhane.ir" className="font-semibold text-primary hover:underline">
                              privacy@ketabkhane.ir
                            </Link>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Mail className="h-5 w-5 text-primary shrink-0" />
                          <div>
                            <p className="text-sm text-muted-foreground">ایمیل پشتیبانی</p>
                            <Link href="mailto:info@ketabkhane.ir" className="font-semibold text-primary hover:underline">
                              info@ketabkhane.ir
                            </Link>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Globe className="h-5 w-5 text-primary shrink-0" />
                          <div>
                            <p className="text-sm text-muted-foreground">آدرس</p>
                            <p className="font-semibold">تهران، ایران</p>
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mt-4">
                        ما متعهدیم که در اسرع وقت (حداکثر ۴۸ ساعت کاری) به درخواست‌های شما پاسخ دهیم.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-fluid-xl bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container-responsive">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              سوال یا نگرانی دیگری دارید؟
            </h2>
            <p className="text-lg text-muted-foreground">
              تیم ما آماده است تا به سوالات شما پاسخ دهد
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" variant="premium" asChild>
                <Link href="/about">
                  <Mail className="h-5 w-5" />
                  <span>تماس با ما</span>
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/">
                  <span>بازگشت به صفحه اصلی</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

