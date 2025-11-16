import { supabase } from './supabase'
import type { Template, Invitation, RSVPResponse, Order } from '../types'

// Template API
export const templateAPI = {
  async getAllTemplates() {
    const { data, error } = await supabase
      .from('templates')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data as Template[]
  },

  async getTemplateById(id: string) {
    const { data, error } = await supabase
      .from('templates')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data as Template
  },

  async getTemplatesByCategory(category: string) {
    const { data, error } = await supabase
      .from('templates')
      .select('*')
      .eq('category', category)
      .eq('is_active', true)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data as Template[]
  }
}

// Invitation API
export const invitationAPI = {
  async createInvitation(invitation: Partial<Invitation>) {
    const { data, error } = await supabase
      .from('invitations')
      .insert(invitation)
      .select()
      .single()
    
    if (error) throw error
    return data as Invitation
  },

  async getUserInvitations(userId: string) {
    const { data, error } = await supabase
      .from('invitations')
      .select(`
        *,
        templates(name, thumbnail_url, category)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data as (Invitation & { templates: Template })[]
  },

  async getInvitationBySlug(slug: string) {
    const { data, error } = await supabase
      .from('invitations')
      .select(`
        *,
        templates(name, features, is_premium),
        gallery_images(*),
        music_tracks(*)
      `)
      .eq('slug', slug)
      .eq('status', 'published')
      .single()
    
    if (error) throw error
    return data as Invitation
  },

  async updateInvitation(id: string, updates: Partial<Invitation>) {
    const { data, error } = await supabase
      .from('invitations')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data as Invitation
  },

  async deleteInvitation(id: string) {
    const { error } = await supabase
      .from('invitations')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  }
}

// Gallery API
export const galleryAPI = {
  async uploadImage(file: File, invitationId: string) {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const filePath = `${invitationId}/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('gallery-images')
      .upload(filePath, file)

    if (uploadError) throw uploadError

    const { data } = supabase.storage
      .from('gallery-images')
      .getPublicUrl(filePath)

    const { data: imageData, error } = await supabase
      .from('gallery_images')
      .insert({
        invitation_id: invitationId,
        image_url: data.publicUrl
      })
      .select()
      .single()

    if (error) throw error
    return imageData
  },

  async getGalleryImages(invitationId: string) {
    const { data, error } = await supabase
      .from('gallery_images')
      .select('*')
      .eq('invitation_id', invitationId)
      .order('order_index', { ascending: true })
    
    if (error) throw error
    return data
  },

  async deleteImage(imageId: string) {
    const { error } = await supabase
      .from('gallery_images')
      .delete()
      .eq('id', imageId)
    
    if (error) throw error
  }
}

// Music API
export const musicAPI = {
  async uploadMusic(file: File, invitationId: string, title?: string) {
    const fileExt = file.name.split('.').pop()
    const fileName = `${Math.random()}.${fileExt}`
    const filePath = `${invitationId}/${fileName}`

    const { error: uploadError } = await supabase.storage
      .from('music-tracks')
      .upload(filePath, file)

    if (uploadError) throw uploadError

    const { data } = supabase.storage
      .from('music-tracks')
      .getPublicUrl(filePath)

    const { data: musicData, error } = await supabase
      .from('music_tracks')
      .insert({
        invitation_id: invitationId,
        title: title || file.name.replace(/\.[^/.]+$/, ""),
        file_url: data.publicUrl,
        is_custom: true
      })
      .select()
      .single()

    if (error) throw error
    return musicData
  },

  async getMusicTracks(invitationId: string) {
    const { data, error } = await supabase
      .from('music_tracks')
      .select('*')
      .eq('invitation_id', invitationId)
    
    if (error) throw error
    return data
  }
}

// RSVP API
export const rsvpAPI = {
  async submitRSVP(rsvp: Partial<RSVPResponse>) {
    const { data, error } = await supabase
      .from('rsvp_responses')
      .insert(rsvp)
      .select()
      .single()
    
    if (error) throw error
    return data as RSVPResponse
  },

  async getRSVPResponses(invitationId: string) {
    const { data, error } = await supabase
      .from('rsvp_responses')
      .select('*')
      .eq('invitation_id', invitationId)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data as RSVPResponse[]
  }
}

// Analytics API
export const analyticsAPI = {
  async trackView(invitationId: string, userAgent?: string, referrer?: string) {
    const { data, error } = await supabase
      .from('invitation_views')
      .insert({
        invitation_id: invitationId,
        user_agent: userAgent,
        referrer: referrer
      })
    
    if (error) throw error
    return data
  },

  async getInvitationStats(invitationId: string) {
    const { data: views, error: viewsError } = await supabase
      .from('invitation_views')
      .select('id')
      .eq('invitation_id', invitationId)

    const { data: rsvps, error: rsvpError } = await supabase
      .from('rsvp_responses')
      .select('will_attend')
      .eq('invitation_id', invitationId)

    if (viewsError) throw viewsError
    if (rsvpError) throw rsvpError

    const confirmedRsvps = rsvps?.filter(r => r.will_attend).length || 0
    const declinedRsvps = rsvps?.filter(r => !r.will_attend).length || 0

    return {
      totalViews: views?.length || 0,
      totalRSVPs: rsvps?.length || 0,
      confirmedGuests: confirmedRsvps,
      declinedGuests: declinedRsvps
    }
  }
}

// Order API
export const orderAPI = {
  async createOrder(order: Partial<Order>) {
    const { data, error } = await supabase
      .from('orders')
      .insert(order)
      .select()
      .single()
    
    if (error) throw error
    return data as Order
  },

  async getUserOrders(userId: string) {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        invitations(bride_name, groom_name, wedding_date),
        templates(name, price)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data
  },

  async updateOrderStatus(orderId: string, status: string) {
    const { data, error } = await supabase
      .from('orders')
      .update({ 
        status, 
        paid_at: status === 'paid' ? new Date().toISOString() : null 
      })
      .eq('id', orderId)
      .select()
      .single()
    
    if (error) throw error
    return data as Order
  }
}

// Real-time subscriptions
export const subscribeToInvitation = (invitationId: string, callback: (payload: any) => void) => {
  return supabase
    .channel(`invitation_${invitationId}`)
    .on('postgres_changes', 
      { 
        event: '*', 
        schema: 'public', 
        table: 'rsvp_responses',
        filter: `invitation_id=eq.${invitationId}`
      }, 
      callback
    )
    .subscribe()
}