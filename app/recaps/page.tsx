import Link from "next/link"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"

// Loading component
function RecapsLoading() {
  return (
    <div className="container py-8">
      <div className="space-y-4 mb-12">
        <div className="h-16 w-96 bg-muted rounded animate-pulse"></div>
        <div className="h-6 w-full max-w-3xl bg-muted rounded animate-pulse"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="space-y-4">
            <div className="aspect-[16/9] bg-muted rounded animate-pulse"></div>
            <div className="space-y-2">
              <div className="h-4 w-24 bg-muted rounded animate-pulse"></div>
              <div className="h-6 w-full bg-muted rounded animate-pulse"></div>
              <div className="h-4 w-full bg-muted rounded animate-pulse"></div>
              <div className="h-4 w-32 bg-muted rounded animate-pulse"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default async function RecapsPage() {
  // TODO: Recaps functionality temporarily disabled - will be implemented later
  // This page is commented out to prevent deployment errors with missing getRecaps and formatDate functions

  return (
    <div className="container py-8">
      <div className="space-y-4 mb-12">
        <PageHeader>Showcase Recaps</PageHeader>
        <p className="text-xl text-muted-foreground max-w-3xl">
          Showcase recaps are coming soon! We're working on bringing you detailed coverage of our events.
        </p>
      </div>

      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Coming Soon</h2>
        <p className="text-muted-foreground mb-6">
          We're currently developing our recap system to bring you comprehensive coverage of showcase events, including
          highlights, statistics, and standout performances.
        </p>
        <Link href="/showcase">
          <Button>View Upcoming Showcases</Button>
        </Link>
      </div>
    </div>
  )
}

/*
async function RecapsContent() {
  try {
    const response = await getRecaps()
    const recaps = response.data || []

    return (
      <div className="container py-8">
        <div className="space-y-4 mb-12">
          <PageHeader>Showcase Recaps</PageHeader>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Read about our past showcase events, featuring highlights, statistics, and standout performances.
          </p>
        </div>

        {recaps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recaps.map((recap: any) => {
              // Handle direct object structure (no attributes wrapper)
              const featureImage = getStrapiMediaUrl(recap.featureImg)
              const formattedDate = formatDate(recap.date)

              return (
                <Link key={recap.documentId} href={`/recaps/${recap.documentId}`}>
                  <Card className="h-full hover:shadow-md transition-shadow overflow-hidden">
                    <div className="relative aspect-[16/9] w-full overflow-hidden">
                      <Image
                        src={featureImage || "/placeholder.svg"}
                        alt={recap.title}
                        fill
                        className="object-cover transition-transform hover:scale-105 duration-300"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-center gap-1 mb-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <CardDescription>{formattedDate}</CardDescription>
                      </div>
                      <CardTitle>{recap.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{recap.excerpt}</p>
                    </CardContent>
                    <CardFooter>
                      <p className="text-sm text-primary font-medium">Read more →</p>
                    </CardFooter>
                  </Card>
                </Link>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold mb-4">No Recaps Available</h2>
            <p className="text-muted-foreground mb-6">
              We haven't published any showcase recaps yet. Check back soon for updates on our latest events.
            </p>
            <Link href="/showcase">
              <span className="text-primary hover:underline">View upcoming showcases</span>
            </Link>
          </div>
        )}
      </div>
    )
  } catch (error) {
    console.error("Error fetching recaps:", error)
    return (
      <div className="container py-8">
        <div className="space-y-4 mb-12">
          <PageHeader>Showcase Recaps</PageHeader>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Read about our past showcase events, featuring highlights, statistics, and standout performances.
          </p>
        </div>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">Unable to Load Recaps</h2>
          <p className="text-muted-foreground mb-6">
            We're having trouble loading the recaps right now. Please try again later.
          </p>
          <Link href="/">
            <span className="text-primary hover:underline">Return to home</span>
          </Link>
        </div>
      </div>
    )
  }
}
*/
