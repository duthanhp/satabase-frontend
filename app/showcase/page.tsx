"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ClaimShowcaseButton } from "@/components/ClaimShowcaseButton"
import { useAuth } from "@/components/auth-provider"
import { getShowcases, formatShowcaseDate, formatTime, isShowcasePast } from "@/lib/strapi/showcase-client"
import { PageHeader } from "@/components/page-header"

interface Showcase {
  documentId: string
  showcaseLocation: string
  showcaseDate: string
  startTime: string
}

export default function ShowcasePage() {
  const { user, isAuthenticated } = useAuth()
  const [showcases, setShowcases] = useState<Showcase[]>([])
  const [loading, setLoading] = useState(true)

  // Separate showcases into upcoming and past
  const upcomingShowcases = showcases.filter((showcase) => !isShowcasePast(showcase.showcaseDate))
  const pastShowcases = showcases.filter((showcase) => isShowcasePast(showcase.showcaseDate))

  useEffect(() => {
    const fetchShowcases = async () => {
      try {
        const data = await getShowcases()
        console.log("Received showcase data:", data)
        setShowcases(data.data || [])
      } catch (error) {
        console.error("Error fetching showcases:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchShowcases()
  }, [])

  const handleClaimSuccess = (showcaseId: string) => {
    // For now, just log success - we can add UI feedback later
    console.log(`Successfully claimed showcase: ${showcaseId}`)
  }

  const renderShowcaseCard = (showcase: Showcase, isPast = false) => {
    return (
      <Card key={showcase.documentId} className={`hover:shadow-lg transition-shadow ${isPast ? "opacity-75" : ""}`}>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>Showcase Details</CardTitle>
              <CardDescription>
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Event Details */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Date:</span>
              <span className="text-muted-foreground">{formatShowcaseDate(showcase.showcaseDate)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Time:</span>
              <span className="text-muted-foreground">{formatTime(showcase.startTime)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Location:</span>
              <span className="text-muted-foreground">{showcase.showcaseLocation}</span>
            </div>
          </div>

          {/* Registration Button - Only show for upcoming showcases */}
          {!isPast && (
            <div className="pt-2">
              <Button asChild className="w-full">
                  <a href="/pricing">Buy your Ticket</a>
                </Button>
              
              {/*
              {!isAuthenticated ? (
                <Button asChild className="w-full">
                  <a href="/signup">Sign Up to Attend</a>
                </Button>
              ) 
               : (
                <ClaimShowcaseButton
                  showcaseId={showcase.documentId}
                  token={user?.jwt || ""}
                  onSuccess={() => handleClaimSuccess(showcase.documentId)}
                />
              )} */}
            </div>
          )} 
        </CardContent>
      </Card>
    )
  }

  if (loading) {
    return (
      <div className="container mx-auto py-10">
        <div className="flex items-center justify-center">
          <div className="text-lg">Loading showcases...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-10">
      <div className="mb-8">
        <PageHeader>BASEBALL SHOWCASES</PageHeader>
        <p className="text-lg text-muted-foreground mt-6">
          Discover upcoming baseball showcases. Register to secure your spot and showcase your skills.
        </p>
      </div>

      {/* Upcoming Showcases */}
      {upcomingShowcases.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Upcoming Showcases</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingShowcases.map((showcase) => renderShowcaseCard(showcase, false))}
          </div>
        </div>
      )}

      {/* Previous Showcases */}
      {pastShowcases.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-muted-foreground">Previous Showcases</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastShowcases.map((showcase) => renderShowcaseCard(showcase, true))}
          </div>
        </div>
      )}

      {/* No showcases message */}
      {showcases.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground">No showcases available at this time.</p>
          <p className="text-sm text-muted-foreground mt-2">Check back later for upcoming events.</p>
        </div>
      )}

      {/* No upcoming showcases message */}
      {showcases.length > 0 && upcomingShowcases.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground">No upcoming showcases at this time.</p>
          <p className="text-sm text-muted-foreground mt-2">Check back later for new events.</p>
        </div>
      )}
    </div>
  )
}
