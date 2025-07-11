"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface AthletePitchingStatsFormProps {
  initialValues: any
  onSubmit: (data: any) => void
}

export function AthletePitchingStatsForm({ initialValues, onSubmit }: AthletePitchingStatsFormProps) {
  const [formData, setFormData] = useState({
    fastballVelocity: "",
    curveball: "",
    slider: "",
    changeup: "",
    splitter: "",
    pitchingDate: "",
  })

  const existingStats = Array.isArray(initialValues) ? initialValues : []

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    // Reset form after submission
    setFormData({
      fastballVelocity: "",
      curveball: "",
      slider: "",
      changeup: "",
      splitter: "",
      pitchingDate: "",
    })
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      {/* Show existing stats */}
      {existingStats.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Previous Pitching Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {existingStats.map((stats, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    {stats.fastballVelocity && (
                      <div>
                        <strong>Fastball:</strong> {stats.fastballVelocity} mph
                      </div>
                    )}
                    {stats.curveball && (
                      <div>
                        <strong>Curveball:</strong> {stats.curveball} mph
                      </div>
                    )}
                    {stats.slider && (
                      <div>
                        <strong>Slider:</strong> {stats.slider} mph
                      </div>
                    )}
                    {stats.changeup && (
                      <div>
                        <strong>Changeup:</strong> {stats.changeup} mph
                      </div>
                    )}
                    {stats.splitter && (
                      <div>
                        <strong>Splitter:</strong> {stats.splitter} mph
                      </div>
                    )}
                    {stats.pitchingDate && (
                      <div>
                        <strong>Date:</strong> {new Date(stats.pitchingDate).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Add new stats form */}
      <Card>
        <CardHeader>
          <CardTitle>Add New Pitching Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="fastballVelocity">Fastball Velocity (mph)</Label>
              <Input
                id="fastballVelocity"
                type="number"
                step="0.1"
                value={formData.fastballVelocity}
                onChange={(e) => handleChange("fastballVelocity", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="curveball">Curveball Velocity (mph)</Label>
                <Input
                  id="curveball"
                  type="number"
                  step="0.1"
                  value={formData.curveball}
                  onChange={(e) => handleChange("curveball", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="slider">Slider Velocity (mph)</Label>
                <Input
                  id="slider"
                  type="number"
                  step="0.1"
                  value={formData.slider}
                  onChange={(e) => handleChange("slider", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="changeup">Changeup Velocity (mph)</Label>
                <Input
                  id="changeup"
                  type="number"
                  step="0.1"
                  value={formData.changeup}
                  onChange={(e) => handleChange("changeup", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="splitter">Splitter Velocity (mph)</Label>
                <Input
                  id="splitter"
                  type="number"
                  step="0.1"
                  value={formData.splitter}
                  onChange={(e) => handleChange("splitter", e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="pitchingDate">Test Date</Label>
              <Input
                id="pitchingDate"
                type="date"
                value={formData.pitchingDate}
                onChange={(e) => handleChange("pitchingDate", e.target.value)}
              />
            </div>

            <Button type="submit" className="w-full">
              Add Pitching Stats Entry
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
