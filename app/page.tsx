import { Categories } from "@/components/categories"
import { Features } from "@/components/features"
import { Hero } from "@/components/hero"
import { PodcastsSection } from "@/components/podcasts-section"
import { RecommendedBooks } from "@/components/recommended-books"
import { SearchSection } from "@/components/search-section"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <main>
        <Hero />
        <SearchSection />
        <Categories />
        <Features />
        <RecommendedBooks />
        <PodcastsSection />
      </main>
    </div>
  )
}
