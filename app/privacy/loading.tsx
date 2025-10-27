import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent } from "@/components/ui/card"

export default function PrivacyLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-primary/5 to-background">
      {/* Hero Skeleton */}
      <section className="py-fluid-xl border-b border-border/50">
        <div className="container-responsive">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="flex justify-center mb-6">
              <Skeleton className="h-24 w-24 rounded-2xl" />
            </div>
            <Skeleton className="h-16 w-3/4 mx-auto" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-6 w-48 mx-auto" />
          </div>
        </div>
      </section>

      {/* Quick Cards Skeleton */}
      <section className="py-fluid-xl">
        <div className="container-responsive">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="neomorph border-0">
                <CardContent className="p-6 text-center space-y-3">
                  <Skeleton className="h-14 w-14 rounded-xl mx-auto" />
                  <Skeleton className="h-6 w-24 mx-auto" />
                  <Skeleton className="h-16 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Content Sections Skeleton */}
      <section className="pb-fluid-xl">
        <div className="container-responsive">
          <div className="max-w-4xl mx-auto space-y-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="neomorph border-0">
                <CardContent className="p-8 space-y-4">
                  <div className="flex items-start gap-4">
                    <Skeleton className="h-12 w-12 rounded-xl shrink-0" />
                    <div className="space-y-4 flex-1">
                      <Skeleton className="h-8 w-64" />
                      <Skeleton className="h-24 w-full" />
                      <Skeleton className="h-16 w-full" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}


