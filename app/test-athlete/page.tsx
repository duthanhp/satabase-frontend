"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, AlertCircle, Loader2, Wifi, WifiOff } from "lucide-react"
import { executeGraphQL } from "@/lib/strapi"

export default function TestAthletePage() {
  const [athletes, setAthletes] = useState<any[]>([])
  const [selectedAthlete, setSelectedAthlete] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [rawResponse, setRawResponse] = useState<any>(null)
  const [connectionStatus, setConnectionStatus] = useState<"unknown" | "connected" | "failed">("unknown")
  const [schemaInfo, setSchemaInfo] = useState<any>(null)

  // Test basic GraphQL connection
  const testConnection = async () => {
    setLoading(true)
    setError(null)
    setConnectionStatus("unknown")

    try {
      console.log("🔗 Testing basic GraphQL connection...")
      console.log("📍 GraphQL URL: https://statabase.up.railway.app/graphql")

      // Simple introspection query to test connection
      const introspectionQuery = `
        query {
          __schema {
            types {
              name
            }
          }
        }
      `

      const response = await executeGraphQL(introspectionQuery)
      console.log("✅ GraphQL connection successful!")
      console.log("📊 Schema types available:", response.__schema?.types?.slice(0, 10))
      setConnectionStatus("connected")
      setRawResponse(response)
    } catch (err) {
      console.error("❌ GraphQL connection failed:", err)
      setError(err instanceof Error ? err.message : "Unknown connection error")
      setConnectionStatus("failed")
    } finally {
      setLoading(false)
    }
  }

  // Test fetching athletes with the corrected schema
  const fetchAthletesWithCorrectSchema = async () => {
    setLoading(true)
    setError(null)

    try {
      console.log("🔍 Fetching athletes with correct schema...")

      // Query using the exact field structure we discovered
      const correctQuery = `
        query GetAthletes {
          baseballAthletes {
            documentId
            verified
            email
            firstName
            lastName
            athletePhone
            birthday
            height
            weight
            hometown
            state
            highSchool
            currentSchool
            gpa
            act
            sat
            college
            collegeDate
            collegeType
            bats
            throws
            positions
            hitting {
              exitVelocity
              time60
              shuttle
              broadJump
              hittingDate
            }
            fielding {
              infieldVelocity
              outfieldVelocity
              catcherVelocity
              popTime
              fieldingDate
            }
            pitching {
              fastballVelocity
              curveball
              slider
              changeup
              splitter
              pitchingDate
            }
            instagramUrl
            gamechangerUrl
            facebookUrl
            YoutubeUrl
            createdAt
            updatedAt
            publishedAt
          }
        }
      `

      const response = await executeGraphQL(correctQuery)
      console.log("📊 Correct Schema Athletes Response:", response)
      setRawResponse(response)

      if (response.baseballAthletes) {
        setAthletes(response.baseballAthletes)
        console.log("✅ Athletes loaded with correct schema:", response.baseballAthletes.length)
      } else {
        setError("No athletes data found in response")
      }
    } catch (err) {
      console.error("❌ Error fetching athletes with correct schema:", err)
      setError(err instanceof Error ? err.message : "Correct schema query failed")
    } finally {
      setLoading(false)
    }
  }

  // Test with minimal fields first
  const testMinimalCorrectQuery = async () => {
    setLoading(true)
    setError(null)

    try {
      console.log("🔍 Testing minimal correct query...")

      // Start with just a few basic fields
      const minimalQuery = `
        query {
          baseballAthletes {
            documentId
            firstName
            lastName
            verified
            email
          }
        }
      `

      const response = await executeGraphQL(minimalQuery)
      console.log("📊 Minimal Correct Query Response:", response)
      setRawResponse(response)

      if (response.baseballAthletes) {
        console.log("✅ Minimal correct query worked! Found athletes:", response.baseballAthletes.length)
        setAthletes(response.baseballAthletes)
      } else {
        setError("No athletes data found in response")
      }
    } catch (err) {
      console.error("❌ Error with minimal correct query:", err)
      setError(err instanceof Error ? err.message : "Minimal correct query failed")
    } finally {
      setLoading(false)
    }
  }

  // Test fetching a specific athlete by documentId
  const fetchSpecificAthlete = async (documentId: string) => {
    setLoading(true)
    setError(null)
    try {
      console.log(`🔍 Fetching athlete with documentId: ${documentId}`)

      const query = `
        query GetAthleteById($documentId: ID!) {
          baseballAthlete(documentId: $documentId) {
            documentId
            verified
            email
            firstName
            lastName
            athletePhone
            birthday
            height
            weight
            hometown
            state
            highSchool
            currentSchool
            gpa
            act
            sat
            college
            collegeDate
            collegeType
            bats
            throws
            positions
            hitting {
              exitVelocity
              time60
              shuttle
              broadJump
              hittingDate
            }
            fielding {
              infieldVelocity
              outfieldVelocity
              catcherVelocity
              popTime
              fieldingDate
            }
            pitching {
              fastballVelocity
              curveball
              slider
              changeup
              splitter
              pitchingDate
            }
            video {
              uploadDate
              title
              bunnyVideo {
                documentId
                name
                alternativeText
                url
                previewUrl
              }
            }
            instagramUrl
            gamechangerUrl
            facebookUrl
            YoutubeUrl
            createdAt
            updatedAt
            publishedAt
          }
        }
      `

      const response = await executeGraphQL(query, { documentId })
      console.log("📊 Raw Athlete Response:", response)

      if (response.baseballAthlete) {
        setSelectedAthlete(response.baseballAthlete)
        console.log("✅ Athlete loaded:", response.baseballAthlete)
      } else {
        setError("No athlete found with that documentId")
      }
    } catch (err) {
      console.error("❌ Error fetching athlete:", err)
      setError(err instanceof Error ? err.message : "Unknown error occurred")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container py-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">🧪 GraphQL Database Test - Schema Fixed!</h1>
        <p className="text-muted-foreground mb-6">
          Now testing with the correct field structure discovered from schema introspection
        </p>

        {/* Connection Status */}
        <div className="flex items-center gap-2 mb-6">
          <div className="flex items-center gap-2">
            {connectionStatus === "connected" && <Wifi className="h-5 w-5 text-green-600" />}
            {connectionStatus === "failed" && <WifiOff className="h-5 w-5 text-red-600" />}
            {connectionStatus === "unknown" && <div className="h-5 w-5 bg-gray-300 rounded-full" />}
            <span className="text-sm">
              Status:{" "}
              {connectionStatus === "connected" ? "Connected" : connectionStatus === "failed" ? "Failed" : "Unknown"}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <Button onClick={testConnection} disabled={loading} variant="outline">
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Test Connection
          </Button>
          <Button onClick={testMinimalCorrectQuery} disabled={loading} variant="default">
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Test Minimal Correct Query
          </Button>
          <Button onClick={fetchAthletesWithCorrectSchema} disabled={loading} variant="secondary">
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Fetch Athletes (Correct Schema)
          </Button>
        </div>

        {/* Debug Info */}
        <Card className="mb-6 bg-green-50 border-green-200">
          <CardHeader>
            <CardTitle className="text-sm text-green-800">✅ Schema Structure Discovered</CardTitle>
          </CardHeader>
          <CardContent className="text-xs space-y-1">
            <p>
              <strong>Key Finding:</strong> BaseballAthlete uses `documentId` instead of `id`
            </p>
            <p>
              <strong>Available Fields:</strong> verified, email, firstName, lastName, athletePhone, birthday, height,
              weight, hometown, state, highSchool, currentSchool, gpa, act, sat, college, collegeDate, collegeType,
              bats, throws, positions
            </p>
            <p>
              <strong>Component Fields:</strong> hitting, fielding, pitching, video
            </p>
            <p>
              <strong>Social Fields:</strong> instagramUrl, gamechangerUrl, facebookUrl, YoutubeUrl
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Error Display */}
      {error && (
        <Card className="mb-6 border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-700 flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Error Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-red-600 mb-2">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Raw Response Display */}
      {rawResponse && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>📋 Raw GraphQL Response</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="bg-muted p-4 rounded text-xs overflow-auto max-h-64">
              {JSON.stringify(rawResponse, null, 2)}
            </pre>
          </CardContent>
        </Card>
      )}

      {/* Athletes List */}
      {athletes.length > 0 && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Baseball Athletes Found ({athletes.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {athletes.slice(0, 6).map((athlete) => (
                <div
                  key={athlete.documentId}
                  className="border rounded-lg p-4 hover:bg-muted/50 cursor-pointer"
                  onClick={() => fetchSpecificAthlete(athlete.documentId)}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-full overflow-hidden bg-muted relative">
                      <Image
                        src="/placeholder.svg?height=40&width=40"
                        alt={`${athlete?.firstName} ${athlete?.lastName}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="font-medium">
                          {athlete?.firstName} {athlete?.lastName}
                        </span>
                        {athlete?.verified && <CheckCircle className="h-3 w-3 text-green-600" />}
                      </div>
                      <div className="text-sm text-muted-foreground">ID: {athlete.documentId}</div>
                    </div>
                  </div>
                  <div className="text-sm">
                    <p>
                      <strong>Current School:</strong> {athlete?.currentSchool || "N/A"}
                    </p>
                    <p>
                      <strong>High School:</strong> {athlete?.highSchool || "N/A"}
                    </p>
                    <p>
                      <strong>Hometown:</strong> {athlete?.hometown || "N/A"}
                    </p>
                    <p>
                      <strong>State:</strong> {athlete?.state || "N/A"}
                    </p>
                    <p>
                      <strong>Email:</strong> {athlete?.email || "N/A"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Selected Athlete Details */}
      {selectedAthlete && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              🏆 Baseball Athlete Details
              {selectedAthlete?.verified && <CheckCircle className="h-4 w-4 text-green-600" />}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Info */}
              <div>
                <h3 className="font-semibold mb-3">Basic Information</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>Name:</strong> {selectedAthlete?.firstName} {selectedAthlete?.lastName}
                  </p>
                  <p>
                    <strong>Email:</strong> {selectedAthlete?.email || "N/A"}
                  </p>
                  <p>
                    <strong>Phone:</strong> {selectedAthlete?.athletePhone || "N/A"}
                  </p>
                  <p>
                    <strong>Birthday:</strong> {selectedAthlete?.birthday || "N/A"}
                  </p>
                  <p>
                    <strong>Height:</strong> {selectedAthlete?.height || "N/A"}
                  </p>
                  <p>
                    <strong>Weight:</strong> {selectedAthlete?.weight || "N/A"}
                  </p>
                  <p>
                    <strong>Hometown:</strong> {selectedAthlete?.hometown || "N/A"}
                  </p>
                  <p>
                    <strong>State:</strong> {selectedAthlete?.state || "N/A"}
                  </p>
                  <p>
                    <strong>Bats:</strong> {selectedAthlete?.bats || "N/A"}
                  </p>
                  <p>
                    <strong>Throws:</strong> {selectedAthlete?.throws || "N/A"}
                  </p>
                  <p>
                    <strong>Positions:</strong> {JSON.stringify(selectedAthlete?.positions) || "N/A"}
                  </p>
                </div>
              </div>

              {/* Academic & School Info */}
              <div>
                <h3 className="font-semibold mb-3">Academic & School</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <strong>High School:</strong> {selectedAthlete?.highSchool || "N/A"}
                  </p>
                  <p>
                    <strong>Current School:</strong> {selectedAthlete?.currentSchool || "N/A"}
                  </p>
                  <p>
                    <strong>GPA:</strong> {selectedAthlete?.gpa || "N/A"}
                  </p>
                  <p>
                    <strong>ACT:</strong> {selectedAthlete?.act || "N/A"}
                  </p>
                  <p>
                    <strong>SAT:</strong> {selectedAthlete?.sat || "N/A"}
                  </p>
                  <p>
                    <strong>College:</strong> {selectedAthlete?.college || "N/A"}
                  </p>
                  <p>
                    <strong>College Date:</strong> {selectedAthlete?.collegeDate || "N/A"}
                  </p>
                  <p>
                    <strong>College Type:</strong> {selectedAthlete?.collegeType || "N/A"}
                  </p>
                </div>
              </div>

              {/* Performance Stats */}
              <div className="md:col-span-2">
                <h3 className="font-semibold mb-3">Performance Stats</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Hitting Stats */}
                  {selectedAthlete?.hitting && (
                    <div>
                      <h4 className="font-medium mb-2">Hitting</h4>
                      <div className="space-y-1 text-sm">
                        <p>
                          <strong>Exit Velocity:</strong> {selectedAthlete.hitting.exitVelocity || "N/A"}
                        </p>
                        <p>
                          <strong>60 Time:</strong> {selectedAthlete.hitting.time60 || "N/A"}
                        </p>
                        <p>
                          <strong>Shuttle:</strong> {selectedAthlete.hitting.shuttle || "N/A"}
                        </p>
                        <p>
                          <strong>Broad Jump:</strong> {selectedAthlete.hitting.broadJump || "N/A"}
                        </p>
                        <p>
                          <strong>Date:</strong> {selectedAthlete.hitting.hittingDate || "N/A"}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Fielding Stats */}
                  {selectedAthlete?.fielding && (
                    <div>
                      <h4 className="font-medium mb-2">Fielding</h4>
                      <div className="space-y-1 text-sm">
                        <p>
                          <strong>Infield Velocity:</strong> {selectedAthlete.fielding.infieldVelocity || "N/A"}
                        </p>
                        <p>
                          <strong>Outfield Velocity:</strong> {selectedAthlete.fielding.outfieldVelocity || "N/A"}
                        </p>
                        <p>
                          <strong>Catcher Velocity:</strong> {selectedAthlete.fielding.catcherVelocity || "N/A"}
                        </p>
                        <p>
                          <strong>Pop Time:</strong> {selectedAthlete.fielding.popTime || "N/A"}
                        </p>
                        <p>
                          <strong>Date:</strong> {selectedAthlete.fielding.fieldingDate || "N/A"}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Pitching Stats */}
                  {selectedAthlete?.pitching && (
                    <div>
                      <h4 className="font-medium mb-2">Pitching</h4>
                      <div className="space-y-1 text-sm">
                        <p>
                          <strong>Fastball:</strong> {selectedAthlete.pitching.fastballVelocity || "N/A"}
                        </p>
                        <p>
                          <strong>Curveball:</strong> {selectedAthlete.pitching.curveball || "N/A"}
                        </p>
                        <p>
                          <strong>Slider:</strong> {selectedAthlete.pitching.slider || "N/A"}
                        </p>
                        <p>
                          <strong>Changeup:</strong> {selectedAthlete.pitching.changeup || "N/A"}
                        </p>
                        <p>
                          <strong>Splitter:</strong> {selectedAthlete.pitching.splitter || "N/A"}
                        </p>
                        <p>
                          <strong>Date:</strong> {selectedAthlete.pitching.pitchingDate || "N/A"}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Social Media */}
              <div className="md:col-span-2">
                <h3 className="font-semibold mb-3">Social Media & Links</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <p>
                    <strong>Instagram:</strong> {selectedAthlete?.instagramUrl || "N/A"}
                  </p>
                  <p>
                    <strong>GameChanger:</strong> {selectedAthlete?.gamechangerUrl || "N/A"}
                  </p>
                  <p>
                    <strong>Facebook:</strong> {selectedAthlete?.facebookUrl || "N/A"}
                  </p>
                  <p>
                    <strong>YouTube:</strong> {selectedAthlete?.YoutubeUrl || "N/A"}
                  </p>
                </div>
              </div>

              {/* Videos */}
              {selectedAthlete?.video && selectedAthlete.video.length > 0 && (
                <div className="md:col-span-2">
                  <h3 className="font-semibold mb-3">Videos ({selectedAthlete.video.length})</h3>
                  <div className="space-y-2">
                    {selectedAthlete.video.map((video: any, index: number) => (
                      <div key={index} className="text-xs bg-muted p-2 rounded">
                        <p>
                          <strong>Title:</strong> {video.title || "N/A"}
                        </p>
                        <p>
                          <strong>Upload Date:</strong> {video.uploadDate || "N/A"}
                        </p>
                        <p>
                          <strong>Video URL:</strong> {video.bunnyVideo?.url || "N/A"}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Raw Athlete Data */}
            <details className="mt-6">
              <summary className="cursor-pointer font-medium">🔍 Raw Athlete Data</summary>
              <pre className="bg-muted p-4 rounded text-xs overflow-auto max-h-64 mt-2">
                {JSON.stringify(selectedAthlete, null, 2)}
              </pre>
            </details>
          </CardContent>
        </Card>
      )}

      {/* No Data State */}
      {!loading && athletes.length === 0 && !error && (
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-muted-foreground">
              No athletes found. Try the "Test Minimal Correct Query" button to test the corrected schema.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
