import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export default function AboutLoading() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-primary/5 to-background">
      <section className="py-fluid-xl border-b border-border/50">
        <div className="container-responsive">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Skeleton className="h-24 w-24 rounded-2xl mx-auto" />
            <Skeleton className="h-12 w-64 mx-auto" />
            <Skeleton className="h-6 w-full max-w-2xl mx-auto" />
            <Skeleton className="h-6 w-3/4 mx-auto" />
          </div>
        </div>
      </section>

      <section className="py-fluid-xl">
        <div className="container-responsive">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <div className="space-y-6">
              <Skeleton className="h-8 w-32 rounded-full" />
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
            <Skeleton className="aspect-square rounded-3xl" />
          </div>
        </div>
      </section>

      <section className="py-fluid-xl bg-muted/30">
        <div className="container-responsive">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="neomorph border-0">
                <CardContent className="p-6 text-center space-y-4">
                  <Skeleton className="h-14 w-14 rounded-xl mx-auto" />
                  <Skeleton className="h-6 w-32 mx-auto" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4 mx-auto" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
