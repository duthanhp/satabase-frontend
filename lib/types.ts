// lib/types.ts

export type AuthenticatedUserRole = "recruiter" | "athlete" | "user"

export interface Purchase {
  id: string | number
  documentId?: string
  stripeSessionId: string
  buyerEmail: string
  paymentStatus: "pending" | "paid" | "linked"
  product?: string
  createdAt?: string
  buyer?: any
}

export interface Showcase {
  documentId: string
  showcaseDate?: string
  showcaseLocation?: string
  startTime?: string
  attendees?: any[]
  createdAt?: string
}

export interface RegisterUserInput {
  username: string
  email: string
  password: string
  role: AuthenticatedUserRole
  firstName: string
  lastName: string
  organization?: string
  phone?: string
  contactEmail?: string
}

export interface AuthResponse {
  jwt: string
  user: any
}
