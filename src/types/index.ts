export interface User {
  id: string
  email: string
  full_name: string
  phone?: string
  created_at: string
}

export interface Template {
  id: string
  name: string
  description: string
  category: string
  price: number
  thumbnail_url: string
  preview_url: string
  features: string[]
  is_premium: boolean
  created_at: string
}

export interface Invitation {
  id: string
  user_id: string
  template_id: string
  bride_name: string
  groom_name: string
  wedding_date: string
  wedding_time: string
  wedding_location: string
  reception_location?: string
  couple_story: string
  gallery_images: string[]
  customizations: Record<string, any>
  status: 'draft' | 'published' | 'archived'
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  user_id: string
  invitation_id: string
  total_amount: number
  status: 'pending' | 'paid' | 'cancelled'
  payment_method: string
  created_at: string
}

export interface RSVPResponse {
  id: string
  invitation_id: string
  guest_name: string
  email?: string
  phone?: string
  will_attend: boolean
  number_of_guests: number
  dietary_requirements?: string
  message?: string
  created_at: string
}