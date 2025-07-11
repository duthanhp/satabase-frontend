"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2, Plus, ExternalLink } from "lucide-react"

// Utility function to extract YouTube video ID from URL
function getYouTubeVideoId(url: string): string | null {
  if (!url) return null

  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)

  return match && match[2].length === 11 ? match[2] : null
}

// Utility function to validate YouTube URL
function isValidYouTubeUrl(url: string): boolean {
  return getYouTubeVideoId(url) !== null
}

interface VideoEntry {
  videoUrl: string
  isExisting?: boolean
  id?: number
}

interface AthleteVideoFormProps {
  initialValues: any[]
  onSubmit: (data: any) => void
}

export function AthleteVideoForm({ initialValues = [], onSubmit }: AthleteVideoFormProps) {
  // Initialize with existing videos or one empty video
  const [videos, setVideos] = useState<VideoEntry[]>(() => {
    console.log("🎥 [CLIENT] AthleteVideoForm: Initializing with values:", initialValues)

    if (initialValues.length > 0) {
      return initialValues.map((video) => ({
        videoUrl: video.videoUrl || "",
        isExisting: true,
        id: video.id,
      }))
    }
    return [{ videoUrl: "", isExisting: false }]
  })

  const [errors, setErrors] = useState<{ [key: number]: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const addVideo = () => {
    setVideos([...videos, { videoUrl: "", isExisting: false }])
  }

  const removeVideo = (index: number) => {
    const newVideos = videos.filter((_, i) => i !== index)
    setVideos(newVideos.length > 0 ? newVideos : [{ videoUrl: "", isExisting: false }])

    // Remove error for this index
    const newErrors = { ...errors }
    delete newErrors[index]
    setErrors(newErrors)
  }

  const updateVideo = (index: number, videoUrl: string) => {
    const newVideos = [...videos]
    newVideos[index] = {
      ...newVideos[index],
      videoUrl,
      isExisting: false, // Mark as modified
    }
    setVideos(newVideos)

    // Clear error when user starts typing
    if (errors[index]) {
      const newErrors = { ...errors }
      delete newErrors[index]
      setErrors(newErrors)
    }
  }

  const validateVideos = () => {
    const newErrors: { [key: number]: string } = {}

    videos.forEach((video, index) => {
      if (video.videoUrl && !isValidYouTubeUrl(video.videoUrl)) {
        newErrors[index] = "Please enter a valid YouTube URL"
      }
    })

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateVideos()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Filter out empty URLs and prepare data structure
      const validVideos = videos
        .filter((video) => video.videoUrl.trim() !== "")
        .map((video) => ({ videoUrl: video.videoUrl.trim() }))

      console.log("🎥 [CLIENT] AthleteVideoForm: Submitting videos:", validVideos)

      // Send data in the format expected by the API route
      await onSubmit({ video: validVideos })
    } catch (error) {
      console.error("💥 [CLIENT] AthleteVideoForm: Error submitting videos:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl font-owners font-normal">Featured Videos</CardTitle>
        <p className="text-sm text-muted-foreground">
          Add YouTube video URLs here to showcase your skills. These videos will be visible to vetted recruiters on your profile.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {videos.map((video, index) => (
            <div key={index} className="space-y-4 p-4 border rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Label htmlFor={`video-${index}`} className="text-sm font-medium">
                    Featured Video - YouTube URL {videos.length > 1 && `#${index + 1}`}
                  </Label>
                  {video.isExisting && (
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">Saved</span>
                  )}
                </div>
                {videos.length > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeVideo(index)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>

              <div className="space-y-2">
                <Input
                  id={`video-${index}`}
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={video.videoUrl}
                  onChange={(e) => updateVideo(index, e.target.value)}
                  className={errors[index] ? "border-red-500" : ""}
                />
                {errors[index] && <p className="text-sm text-red-600">{errors[index]}</p>}
              </div>

              {/* Video Preview */}
              {video.videoUrl && isValidYouTubeUrl(video.videoUrl) && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ExternalLink className="h-4 w-4" />
                    <span>Preview:</span>
                  </div>
                  <div className="relative aspect-video max-w-md rounded-lg overflow-hidden border">
                    <iframe
                      src={`https://www.youtube.com/embed/${getYouTubeVideoId(video.videoUrl)}`}
                      title={`Video Preview ${index + 1}`}
                      className="w-full h-full"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              )}
            </div>
          ))}

          <div className="flex items-center gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={addVideo}
              className="flex items-center gap-2 bg-transparent"
            >
              <Plus className="h-4 w-4" />
              Add Another Video
            </Button>
          </div>

          <div className="flex justify-end">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Updating..." : "Update Videos"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
