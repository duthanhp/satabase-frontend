import type { USState } from "./us-states"

export interface Athlete {
  documentId: string
  firstName: string
  lastName: string
  contactEmail: string
  athletePhone: string
  birthday?: string
  gradYear: number
  highSchool: string
  city: string
  state: USState
  playerHeight: string
  weight: number
  positions: string[]
  bats: "Left" | "Right" | "Switch"
  throws: "Left" | "Right"
  gpa?: number
  act?: number
  sat?: number
  college?: string
  collegeDate?: string
  collegeType: "Commited" | "Signee"
  biography?: any[] // blocks
  instagramUrl?: string
  gamechangerUrl?: string
  facebookUrl?: string
  YoutubeUrl?: string
  profilePhoto?: any
  video?: any[]
  hitting?: {
    exitVelocity: number
    time60: number
    shuttle: number
    broadJump: number
    hittingDate?: string
  }[]

  fielding?: {
    infieldVelocity: number
    outfieldVelocity: number
    catcherVelocity: number
    popTime: number
    fieldingDate?: string
  }[]
  pitching?: {
    fastballVelocity: number
    curveball: number
    slider: number
    changeup: number
    splitter: number
    pitchingDate?: string
  }[]
  createdAt?: string
  updatedAt?: string
  publishedAt?: string
}
