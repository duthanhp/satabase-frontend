"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface AthleteHittingStatsFormProps {
  initialValues: any
  onSubmit: (data: any) => void
}

export function AthleteHittingStatsForm({ initialValues, onSubmit }: AthleteHittingStatsFormProps) {
  const [formData, setFormData] = useState({
    exitVelocity: "",
    time60: "",
    shuttle: "",
    broadJump: "",
    hittingDate: "",
  })

  const existingStats = Array.isArray(initialValues) ? initialValues : []

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    // Reset form after submission
    setFormData({
      exitVelocity: "",
      time60: "",
      shuttle: "",
      broadJump: "",
      hittingDate: "",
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
            <CardTitle>Previous Hitting Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {existingStats.map((stats, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    {stats.exitVelocity && (
                      <div>
                        <strong>Exit Velocity:</strong> {stats.exitVelocity} mph
                      </div>
                    )}
                    {stats.time60 && (
                      <div>
                        <strong>60-Yard Time:</strong> {stats.time60} sec
                      </div>
                    )}
                    {stats.shuttle && (
                      <div>
                        <strong>Shuttle:</strong> {stats.shuttle} sec
                      </div>
                    )}
                    {stats.broadJump && (
                      <div>
                        <strong>Broad Jump:</strong> {stats.broadJump} feet
                      </div>
                    )}
                    {stats.hittingDate && (
                      <div>
                        <strong>Date:</strong> {new Date(stats.hittingDate).toLocaleDateString()}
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
          <CardTitle>Add New Hitting Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="exitVelocity">Exit Velocity (mph)</Label>
                <Input
                  id="exitVelocity"
                  type="number"
                  step="0.1"
                  value={formData.exitVelocity}
                  onChange={(e) => handleChange("exitVelocity", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="time60">60-Yard Time (seconds)</Label>
                <Input
                  id="time60"
                  type="number"
                  step="0.01"
                  value={formData.time60}
                  onChange={(e) => handleChange("time60", e.target.value)}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="shuttle">Shuttle Time (seconds)</Label>
                <Input
                  id="shuttle"
                  type="number"
                  step="0.01"
                  value={formData.shuttle}
                  onChange={(e) => handleChange("shuttle", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="broadJump">Broad Jump (feet)</Label>
                <Input
                  id="broadJump"
                  type="number"
                  step="0.1"
                  value={formData.broadJump}
                  onChange={(e) => handleChange("broadJump", e.target.value)}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="hittingDate">Test Date</Label>
              <Input
                id="hittingDate"
                type="date"
                value={formData.hittingDate}
                onChange={(e) => handleChange("hittingDate", e.target.value)}
              />
            </div>

            <Button type="submit" className="w-full">
              Add Hitting Stats Entry
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
