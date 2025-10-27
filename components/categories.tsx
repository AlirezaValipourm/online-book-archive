import { BookOpen, Headphones, Sparkles, TrendingUp, Heart, Briefcase } from "lucide-react"

const categories = [
  { name: "رمان و داستان", icon: BookOpen, color: "text-blue-500" },
  { name: "کتاب‌های صوتی", icon: Headphones, color: "text-primary" },
  { name: "پرفروش‌ها", icon: TrendingUp, color: "text-orange-500" },
  { name: "توسعه فردی", icon: Sparkles, color: "text-purple-500" },
  { name: "عاشقانه", icon: Heart, color: "text-pink-500" },
  { name: "کسب و کار", icon: Briefcase, color: "text-green-500" },
]

export function Categories() {
  return (
    <section className="py-fluid-lg md:py-fluid-xl bg-secondary/30">
      <div className="container-responsive">
        <h2 className="text-fluid-2xl md:text-fluid-3xl font-bold text-center mb-fluid md:mb-fluid-lg mb-4">دسته‌بندی‌ها</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-fluid">
          {categories.map((category) => (
            <div
              key={category.name}
              className="neomorph bg-card p-fluid flex flex-col items-center gap-2 md:gap-3 hover:neomorph-sm transition-all cursor-pointer rounded-2xl"
            >
              <category.icon className={`h-7 w-7 md:h-8 md:w-8 lg:h-9 lg:w-9 ${category.color}`} />
              <span className="text-fluid-sm md:text-fluid-base font-medium text-center leading-snug">
                {category.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
