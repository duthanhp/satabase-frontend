"use client"

import type React from "react"
import type { JSX } from "react"

import { Suspense, useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Lock, Calendar } from "lucide-react"
import { BlurredInfo } from "@/components/blurred-info"
import { getAthleteProfilePhotoUrl } from "@/lib/strapi/media"
import { useAuth } from "@/components/auth-provider"
import { normalizeHeight } from "@/lib/utils"
import { getAthleteBySlug, getAthleteByWebToolsSlug } from "@/lib/strapi/athlete-client"

// Utility function to extract YouTube video ID from URL
function getYouTubeVideoId(url: string): string | null {
  if (!url) return null

  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)

  return match && match[2].length === 11 ? match[2] : null
}

// Utility function to render biography blocks
function renderBiography(biography: any[]): React.ReactNode[] {
  if (!biography || !Array.isArray(biography)) return []

  return biography
    .map((block: any, index: number) => {
      switch (block.type) {
        case "paragraph":
          return (
            <p key={index} className="mb-4">
              {block.children?.map((child: any, childIndex: number) => {
                if (child.type === "text") {
                  let text = child.text
                  if (child.bold) text = <strong key={childIndex}>{text}</strong>
                  if (child.italic) text = <em key={childIndex}>{text}</em>
                  return text
                }
                return child.text || ""
              })}
            </p>
          )
        case "heading":
          const HeadingTag = `h${block.level || 3}` as keyof JSX.IntrinsicElements
          return (
            <HeadingTag key={index} className="font-bold mb-3 mt-6">
              {block.children?.map((child: any) => child.text).join("")}
            </HeadingTag>
          )
        case "list":
          const ListTag = block.format === "ordered" ? "ol" : "ul"
          return (
            <ListTag key={index} className="mb-4 ml-6 list-disc">
              {block.children?.map((item: any, itemIndex: number) => (
                <li key={itemIndex}>{item.children?.map((child: any) => child.text).join("")}</li>
              ))}
            </ListTag>
          )
        default:
          return null
      }
    })
    .filter(Boolean)
}

// Loading component
function AthleteProfileLoading() {
  return (
    <div className="container py-8">
      <div className="mb-6">
        <div className="h-6 w-40 bg-muted rounded animate-pulse"></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-1">
          <div className="aspect-square relative rounded-lg overflow-hidden border bg-muted animate-pulse"></div>
        </div>
        <div className="md:col-span-2 space-y-4">
          <div className="h-8 w-64 bg-muted rounded animate-pulse"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="h-4 w-full bg-muted rounded animate-pulse"></div>
              <div className="h-4 w-3/4 bg-muted rounded animate-pulse"></div>
              <div className="h-4 w-full bg-muted rounded animate-pulse"></div>
            </div>
            <div className="space-y-2">
              <div className="h-4 w-full bg-muted rounded animate-pulse"></div>
              <div className="h-4 w-3/4 bg-muted rounded animate-pulse"></div>
              <div className="h-4 w-full bg-muted rounded animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Component for displaying stats with historical data
function StatsCard({
  title,
  stats,
  isVerified,
  statLabels,
}: {
  title: string
  stats: any
  isVerified: boolean
  statLabels: { [key: string]: string }
}) {
  const [isOpen, setIsOpen] = useState(false)

  // Check if stats is an array (multiple entries) or single object
  const statsArray = Array.isArray(stats) ? stats : stats ? [stats] : []

  // For unverified athletes, show only the most recent stats
  let displayStats = statsArray
  if (!isVerified && statsArray.length > 0) {
    // Sort by date (most recent first) and take only the first one
    const sortedStats = [...statsArray].sort((a, b) => {
      const dateA = a.hittingDate || a.fieldingDate || a.pitchingDate || "1900-01-01"
      const dateB = b.hittingDate || b.fieldingDate || b.pitchingDate || "1900-01-01"
      return new Date(dateB).getTime() - new Date(dateA).getTime()
    })
    displayStats = [sortedStats[0]]
  }

  // Check if we have any stats to display
  const hasStats =
    displayStats.length > 0 &&
    displayStats.some((statEntry: any) => Object.keys(statLabels).some((key) => statEntry && statEntry[key] != null))

  if (!hasStats) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-owners flex items-center gap-2">{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground text-center py-4">No stats recorded</p>
        </CardContent>
      </Card>
    )
  }

  // Use the most recent stats (first in displayStats array) for main display
  const currentStats = displayStats[0]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-owners flex items-center gap-2">
          {title}
          {isVerified && (
            <Badge className="text-xs bg-green-600 text-white font-normal flex items-center gap-1">
              <Lock className="h-3 w-3" /> Verified
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Main stats display */}
        <dl className="space-y-2">
          {Object.entries(statLabels).map(([key, label]) => {
            const value = currentStats[key]
            const unit = key.includes("Velocity")
              ? " mph"
              : key.includes("Time") || key.includes("Pop")
                ? " sec"
                : key.includes("Jump")
                  ? " ft"
                  : ""

            return (
              <div key={key} className="flex justify-between border-b pb-2">
                <dt className="text-sm font-medium">{label}:</dt>
                <dd className="text-sm">{value != null ? `${value}${unit}` : "—"}</dd>
              </div>
            )
          })}
        </dl>

        {/* Show date if available */}
        {currentStats && (currentStats.hittingDate || currentStats.fieldingDate || currentStats.pitchingDate) && (
          <div className="mt-4 pt-3 border-t">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>
                Recorded:{" "}
                {new Date(
                  currentStats.hittingDate || currentStats.fieldingDate || currentStats.pitchingDate,
                ).toLocaleDateString()}
              </span>
            </div>
          </div>
        )}

        {/* Show historical data only for verified athletes and if we have multiple entries */}
        {isVerified && statsArray.length > 1 && (
          <div className="mt-4 pt-3 border-t">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <span>View all recorded stats ({statsArray.length} total)</span>
            </button>

            {isOpen && (
              <div className="mt-3 space-y-3">
                {statsArray.slice(1).map((statEntry: any, index: number) => (
                  <div key={index} className="bg-muted/30 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {statEntry.hittingDate || statEntry.fieldingDate || statEntry.pitchingDate
                          ? new Date(
                              statEntry.hittingDate || statEntry.fieldingDate || statEntry.pitchingDate,
                            ).toLocaleDateString()
                          : `Entry ${index + 2}`}
                      </span>
                    </div>
                    <dl className="space-y-1 text-xs">
                      {Object.entries(statLabels).map(([key, label]) => {
                        const value = statEntry[key]
                        const unit = key.includes("Velocity")
                          ? " mph"
                          : key.includes("Time") || key.includes("Pop")
                            ? " sec"
                            : key.includes("Jump")
                              ? " ft"
                              : ""

                        return (
                          <div key={key} className="flex justify-between">
                            <dt className="font-medium text-left">{label}:</dt>
                            <dd className="text-right">{value != null ? `${value}${unit}` : "—"}</dd>
                          </div>
                        )
                      })}
                    </dl>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Client component to handle auth state
function ContactInfoSection({ athlete }: { athlete: any }) {
  const { isAuthenticated, isRecruiter, user } = useAuth()
  const isApprovedRecruiter = isRecruiter && (user?.isApproved === true || user?.recruiterProfile?.approved === true)

  // Check if the current user is the profile owner
  const isProfileOwner =
    isAuthenticated && user?.documentId && athlete.baseballAthleteUser?.documentId === user.documentId

  const canViewContactInfo = isProfileOwner || (isAuthenticated && isApprovedRecruiter)

  return (
    <div>
      <h3 className="text-sm font-owners font-normal text-muted-foreground mb-2">Contact Information</h3>
      {canViewContactInfo ? (
        <dl className="space-y-2">
          <div className="flex justify-between">
            <dt className="text-sm font-medium">Email:</dt>
            <dd className="text-sm">{athlete.contactEmail || "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-sm font-medium">Phone:</dt>
            <dd className="text-sm">{athlete.phone || "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-sm font-medium">Instagram:</dt>
            <dd className="text-sm">{athlete.instagramHandle || "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-sm font-medium">Facebook:</dt>
            <dd className="text-sm">{athlete.facebookHandle || "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-sm font-medium">YouTube:</dt>
            <dd className="text-sm">{athlete.youtubeHandle || "—"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-sm font-medium">Gamechanger:</dt>
            <dd className="text-sm">{athlete.gamechangerHandle || "—"}</dd>
          </div>
        </dl>
      ) : isAuthenticated && isRecruiter ? (
        <BlurredInfo message="Your account is under review, once approved you will be able to view contact information" />
      ) : (
        <BlurredInfo message="Log in as a recruiter to view contact information" />
      )}
    </div>
  )
}

// Client component for academic information section
function AcademicInfoSection({ athlete }: { athlete: any }) {
  const { isAuthenticated, isRecruiter, user } = useAuth()
  const isApprovedRecruiter = isRecruiter && (user?.isApproved === true || user?.recruiterProfile?.approved === true)

  // Check if the current user is the profile owner
  const isProfileOwner =
    isAuthenticated && user?.documentId && athlete.baseballAthleteUser?.documentId === user.documentId

  const canViewAcademicInfo = isProfileOwner || (isAuthenticated && isApprovedRecruiter)

  return (
    <div>
      <h3 className="text-sm font-owners font-normal text-muted-foreground mb-2">Academic & Commitment</h3>
      <dl className="space-y-2">
        <div className="flex justify-between">
          <dt className="text-sm font-medium">Graduation Year:</dt>
          <dd className="text-sm flex items-center gap-1">
            {canViewAcademicInfo ? (
              athlete.gradYear || "—"
            ) : (
              <>
                <Lock className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">•••</span>
              </>
            )}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-sm font-medium">GPA:</dt>
          <dd className="text-sm flex items-center gap-1">
            {canViewAcademicInfo ? (
              athlete.gpa || "—"
            ) : (
              <>
                <Lock className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">•••</span>
              </>
            )}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-sm font-medium">SAT/ACT:</dt>
          <dd className="text-sm flex items-center gap-1">
            {canViewAcademicInfo ? (
              athlete.sat && athlete.act ? (
                `${athlete.sat} / ${athlete.act}`
              ) : (
                athlete.sat || athlete.act || "—"
              )
            ) : (
              <>
                <Lock className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">•••</span>
              </>
            )}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-sm font-medium">College Commitment:</dt>
          <dd className="text-sm flex items-center gap-1">
            {canViewAcademicInfo ? (
              athlete.collegeCommitment || "—"
            ) : (
              <>
                <Lock className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">•••</span>
              </>
            )}
          </dd>
        </div>
        {canViewAcademicInfo && athlete.collegeCommitment && athlete.collegeCommitment !== "—" && (
          <>
            <div className="flex justify-between">
              <dt className="text-sm font-medium">Commitment Date:</dt>
              <dd className="text-sm">{athlete.commitmentDate || "—"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm font-medium">Commitment Type:</dt>
              <dd className="text-sm">{athlete.commitmentType || "—"}</dd>
            </div>
          </>
        )}
        {!canViewAcademicInfo && (
          <>
            <div className="flex justify-between">
              <dt className="text-sm font-medium">Commitment Date:</dt>
              <dd className="text-sm flex items-center gap-1">
                <Lock className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">•••</span>
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm font-medium">Commitment Type:</dt>
              <dd className="text-sm flex items-center gap-1">
                <Lock className="h-3 w-3 text-muted-foreground" />
                <span className="text-muted-foreground">•••</span>
              </dd>
            </div>
          </>
        )}
      </dl>
    </div>
  )
}

// Client component for videos section
function VideosSection({ athlete }: { athlete: any }) {
  const { isAuthenticated, isRecruiter, user } = useAuth()
  const isApprovedRecruiter = isRecruiter && (user?.isApproved === true || user?.recruiterProfile?.approved === true)

  // Check if the current user is the profile owner
  const isProfileOwner =
    isAuthenticated && user?.documentId && athlete.baseballAthleteUser?.documentId === user.documentId

  const canViewVideos = isProfileOwner || (isAuthenticated && isApprovedRecruiter)

  // Hide video section if the athlete has Single Showcase membership or no membership
  const membershipTier = athlete.baseballAthleteUser?.membership?.tierName
  const shouldHideVideos = !membershipTier || membershipTier === "Single Showcase"

  if (shouldHideVideos) {
    return null
  }

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-owners font-normal mb-6">Featured Videos</h2>
      {canViewVideos ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {athlete.videos && athlete.videos.length > 0 ? (
            athlete.videos.map((video: any, index: number) => {
              const videoId = getYouTubeVideoId(video.videoUrl)

              if (!videoId) {
                return (
                  <div key={index} className="rounded-lg overflow-hidden border bg-muted/20 p-4">
                    <p className="text-sm text-muted-foreground text-center">Invalid YouTube URL</p>
                  </div>
                )
              }

              return (
                <div key={index} className="rounded-lg overflow-hidden border">
                  <div className="relative aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${videoId}`}
                      title={`Featured Video ${index + 1}`}
                      className="w-full h-full"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              )
            })
          ) : (
            <div className="col-span-full text-center p-8 border rounded-lg bg-muted/20">
              <p>No videos available for this athlete.</p>
            </div>
          )}
        </div>
      ) : isAuthenticated && isRecruiter ? (
        <BlurredInfo message="Your account is under review, once approved you will be able to view videos" />
      ) : (
        <BlurredInfo message="Log in as a recruiter to view athlete videos" />
      )}
    </section>
  )
}

export default function AthletePage({ params }: { params: { slug: string } }) {
  return (
    <Suspense fallback={<AthleteProfileLoading />}>
      <AthleteProfile slug={params.slug} />
    </Suspense>
  )
}

function AthleteProfile({ slug }: { slug: string }) {
  const [athlete, setAthlete] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchAthlete() {
      try {
        setLoading(true)
        setError(null)

        // Try to get athlete by slug using REST API
        let athleteData = await getAthleteBySlug(slug)

        // If not found, try WebTools slug format
        if (!athleteData) {
          athleteData = await getAthleteByWebToolsSlug(slug)
        }

        if (!athleteData) {
          setError("Athlete not found")
          setLoading(false)
          return
        }

        // Transform the REST API response to match the UI expectations
        const transformedAthlete = {
          id: athleteData.documentId || athleteData.id,
          firstName: athleteData.firstName,
          lastName: athleteData.lastName,
          isVerified: athleteData.verified,
          positions: athleteData.positions || [],
          school: athleteData.highSchool || "—",
          location: (() => {
            const city = athleteData.city
            const state = athleteData.state
            if (city && state) return `${city}, ${state}`
            if (city) return city
            if (state) return state
            return "—"
          })(),
          state: athleteData.state || "",
          contactEmail: athleteData.contactEmail || "",
          phone: athleteData.athletePhone || "",
          birthdate: athleteData.birthday || "",
          playerHeight: athleteData.playerHeight || "",
          weight: athleteData.weight || "",
          batsThrows: (() => {
            const bats = athleteData.bats
            const throws = athleteData.throws
            if (bats && throws) return `${bats}/${throws}`
            if (bats || throws) return bats || throws
            return "—"
          })(),
          gpa: athleteData.gpa || "",
          sat: athleteData.sat || "",
          act: athleteData.act || "",
          gradYear: athleteData.gradYear || "",
          highSchool: athleteData.highSchool || "",
          collegeCommitment: athleteData.college || "",
          commitmentDate: athleteData.collegeDate || "",
          commitmentType: athleteData.collegeType || "",
          instagramHandle: athleteData.instagramUrl || "",
          gamechangerHandle: athleteData.gamechangerUrl || "",
          facebookHandle: athleteData.facebookUrl || "",
          youtubeHandle: athleteData.YoutubeUrl || "",
          biography: athleteData.biography || [],
          hittingStats: athleteData.hitting || [],
          fieldingStats: athleteData.fielding || [],
          pitchingStats: athleteData.pitching || [],
          profileImage: getAthleteProfilePhotoUrl(athleteData.profilePhoto),
          videos: athleteData.video || [],
          baseballAthleteUser: athleteData.baseballAthleteUser || null,
        }

        setAthlete(transformedAthlete)
        setLoading(false)
      } catch (err) {
        console.error("Error fetching athlete:", err)
        setError("Failed to load athlete profile")
        setLoading(false)
      }
    }

    fetchAthlete()
  }, [slug])

  if (loading) {
    return <AthleteProfileLoading />
  }

  if (error || !athlete) {
    return (
      <div className="container py-8">
        <div className="mb-6">
          <Link href="/baseball" className="text-sm text-muted-foreground hover:text-primary">
            ← Back to Baseball Players
          </Link>
        </div>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Athlete Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The athlete you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/baseball">
            <span className="text-primary hover:underline">Return to athlete search</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="mb-6">
        <Link href="/baseball" className="text-sm text-muted-foreground hover:text-primary">
          ← Back to Baseball Players
        </Link>
      </div>

      {/* Profile Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="md:col-span-1">
          <div className="aspect-square relative rounded-lg overflow-hidden border bg-muted">
            <Image
              src={athlete.profileImage || "https://statabase.b-cdn.net/baseball-demophoto.svg"}
              alt={`${athlete.firstName} ${athlete.lastName}`}
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-anton font-normal uppercase">
              {athlete.firstName} {athlete.lastName}
            </h1>
            {athlete.isVerified && (
              <Badge className="bg-green-600 text-white font-normal flex items-center gap-1">
                <CheckCircle className="h-3 w-3" /> Verified
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-owners font-normal text-muted-foreground mb-2">Basic Information</h3>
              <dl className="space-y-2">
                <div className="flex justify-between">
                  <dt className="text-sm font-medium">Current School:</dt>
                  <dd className="text-sm capitalize">{athlete.school}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm font-medium">Location:</dt>
                  <dd className="text-sm capitalize">{athlete.location}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm font-medium">Position(s):</dt>
                  <dd className="text-sm">{athlete.positions.length > 0 ? athlete.positions.join(", ") : "—"}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm font-medium">Bats/Throws:</dt>
                  <dd className="text-sm">{athlete.batsThrows}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm font-medium">Height/Weight:</dt>
                  <dd className="text-sm">
                    {athlete.playerHeight && athlete.weight
                      ? `${normalizeHeight(athlete.playerHeight)} / ${athlete.weight} lbs`
                      : athlete.playerHeight
                        ? normalizeHeight(athlete.playerHeight)
                        : athlete.weight
                          ? `${athlete.weight} lbs`
                          : "—"}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <AcademicInfoSection athlete={athlete} />
            </div>
          </div>

          {/* Contact Information - Requires approved recruiter access or profile owner */}
          <ContactInfoSection athlete={athlete} />
        </div>
      </div>

      {/* Performance Stats Section */}
      <section className="mt-8">
        <h2 className="text-2xl font-owners font-normal mb-6">Performance Stats</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard
            title="Hitting & Running Stats"
            stats={athlete.hittingStats}
            isVerified={athlete.isVerified}
            statLabels={{
              exitVelocity: "Exit Velocity",
              time60: "60 Time",
              shuttle: "5-10-5 Shuttle",
              broadJump: "Broad Jump",
            }}
          />

          <StatsCard
            title="Fielding Stats"
            stats={athlete.fieldingStats}
            isVerified={athlete.isVerified}
            statLabels={{
              infieldVelocity: "Infield Velocity",
              outfieldVelocity: "Outfield Velocity",
              catcherVelocity: "Catcher Velocity",
              popTime: "Pop Time",
            }}
          />

          <StatsCard
            title="Pitching Stats"
            stats={athlete.pitchingStats}
            isVerified={athlete.isVerified}
            statLabels={{
              fastballVelocity: "Fastball Velocity",
              curveball: "Curveball Range",
              slider: "Slider Range",
              changeup: "Changeup Range",
              splitter: "Splitter Range",
            }}
          />
        </div>
      </section>

      {/* Biography Section */}
      {athlete.biography && Array.isArray(athlete.biography) && athlete.biography.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-owners font-normal mb-6">About {athlete.firstName}</h2>
          <div className="prose prose-sm max-w-none text-foreground">{renderBiography(athlete.biography)}</div>
        </section>
      )}

      {/* Videos Section - Requires approved recruiter access or profile owner */}
      <VideosSection athlete={athlete} />
    </div>
  )
}
