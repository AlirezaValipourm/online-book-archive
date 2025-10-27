import { Download, Smartphone, Headphones, BookMarked } from "lucide-react"

const features = [
  {
    icon: Download,
    title: "دانلود رایگان",
    description: "تمام کتاب‌ها و کتاب‌های صوتی کاملاً رایگان هستند",
  },
  {
    icon: Smartphone,
    title: "دسترسی همه‌جا",
    description: "در موبایل، تبلت و کامپیوتر کتاب‌هایتان را بخوانید",
  },
  {
    icon: Headphones,
    title: "کتاب‌های صوتی",
    description: "گوش دادن به کتاب‌های صوتی با کیفیت بالا",
  },
  {
    icon: BookMarked,
    title: "نشانه‌گذاری",
    description: "ذخیره و نشانه‌گذاری کتاب‌های مورد علاقه",
  },
]

export function Features() {
  return (
    <section className="py-fluid-lg md:py-fluid-xl bg-background">
      <div className="container-responsive">
        <div className="text-center mb-fluid-lg space-y-3 md:space-y-4 mb-4">
          <h2 className="text-fluid-2xl md:text-fluid-3xl font-bold">چرا کتابخانه؟</h2>
          <p className="text-muted-foreground text-fluid-base md:text-fluid-lg leading-relaxed max-w-2xl mx-auto">
            بهترین تجربه خواندن و شنیدن کتاب‌های فارسی را با ما داشته باشید
          </p>
        </div>
        <div className="grid-responsive-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="neomorph bg-card p-fluid md:p-fluid-lg text-center hover:neomorph-sm transition-all rounded-2xl"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full glass mb-3 md:mb-4">
                <feature.icon className="h-6 w-6 md:h-7 md:w-7 lg:h-8 lg:w-8 text-primary" />
              </div>
              <h3 className="text-fluid-lg md:text-fluid-xl font-semibold mb-2 md:mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-fluid-sm md:text-fluid-base leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
