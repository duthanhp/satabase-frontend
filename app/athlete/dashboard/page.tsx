"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { useAuth } from "@/components/auth-provider"
import { AthleteProfileForm } from "@/components/athlete-profile-form"
import { AthletePhotoForm } from "@/components/athlete-photo-form"
import { AthleteHittingStatsForm } from "@/components/athlete-hitting-stats-form"
import { AthleteFieldingStatsForm } from "@/components/athlete-fielding-stats-form"
import { AthletePitchingStatsForm } from "@/components/athlete-pitching-stats-form"
import { AthleteVideoForm } from "@/components/athlete-video-form"
import { VideoUpgradeMessage } from "@/components/video-upgrade-message"
import { VerifiedStatsMessage } from "@/components/verified-stats-message"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import type { Athlete } from "@/types/strapi/athlete"

const AthleteDashboardPage = () => {
  const { user, isLoading: authLoading, isAuthenticated, isAthlete } = useAuth()
  const [athlete, setAthlete] = useState<Athlete | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const fetchingRef = useRef<boolean>(false)

  // Check if user should have video access based on membership
  const shouldLockVideoTab = useCallback(() => {
    if (!user) return true
    const membershipTier = user.membership?.tierName
    return !membershipTier || membershipTier === "Single Showcase"
  }, [user])

  const fetchAthleteByUserId = useCallback(async (userDocumentId: string) => {
    // Prevent multiple simultaneous fetches
    if (fetchingRef.current) return
    fetchingRef.current = true

    try {
      setError(null)
      console.log("🔄 [DASHBOARD] Fetching athlete for user document ID:", userDocumentId)

      const response = await fetch(`/api/athletes/by-user/${userDocumentId}`)

      if (!response.ok) {
        if (response.status === 404) {
          setError("No athlete profile found for this account.")
        } else {
          setError("Failed to load athlete profile. Please try again.")
        }
        return
      }

      const athleteData = await response.json()
      console.log("✅ [DASHBOARD] Successfully fetched athlete data:", athleteData)
      setAthlete(athleteData)
    } catch (error) {
      console.error("💥 [DASHBOARD] Error fetching athlete data:", error)
      setError("Failed to load athlete profile. Please try again.")
    } finally {
      setLoading(false)
      fetchingRef.current = false
    }
  }, [])

  useEffect(() => {
    if (authLoading) return

    if (!isAuthenticated || !isAthlete) {
      setLoading(false)
      return
    }

    // First try to use the baseballDetails from the user object
    if (user?.baseballDetails) {
      console.log("✅ [DASHBOARD] Using baseballDetails from user object")
      setAthlete(user.baseballDetails)
      setLoading(false)
    } else if (user?.documentId || user?.id) {
      // If baseballDetails is not available, fetch it using the user's document ID
      console.log("⚠️ [DASHBOARD] baseballDetails not found, fetching athlete data...")
      const userDocumentId = user.documentId || user.id
      fetchAthleteByUserId(userDocumentId.toString())
    } else {
      console.error("💥 [DASHBOARD] No user document ID available")
      setError("No athlete profile found for this account.")
      setLoading(false)
    }
  }, [user, authLoading, isAuthenticated, isAthlete, fetchAthleteByUserId])

  const handleProfileUpdate = async (profileData: any) => {
    if (!athlete?.documentId) return

    try {
      console.log("🔄 [DASHBOARD] Updating profile for athlete:", athlete.documentId)

      const response = await fetch(`/api/athletes/${athlete.documentId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profileData),
      })

      if (!response.ok) {
        throw new Error(`Failed to update profile: ${response.status}`)
      }

      const result = await response.json()
      console.log("✅ [DASHBOARD] Profile update successful:", result)

      if (result?.data?.attributes) {
        setAthlete((prevAthlete) => ({
          ...prevAthlete,
          ...result.data.attributes,
          id: result.data.id,
          documentId: result.data.documentId,
        }))
      } else {
        setAthlete((prevAthlete) => ({ ...prevAthlete, ...profileData }))
      }

      alert("Profile updated successfully!")
    } catch (error) {
      console.error("💥 [DASHBOARD] Error updating profile:", error)
      alert(`Failed to update profile: ${error.message}`)
    }
  }

  const handlePhotoUpdate = (photoUrl: string | null) => {
    console.log("🔄 [DASHBOARD] Updating athlete photo URL:", photoUrl)
    setAthlete((prevAthlete) => ({
      ...prevAthlete,
      profilePhoto: photoUrl,
    }))
  }

  const handleHittingStatsUpdate = async (hittingStatsData: any) => {
    if (!athlete?.documentId) return

    try {
      console.log("🔄 [DASHBOARD] Updating hitting stats for athlete:", athlete.documentId)

      const response = await fetch(`/api/athletes/${athlete.documentId}/stats/hitting`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(hittingStatsData),
      })

      if (!response.ok) {
        throw new Error(`Failed to update hitting stats: ${response.status}`)
      }

      const result = await response.json()
      console.log("✅ [DASHBOARD] Hitting stats update successful:", result)

      if (result?.data?.attributes?.hitting) {
        setAthlete((prevAthlete) => ({
          ...prevAthlete,
          hitting: result.data.attributes.hitting,
        }))
      }

      alert("New hitting stats entry added successfully!")
    } catch (error) {
      console.error("💥 [DASHBOARD] Error updating hitting stats:", error)
      alert(`Failed to update hitting stats: ${error.message}`)
    }
  }

  const handleFieldingStatsUpdate = async (fieldingStatsData: any) => {
    if (!athlete?.documentId) return

    try {
      console.log("🔄 [DASHBOARD] Updating fielding stats for athlete:", athlete.documentId)

      const response = await fetch(`/api/athletes/${athlete.documentId}/stats/fielding`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(fieldingStatsData),
      })

      if (!response.ok) {
        throw new Error(`Failed to update fielding stats: ${response.status}`)
      }

      const result = await response.json()
      console.log("✅ [DASHBOARD] Fielding stats update successful:", result)

      if (result?.data?.attributes?.fielding) {
        setAthlete((prevAthlete) => ({
          ...prevAthlete,
          fielding: result.data.attributes.fielding,
        }))
      }

      alert("New fielding stats entry added successfully!")
    } catch (error) {
      console.error("💥 [DASHBOARD] Error updating fielding stats:", error)
      alert(`Failed to update fielding stats: ${error.message}`)
    }
  }

  const handlePitchingStatsUpdate = async (pitchingStatsData: any) => {
    if (!athlete?.documentId) return

    try {
      console.log("🔄 [DASHBOARD] Updating pitching stats for athlete:", athlete.documentId)

      const response = await fetch(`/api/athletes/${athlete.documentId}/stats/pitching`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(pitchingStatsData),
      })

      if (!response.ok) {
        throw new Error(`Failed to update pitching stats: ${response.status}`)
      }

      const result = await response.json()
      console.log("✅ [DASHBOARD] Pitching stats update successful:", result)

      if (result?.data?.attributes?.pitching) {
        setAthlete((prevAthlete) => ({
          ...prevAthlete,
          pitching: result.data.attributes.pitching,
        }))
      }

      alert("New pitching stats entry added successfully!")
    } catch (error) {
      console.error("💥 [DASHBOARD] Error updating pitching stats:", error)
      alert(`Failed to update pitching stats: ${error.message}`)
    }
  }

  const handleVideoUpdate = async (videoData: any) => {
    if (!athlete?.documentId) return

    try {
      console.log("🔄 [DASHBOARD] Updating videos for athlete:", athlete.documentId)

      const response = await fetch(`/api/athletes/${athlete.documentId}/videos`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(videoData),
      })

      if (!response.ok) {
        throw new Error(`Failed to update videos: ${response.status}`)
      }

      const result = await response.json()
      console.log("✅ [DASHBOARD] Video update successful:", result)

      if (result?.data?.video) {
        setAthlete((prevAthlete) => ({
          ...prevAthlete,
          video: result.data.video,
        }))
      }

      alert("Videos updated successfully!")
    } catch (error) {
      console.error("💥 [DASHBOARD] Error updating videos:", error)
      alert(`Failed to update videos: ${error.message}`)
    }
  }

  // Get welcome message and membership info
  const getWelcomeMessage = () => {
    const firstName = athlete?.firstName || user?.firstName
    return firstName ? `Welcome back, ${firstName}!` : "Welcome back!"
  }

  const getMembershipTier = () => {
    return user?.membership?.tierName || "Free"
  }

  const getMembershipBadgeVariant = (tier: string) => {
    switch (tier.toLowerCase()) {
      case "premium":
      case "unlimited":
        return "default"
      case "single showcase":
        return "secondary"
      case "free":
      default:
        return "outline"
    }
  }

  if (authLoading || loading) {
    return (
      <div className="container mx-auto py-10">
        <div className="flex items-center justify-center">
          <div className="text-lg">Loading dashboard...</div>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto py-10">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p>Please log in to access your dashboard.</p>
        </div>
      </div>
    )
  }

  if (!isAthlete) {
    return (
      <div className="container mx-auto py-10">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <p>This dashboard is only available for athlete accounts.</p>
        </div>
      </div>
    )
  }

  if (error || !athlete) {
    return (
      <div className="container mx-auto py-10">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Profile Not Found</h1>
          <p>{error || "No athlete profile found for this account. Please contact support if this issue persists."}</p>
          <div className="text-sm text-gray-600 mt-4 space-y-2">
            <p>
              <strong>User ID:</strong> {user?.id}
            </p>
            <p>
              <strong>Email:</strong> {user?.email}
            </p>
            <p>
              <strong>Document ID:</strong> {user?.documentId}
            </p>
            <p>
              <strong>Membership Tier:</strong> {user?.membership?.tierName || "None"}
            </p>
            <p>
              <strong>Has baseballDetails:</strong> {user?.baseballDetails ? "Yes" : "No"}
            </p>
          </div>
        </div>
      </div>
    )
  }

  const isVerified = athlete.verified === true
  const isVideoLocked = shouldLockVideoTab()
  const membershipTier = getMembershipTier()

  return (
    <div className="container mx-auto py-4 px-4 sm:py-10">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
        <div>
          <h1 className="text-xl sm:text-3xl font-normal">{getWelcomeMessage()}</h1>
        </div>
        <div className="mt-4 sm:mt-0">
          <div className="flex items-center gap-2">
            <span className="text-sm text-white-600">Membership:</span>
            <Badge variant={getMembershipBadgeVariant(membershipTier)} className="text-sm">
              {membershipTier}
            </Badge>
          </div>
        </div>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        {/* Mobile: Scrollable horizontal tabs */}
        <div className="sm:hidden">
          <TabsList className="flex w-full overflow-x-auto scrollbar-hide p-1 bg-muted rounded-md">
            <TabsTrigger value="profile" className="flex-shrink-0 px-3 py-2 text-base md:text-xs whitespace-nowrap">
              Profile
            </TabsTrigger>
            <TabsTrigger value="photo" className="flex-shrink-0 px-3 py-2 text-base md:text-xs whitespace-nowrap">
              Photo
            </TabsTrigger>
            <TabsTrigger value="hitting" className="flex-shrink-0 px-3 py-2 text-base md:text-xs whitespace-nowrap">
              Hitting
            </TabsTrigger>
            <TabsTrigger value="fielding" className="flex-shrink-0 px-3 py-2 text-base md:text-xs whitespace-nowrap">
              Fielding
            </TabsTrigger>
            <TabsTrigger value="pitching" className="flex-shrink-0 px-3 py-2 text-base md:text-xs whitespace-nowrap">
              Pitching
            </TabsTrigger>
            <TabsTrigger value="videos" className="flex-shrink-0 px-3 py-2 text-base md:text-xs whitespace-nowrap">
              Videos
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Desktop: Grid layout */}
        <div className="hidden sm:block">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="photo">Profile Photo</TabsTrigger>
            <TabsTrigger value="hitting">Hitting Stats</TabsTrigger>
            <TabsTrigger value="fielding">Fielding Stats</TabsTrigger>
            <TabsTrigger value="pitching">Pitching Stats</TabsTrigger>
            <TabsTrigger value="videos">Videos</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="profile" className="mt-6">
          <AthleteProfileForm
            initialValues={athlete}
            onSubmit={handleProfileUpdate}
            userMembership={user?.membership}
          />
        </TabsContent>

        <TabsContent value="photo" className="mt-6">
          <AthletePhotoForm
            currentPhoto={athlete.profilePhoto}
            athleteDocumentId={athlete.documentId}
            onPhotoUpdate={handlePhotoUpdate}
          />
        </TabsContent>

        <TabsContent value="hitting" className="mt-6">
          {isVerified ? (
            <VerifiedStatsMessage statType="Hitting" />
          ) : (
            <AthleteHittingStatsForm initialValues={athlete.hitting || {}} onSubmit={handleHittingStatsUpdate} />
          )}
        </TabsContent>

        <TabsContent value="fielding" className="mt-6">
          {isVerified ? (
            <VerifiedStatsMessage statType="Fielding" />
          ) : (
            <AthleteFieldingStatsForm initialValues={athlete.fielding || {}} onSubmit={handleFieldingStatsUpdate} />
          )}
        </TabsContent>

        <TabsContent value="pitching" className="mt-6">
          {isVerified ? (
            <VerifiedStatsMessage statType="Pitching" />
          ) : (
            <AthletePitchingStatsForm initialValues={athlete.pitching || {}} onSubmit={handlePitchingStatsUpdate} />
          )}
        </TabsContent>

        <TabsContent value="videos" className="mt-6">
          {isVideoLocked ? (
            <VideoUpgradeMessage />
          ) : (
            <AthleteVideoForm initialValues={athlete.video || []} onSubmit={handleVideoUpdate} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default AthleteDashboardPage
