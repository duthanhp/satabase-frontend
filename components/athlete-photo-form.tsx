"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X } from "lucide-react"

interface AthletePhotoFormProps {
  currentPhoto?: string | null
  athleteDocumentId: string
  onPhotoUpdate: (photoUrl: string | null) => void
}

export function AthletePhotoForm({ currentPhoto, athleteDocumentId, onPhotoUpdate }: AthletePhotoFormProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith("image/")) {
      setError("Please select an image file")
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5MB")
      return
    }

    setSelectedFile(file)
    setError(null)

    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
  }

  const handleUpload = async () => {
    if (!selectedFile || !athleteDocumentId) return

    setUploading(true)
    setError(null)

    try {
      console.log("🔄 [PHOTO] Uploading photo for athlete:", athleteDocumentId)

      const formData = new FormData()
      formData.append("profilePhoto", selectedFile)

      const response = await fetch(`/api/athletes/${athleteDocumentId}/photo`, {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        console.warn("❗ Upload response not OK. Status:", response.status)

        let errorText = `Failed to upload photo: ${response.status}`
        try {
          const cloned = response.clone()
          const json = await cloned.json()
          errorText = json.error || errorText
        } catch {
          try {
            const text = await response.text()
            errorText = text || errorText
          } catch {
            // fallback: keep default errorText
          }
        }

        throw new Error(errorText)
      }

      const result = await response.json()
      console.log("✅ [PHOTO] Photo upload successful:", result)

      onPhotoUpdate(result.photoUrl)
      setSelectedFile(null)
      setPreviewUrl(null)

      alert("Profile photo updated successfully!")
    } catch (error) {
      console.error("💥 [PHOTO] Error uploading photo:", error)
      setError(error instanceof Error ? error.message : "Failed to upload photo")
    } finally {
      setUploading(false)
    }
  }

  const handleRemovePhoto = async () => {
    if (!athleteDocumentId) return

    setUploading(true)
    setError(null)

    try {
      console.log("🔄 [PHOTO] Removing photo for athlete:", athleteDocumentId)

      const response = await fetch(`/api/athletes/${athleteDocumentId}/photo`, {
        method: "DELETE",
      })

      if (!response.ok) {
        let errorText = `Failed to remove photo: ${response.status}`
        try {
          const cloned = response.clone()
          const json = await cloned.json()
          errorText = json.error || errorText
        } catch {
          try {
            const text = await response.text()
            errorText = text || errorText
          } catch {}
        }

        throw new Error(errorText)
      }

      console.log("✅ [PHOTO] Photo removal successful")
      onPhotoUpdate(null)

      alert("Profile photo removed successfully!")
    } catch (error) {
      console.error("💥 [PHOTO] Error removing photo:", error)
      setError(error instanceof Error ? error.message : "Failed to remove photo")
    } finally {
      setUploading(false)
    }
  }

  const clearPreview = () => {
    setSelectedFile(null)
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
      setPreviewUrl(null)
    }
    setError(null)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile Photo</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {currentPhoto && !previewUrl && (
          <div className="space-y-4">
            <Label>Current Photo</Label>
            <div className="relative inline-block">
              <img
                src={currentPhoto || "/placeholder.svg"}
                alt="Current profile photo"
                className="w-32 h-32 object-cover rounded-lg border"
              />
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0"
                onClick={handleRemovePhoto}
                disabled={uploading}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <Label htmlFor="photo-upload">{currentPhoto ? "Upload New Photo" : "Upload Profile Photo"}</Label>
          <Input id="photo-upload" type="file" accept="image/*" onChange={handleFileSelect} disabled={uploading} />
          <p className="text-sm text-gray-600">Supported formats: JPG, PNG, GIF. Maximum size: 5MB</p>
        </div>

        {previewUrl && (
          <div className="space-y-4">
            <Label>Preview</Label>
            <div className="relative inline-block">
              <img
                src={previewUrl || "/placeholder.svg"}
                alt="Photo preview"
                className="w-32 h-32 object-cover rounded-lg border"
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 bg-transparent"
                onClick={clearPreview}
                disabled={uploading}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-3">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        {selectedFile && (
          <Button onClick={handleUpload} disabled={uploading} className="w-full">
            {uploading ? "Uploading..." : "Upload Photo"}
          </Button>
        )}

        {currentPhoto && !selectedFile && (
          <Button variant="outline" onClick={handleRemovePhoto} disabled={uploading} className="w-full bg-transparent">
            {uploading ? "Removing..." : "Remove Current Photo"}
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
