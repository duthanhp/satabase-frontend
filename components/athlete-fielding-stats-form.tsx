"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface AthleteFieldingStatsFormProps {
  initialValues: any
  onSubmit: (data: any) => void
}

export function AthleteFieldingStatsForm({ initialValues, onSubmit }: AthleteFieldingStatsFormProps) {
  const [formData, setFormData] = useState({
    infieldVelocity: "",
    outfieldVelocity: "",
    catcherVelocity: "",
    popTime: "",
    fieldingDate: "",
  })

  const existingStats = Array.isArray(initialValues) ? initialValues : []

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    // Reset form after submission
    setFormData({
      infieldVelocity: "",
      outfieldVelocity: "",
      catcherVelocity: "",
      popTime: "",
      fieldingDate: "",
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
            <CardTitle>Previous Fielding Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {existingStats.map((stats, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    {stats.infieldVelocity && (
                      <div>
                        <strong>Infield Velocity:</strong> {stats.infieldVelocity} mph
                      </div>
                    )}
                    {stats.outfieldVelocity && (
                      <div>
                        <strong>Outfield Velocity:</strong> {stats.outfieldVelocity} mph
                      </div>
                    )}
                    {stats.catcherVelocity && (
                      <div>
                        <strong>Catcher Velocity:</strong> {stats.catcherVelocity} mph
                      </div>
                    )}
                    {stats.popTime && (
                      <div>
                        <strong>Pop Time:</strong> {stats.popTime} sec
                      </div>
                    )}
                    {stats.fieldingDate && (
                      <div>
                        <strong>Date:</strong> {new Date(stats.fieldingDate).toLocaleDateString()}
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
          <CardTitle>Add New Fielding Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="infieldVelocity">Infield Velocity (mph)</Label>
                <Input
                  id="infieldVelocity"
                  type="number"
                  step="0.1"
                  value={formData.infieldVelocity}
                  onChange={(e) => handleChange("infieldVelocity", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="outfieldVelocity">Outfield Velocity (mph)</Label>
                <Input
                  id="outfieldVelocity"
                  type="number"
                  step="0.1"
                  value={formData.outfieldVelocity}
                  onChange={(e) => handleChange("outfieldVelocity", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="catcherVelocity">Catcher Velocity (mph)</Label>
                <Input
                  id="catcherVelocity"
                  type="number"
                  step="0.1"
                  value={formData.catcherVelocity}
                  onChange={(e) => handleChange("catcherVelocity", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="popTime">Pop Time (seconds)</Label>
                <Input
                  id="popTime"
                  type="number"
                  step="0.01"
                  value={formData.popTime}
                  onChange={(e) => handleChange("popTime", e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="fieldingDate">Test Date</Label>
              <Input
                id="fieldingDate"
                type="date"
                value={formData.fieldingDate}
                onChange={(e) => handleChange("fieldingDate", e.target.value)}
              />
            </div>

            <Button type="submit" className="w-full">
              Add Fielding Stats Entry
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
