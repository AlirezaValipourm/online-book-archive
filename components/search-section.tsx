import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function SearchSection() {
  return (
    <section className="py-fluid md:py-fluid-lg bg-background">
      <div className="container-responsive">
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <Search className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="جستجوی کتاب، نویسنده یا موضوع..."
              className="h-12 md:h-14 lg:h-16 pr-10 md:pr-12 text-fluid-base md:text-fluid-lg rounded-xl border-2 focus-visible:ring-2"
            />
            <Button className="absolute left-2 top-1/2 -translate-y-1/2 h-8 md:h-10 text-fluid-sm md:text-fluid-base px-4 md:px-6">
              جستجو
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
