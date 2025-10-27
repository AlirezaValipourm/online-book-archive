"use client"

import { Button } from "@/components/ui/button"
import { BookOpen, User, Menu, X } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container-responsive flex h-14 md:h-16 lg:h-18 items-center justify-between">
        {/* Left side - Auth buttons */}
        <div className="flex items-center gap-2 md:gap-3">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="gap-1.5 md:gap-2 text-fluid-sm md:text-fluid-base h-8 md:h-9 px-2 md:px-3"
          >
            <Link href="/login">
              <User className="h-3.5 w-3.5 md:h-4 md:w-4" />
              <span className="hidden sm:inline">ورود</span>
            </Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="gap-1.5 md:gap-2 text-fluid-sm md:text-fluid-base h-8 md:h-9 px-3 md:px-4"
          >
            <Link href="/register">
              <span>ثبت‌نام</span>
            </Link>
          </Button>
        </div>

        {/* Center - Navigation */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6">
          <Link href="/" className="text-fluid-sm lg:text-fluid-base font-medium hover:text-primary transition-colors">
            خانه
          </Link>
          <Link
            href="/books"
            className="text-fluid-sm lg:text-fluid-base font-medium hover:text-primary transition-colors"
          >
            کتاب‌ها
          </Link>
          <Link
            href="/podcasts"
            className="text-fluid-sm lg:text-fluid-base font-medium hover:text-primary transition-colors"
          >
            پادکست‌ها
          </Link>
          <Link
            href="/about"
            className="text-fluid-sm lg:text-fluid-base font-medium hover:text-primary transition-colors"
          >
            درباره ما
          </Link>
        </nav>

        {/* Right side - Logo */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-9 w-9"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          <Link href="/" className="flex items-center gap-2">
            <span className="text-fluid-lg md:text-fluid-xl font-bold text-primary">کتابخانه</span>
            <BookOpen className="h-5 w-5 md:h-6 md:w-6 text-primary" />
          </Link>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur">
          <nav className="container-responsive py-4 flex flex-col gap-3">
            <Link
              href="/"
              className="text-fluid-base font-medium hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              خانه
            </Link>
            <Link
              href="/books"
              className="text-fluid-base font-medium hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              کتاب‌ها
            </Link>
            <Link
              href="/podcasts"
              className="text-fluid-base font-medium hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              پادکست‌ها
            </Link>
            <Link
              href="#categories"
              className="text-fluid-base font-medium hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              دسته‌بندی‌ها
            </Link>
            <Link
              href="/about"
              className="text-fluid-base font-medium hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              درباره ما
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
