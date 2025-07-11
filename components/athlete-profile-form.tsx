"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { BlurredInfo } from "@/components/blurred-info"

const US_STATES = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
  "Massachusetts",
  "Michigan",
  "Minnesota",
  "Mississippi",
  "Missouri",
  "Montana",
  "Nebraska",
  "Nevada",
  "New Hampshire",
  "New Jersey",
  "New Mexico",
  "New York",
  "North Carolina",
  "North Dakota",
  "Ohio",
  "Oklahoma",
  "Oregon",
  "Pennsylvania",
  "Rhode Island",
  "South Carolina",
  "South Dakota",
  "Tennessee",
  "Texas",
  "Utah",
  "Vermont",
  "Virginia",
  "Washington",
  "West Virginia",
  "Wisconsin",
  "Wyoming",
]

const POSITIONS = ["Pitcher", "Catcher", "First Baseman", "Second Baseman", "Third Baseman", "Shortstop", "Outfielder"]

interface AthleteProfileFormProps {
  initialValues: any
  onSubmit: (data: any) => void
  userMembership?: {
    tierName: string
  } | null
}

// Phone number validation function
const validatePhoneNumber = (phone: string): boolean => {
  // Remove all non-digit characters
  const digitsOnly = phone.replace(/\D/g, "")
  // Check if it's 10 digits (US phone number)
  return digitsOnly.length === 10
}

// Format phone number as user types
const formatPhoneNumber = (value: string): string => {
  // Remove all non-digit characters
  const digitsOnly = value.replace(/\D/g, "")

  // Format as (XXX) XXX-XXXX
  if (digitsOnly.length <= 3) {
    return digitsOnly
  } else if (digitsOnly.length <= 6) {
    return `(${digitsOnly.slice(0, 3)}) ${digitsOnly.slice(3)}`
  } else {
    return `(${digitsOnly.slice(0, 3)}) ${digitsOnly.slice(3, 6)}-${digitsOnly.slice(6, 10)}`
  }
}

// Helper function to extract text from Strapi blocks format
const extractTextFromBlocks = (blocks: any[]): string => {
  if (!Array.isArray(blocks)) return ""

  return blocks
    .map((block) => {
      if (block.type === "paragraph" && Array.isArray(block.children)) {
        return block.children.map((child: any) => child.text || "").join("")
      }
      return ""
    })
    .join("\n")
}

export function AthleteProfileForm({ initialValues, onSubmit, userMembership }: AthleteProfileFormProps) {
  const [formData, setFormData] = useState({
    firstName: initialValues?.firstName || "",
    lastName: initialValues?.lastName || "",
    contactEmail: initialValues?.contactEmail || "",
    athletePhone: initialValues?.athletePhone || "",
    birthday: initialValues?.birthday || "",
    gradYear: initialValues?.gradYear || "", // Fixed field name
    highSchool: initialValues?.highSchool || "",
    city: initialValues?.city || "",
    state: initialValues?.state || "",
    playerHeight: initialValues?.playerHeight || "", // Changed from height to playerHeight
    weight: initialValues?.weight || "",
    positions: initialValues?.positions || [],
    bats: initialValues?.bats || "",
    throws: initialValues?.throws || "",
    gpa: initialValues?.gpa || "",
    act: initialValues?.act || "",
    sat: initialValues?.sat || "",
    college: initialValues?.college || "",
    collegeDate: initialValues?.collegeDate || "",
    collegeType: initialValues?.collegeType || "",
    biography: Array.isArray(initialValues?.biography)
      ? extractTextFromBlocks(initialValues.biography)
      : initialValues?.biography || "",
    instagramUrl: initialValues?.instagramUrl || "",
    gamechangerUrl: initialValues?.gamechangerUrl || "",
    facebookUrl: initialValues?.facebookUrl || "",
    YoutubeUrl: initialValues?.YoutubeUrl || "",
  })

  const [phoneError, setPhoneError] = useState("")

  const shouldBlurSocialMedia = () => {
    if (!userMembership) return true
    return userMembership.tierName === "Single Showcase Ticket"
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate phone number before submitting
    if (formData.athletePhone && !validatePhoneNumber(formData.athletePhone)) {
      setPhoneError("Please enter a valid 10-digit phone number")
      return
    }

    setPhoneError("")
    onSubmit(formData)
  }

  const handleChange = (field: string, value: string | number | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handlePhoneChange = (value: string) => {
    const formatted = formatPhoneNumber(value)
    setFormData((prev) => ({ ...prev, athletePhone: formatted }))

    // Clear error when user starts typing
    if (phoneError) {
      setPhoneError("")
    }
  }

  const handlePositionChange = (position: string, checked: boolean) => {
    const currentPositions = formData.positions || []
    if (checked) {
      handleChange("positions", [...currentPositions, position])
    } else {
      handleChange(
        "positions",
        currentPositions.filter((p: string) => p !== position),
      )
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile Information</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information - No header since it's redundant */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => handleChange("firstName", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => handleChange("lastName", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="birthday">Birthday</Label>
                <Input
                  id="birthday"
                  type="date"
                  value={formData.birthday}
                  onChange={(e) => handleChange("birthday", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="contactEmail">Best email for recruiters to reach you</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => handleChange("contactEmail", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="athletePhone">Best phone number for recruiters to reach you</Label>
                <Input
                  id="athletePhone"
                  value={formData.athletePhone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  placeholder="(555) 123-4567"
                  maxLength={14} // Max length for formatted phone number
                />
                {phoneError && <p className="text-red-500 text-sm mt-1">{phoneError}</p>}
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                <Input id="city" value={formData.city} onChange={(e) => handleChange("city", e.target.value)} />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="state">State</Label>
                <Select value={formData.state} onValueChange={(value) => handleChange("state", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    {US_STATES.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div></div> {/* Empty div for grid alignment */}
            </div>

            <div>
              <Label htmlFor="biography">Biography</Label>
              <Textarea
                id="biography"
                placeholder="Tell us about yourself..."
                value={formData.biography}
                onChange={(e) => handleChange("biography", e.target.value)}
              />
            </div>
          </div>

          {/* Education & Commitment Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-normal">Education & Commitment Information</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="highSchool">High School</Label>
                <Input
                  id="highSchool"
                  value={formData.highSchool}
                  onChange={(e) => handleChange("highSchool", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="gradYear">Graduation Year</Label>
                <Input
                  id="gradYear"
                  type="number"
                  value={formData.gradYear}
                  onChange={(e) => handleChange("gradYear", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="gpa">GPA</Label>
                <Input
                  id="gpa"
                  type="number"
                  step="0.01"
                  min="0"
                  max="4.0"
                  value={formData.gpa}
                  onChange={(e) => handleChange("gpa", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="act">ACT Score</Label>
                <Input
                  id="act"
                  type="number"
                  min="1"
                  max="36"
                  value={formData.act}
                  onChange={(e) => handleChange("act", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="sat">SAT Score</Label>
                <Input
                  id="sat"
                  type="number"
                  min="800"
                  max="1200"
                  value={formData.sat}
                  onChange={(e) => handleChange("sat", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="college">College Commitment</Label>
                <Input
                  id="college"
                  value={formData.college}
                  onChange={(e) => handleChange("college", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="collegeType">College Commitment Type</Label>
                <Select value={formData.collegeType} onValueChange={(value) => handleChange("collegeType", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select commitment type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Commited">Committed</SelectItem>
                    <SelectItem value="Signee">Signee</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="collegeDate">College Commitment Date</Label>
                <Input
                  id="collegeDate"
                  type="date"
                  value={formData.collegeDate}
                  onChange={(e) => handleChange("collegeDate", e.target.value)}
                />
              </div>
              <div></div> {/* Empty div for grid alignment */}
            </div>
          </div>

          {/* Basic Stats */}
          <div className="space-y-4">
            <h3 className="text-lg font-normal">Basic Stats</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="playerHeight">Height</Label>
                <Input
                  id="playerHeight"
                  placeholder="e.g., 6'2&quot;, 6.0, 6-2, or 6 2"
                  value={formData.playerHeight}
                  onChange={(e) => handleChange("playerHeight", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="weight">Weight</Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="lbs"
                  value={formData.weight}
                  onChange={(e) => handleChange("weight", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bats">Bats with</Label>
                <Select value={formData.bats} onValueChange={(value) => handleChange("bats", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select batting side" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Left">Left</SelectItem>
                    <SelectItem value="Right">Right</SelectItem>
                    <SelectItem value="Switch">Switch</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="throws">Throws with</Label>
                <Select value={formData.throws} onValueChange={(value) => handleChange("throws", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select throwing arm" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Left">Left</SelectItem>
                    <SelectItem value="Right">Right</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Positions</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                {POSITIONS.map((position) => (
                  <div key={position} className="flex items-center space-x-2">
                    <Checkbox
                      id={position}
                      checked={formData.positions?.includes(position) || false}
                      onCheckedChange={(checked) => handlePositionChange(position, checked as boolean)}
                      className="data-[state=checked]:bg-black data-[state=checked]:border-black border-2 border-gray-400"
                    />
                    <Label htmlFor={position} className="text-sm font-normal">
                      {position}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Social Media & Links */}
          {shouldBlurSocialMedia() ? (
            <BlurredInfo message="Upgrade your membership to add links to your profile" />
          ) : (
            <div className="space-y-4">
              <h3 className="text-lg font-normal">Social Media & Links</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="instagramUrl">Instagram URL</Label>
                  <Input
                    id="instagramUrl"
                    type="url"
                    placeholder="https://instagram.com/username"
                    value={formData.instagramUrl}
                    onChange={(e) => handleChange("instagramUrl", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="gamechangerUrl">GameChanger URL</Label>
                  <Input
                    id="gamechangerUrl"
                    type="url"
                    value={formData.gamechangerUrl}
                    onChange={(e) => handleChange("gamechangerUrl", e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="facebookUrl">Facebook URL</Label>
                  <Input
                    id="facebookUrl"
                    type="url"
                    placeholder="https://facebook.com/username"
                    value={formData.facebookUrl}
                    onChange={(e) => handleChange("facebookUrl", e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="YoutubeUrl">YouTube URL</Label>
                  <Input
                    id="YoutubeUrl"
                    type="url"
                    placeholder="https://youtube.com/channel/..."
                    value={formData.YoutubeUrl}
                    onChange={(e) => handleChange("YoutubeUrl", e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          <Button type="submit" className="w-full">
            Update Profile
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
