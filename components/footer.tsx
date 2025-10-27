import { BookOpen, Instagram, Twitter, Youtube } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-foreground/5 border-t border-border">
      <div className="container-responsive py-fluid-lg md:py-fluid-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-fluid mb-fluid border-b border-border p-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="text-fluid-xl font-bold">کتابخانه</span>
            </div>
            <p className="text-fluid-sm text-muted-foreground">دسترسی رایگان به هزاران کتاب الکترونیکی و صوتی فارسی</p>
            <div className="flex gap-3">
              <Link
                href="#"
                className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Instagram className="h-4 w-4 text-primary" />
              </Link>
              <Link
                href="#"
                className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Twitter className="h-4 w-4 text-primary" />
              </Link>
              <Link
                href="#"
                className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <Youtube className="h-4 w-4 text-primary" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-fluid-base md:text-fluid-lg">دسترسی سریع</h3>
            <ul className="space-y-2 text-fluid-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  صفحه اصلی
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  درباره ما
                </Link>
              </li>
              <li>
                <Link href="/books" className="text-muted-foreground hover:text-primary transition-colors">
                  کتاب‌ها
                </Link>
              </li>
              <li>
                <Link href="/podcasts" className="text-muted-foreground hover:text-primary transition-colors">
                  پادکست‌ها
                </Link>
              </li>
            </ul>
          </div>

          {/* User Account */}
          <div>
            <h3 className="font-semibold mb-4 text-fluid-base md:text-fluid-lg">حساب کاربری</h3>
            <ul className="space-y-2 text-fluid-sm">
              <li>
                <Link href="/login" className="text-muted-foreground hover:text-primary transition-colors">
                  ورود
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-muted-foreground hover:text-primary transition-colors">
                  ثبت‌نام
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4 text-fluid-base md:text-fluid-lg">قوانین و مقررات</h3>
            <ul className="space-y-2 text-fluid-sm">
              <li>
                <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                  حریم خصوصی
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-fluid text-center text-fluid-sm text-muted-foreground p-4">
          <p>© 1404 کتابخانه. تمامی حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  )
}
