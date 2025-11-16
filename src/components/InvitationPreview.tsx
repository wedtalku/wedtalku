import React, { useState, useEffect } from 'react'
import { Heart, MapPin, Calendar, Clock, Music, Users, Share2, Download } from 'lucide-react'

interface InvitationPreviewProps {
  isEditMode?: boolean
}

const InvitationPreview: React.FC<InvitationPreviewProps> = ({ 
  isEditMode = false 
}) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  // Mock data - ini akan diganti dengan data dari API
  const invitationData = {
    brideName: "Sarah Putri",
    groomName: "Budi Santoso",
    weddingDate: new Date("2024-02-14"),
    weddingTime: "09:00 WIB",
    weddingLocation: "The Grand Ballroom, Hotel Indonesia Kempinski",
    receptionLocation: "Kempinski Grand Ballroom, Jakarta",
    coupleStory: "Kisah cinta kami dimulai dari pertemanan yang tumbuh menjadi kasih sayang tulus. Setelah 3 tahun bersama, kami siap memulai babak baru dalam kehidupan kami.",
    galleryImages: [
      "https://images.unsplash.com/photo-1519228421915-4a571ee53c7e?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=600&h=400&fit=crop"
    ],
    parents: {
      brideFather: "Ahmad Wijaya",
      brideMother: "Siti Nurhaliza",
      groomFather: "Bambang Sutrisno",
      groomMother: "Dewi Lestari"
    }
  }

  useEffect(() => {
    const calculateCountdown = () => {
      const now = new Date().getTime()
      const weddingTime = invitationData.weddingDate.getTime()
      const difference = weddingTime - now

      if (difference > 0) {
        setCountdown({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        })
      }
    }

    calculateCountdown()
    const interval = setInterval(calculateCountdown, 1000)
    return () => clearInterval(interval)
  }, [invitationData.weddingDate])

  const toggleMusic = () => {
    setIsPlaying(!isPlaying)
    // TODO: Implement music playback logic
  }

  const shareInvitation = () => {
    if (navigator.share) {
      navigator.share({
        title: `Undangan Pernikahan ${invitationData.brideName} & ${invitationData.groomName}`,
        text: "Kami mengundang Anda untuk hadir di pernikahan kami",
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link undangan disalin!')
    }
  }

  if (isEditMode) {
    return (
      <div className="aspect-[9/16] bg-gradient-to-br from-primary-50 to-pink-50 rounded-lg overflow-hidden shadow-xl">
        <div className="p-6 text-center h-full flex flex-col justify-center">
          <div className="mb-6">
            <Heart className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h2 className="text-2xl font-serif text-gray-800 mb-2">
              {invitationData.brideName}
            </h2>
            <p className="text-lg text-gray-600">&</p>
            <h2 className="text-2xl font-serif text-gray-800">
              {invitationData.groomName}
            </h2>
          </div>
          <div className="text-sm text-gray-600 space-y-1">
            <p>{invitationData.weddingDate.toLocaleDateString('id-ID', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</p>
            <p>{invitationData.weddingTime}</p>
            <p>{invitationData.weddingLocation}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-pink-50">
      {/* Music Control */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={toggleMusic}
          className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          <Music className={`w-5 h-5 ${isPlaying ? 'text-primary-600' : 'text-gray-600'}`} />
        </button>
      </div>

      {/* Share & Download */}
      <div className="fixed top-4 left-4 z-50 flex space-x-2">
        <button
          onClick={shareInvitation}
          className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          <Share2 className="w-5 h-5 text-gray-600" />
        </button>
        <button
          className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          <Download className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 bg-primary-600 rounded-full"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-pink-400 rounded-full"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-serif text-gray-900 mb-4">
              Assalamu'alaikum Warahmatullahi Wabarakatuh
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Maha suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan.
              Ya Allah, perkenankanlah & meridhoilah putra-putri kami:
            </p>
          </div>

          <div className="bg-white bg-opacity-80 rounded-2xl p-8 shadow-xl mb-8">
            <h2 className="text-3xl md:text-4xl font-serif text-primary-600 mb-2">
              {invitationData.brideName}
            </h2>
            <p className="text-lg text-gray-600 mb-4">
              Putri dari {invitationData.parents.brideMother} & {invitationData.parents.brideFather}
            </p>
            
            <div className="flex items-center justify-center mb-4">
              <Heart className="w-8 h-8 text-red-500 mx-4" />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-serif text-primary-600 mb-2">
              {invitationData.groomName}
            </h2>
            <p className="text-lg text-gray-600">
              Putra dari {invitationData.parents.groomMother} & {invitationData.parents.groomFather}
            </p>
          </div>
        </div>
      </section>

      {/* Countdown Timer */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Hitung Mundur Menuju Hari Bahagia</h3>
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="bg-primary-100 text-primary-600 rounded-xl p-4 mb-2">
                <span className="text-3xl font-bold">{countdown.days}</span>
              </div>
              <p className="text-sm text-gray-600">Hari</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 text-primary-600 rounded-xl p-4 mb-2">
                <span className="text-3xl font-bold">{countdown.hours}</span>
              </div>
              <p className="text-sm text-gray-600">Jam</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 text-primary-600 rounded-xl p-4 mb-2">
                <span className="text-3xl font-bold">{countdown.minutes}</span>
              </div>
              <p className="text-sm text-gray-600">Menit</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-100 text-primary-600 rounded-xl p-4 mb-2">
                <span className="text-3xl font-bold">{countdown.seconds}</span>
              </div>
              <p className="text-sm text-gray-600">Detik</p>
            </div>
          </div>
        </div>
      </section>

      {/* Event Details */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Detail Acara</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <Calendar className="w-6 h-6 text-primary-600 mr-3" />
                <h4 className="text-xl font-semibold text-gray-900">Akad Nikah</h4>
              </div>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-3 text-gray-500" />
                  <span>{invitationData.weddingDate.toLocaleDateString('id-ID', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-3 text-gray-500" />
                  <span>{invitationData.weddingTime}</span>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 mr-3 text-gray-500 mt-1" />
                  <span>{invitationData.weddingLocation}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center mb-4">
                <Heart className="w-6 h-6 text-primary-600 mr-3" />
                <h4 className="text-xl font-semibold text-gray-900">Resepsi</h4>
              </div>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-3 text-gray-500" />
                  <span>{invitationData.weddingDate.toLocaleDateString('id-ID', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-3 text-gray-500" />
                  <span>11:00 - 14:00 WIB</span>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 mr-3 text-gray-500 mt-1" />
                  <span>{invitationData.receptionLocation}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Love Story */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Cerita Cinta Kami</h3>
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            {invitationData.coupleStory}
          </p>
          
          {/* Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {invitationData.galleryImages.map((image, index) => (
              <div key={index} className="aspect-square rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={image} 
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RSVP Form */}
      <section className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="text-center mb-6">
              <Users className="w-12 h-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">RSVP</h3>
              <p className="text-gray-600">
                Konfirmasi kehadiran Anda sebelum {invitationData.weddingDate.toLocaleDateString('id-ID')}
              </p>
            </div>

            <form className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="Nama Lengkap"
                  className="input-field"
                  required
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="input-field"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Nomor WhatsApp"
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Apakah Anda akan hadir?
                </label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input type="radio" name="attendance" value="yes" className="mr-2" />
                    <span>Saya akan hadir</span>
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="attendance" value="no" className="mr-2" />
                    <span>Maaf, tidak bisa hadir</span>
                  </label>
                </div>
              </div>
              <div>
                <input
                  type="number"
                  placeholder="Jumlah tamu (jika membawa plus-one)"
                  className="input-field"
                  min="1"
                  max="2"
                />
              </div>
              <div>
                <textarea
                  placeholder="Ucapan selamat untuk mempelai"
                  rows={3}
                  className="input-field resize-none"
                />
              </div>
              <button type="submit" className="w-full btn-primary">
                Kirim RSVP
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 text-center">
        <p className="mb-2">Terima kasih atas doa dan kehadiran Anda</p>
        <p className="text-sm text-gray-400">
          {invitationData.brideName} & {invitationData.groomName}
        </p>
        <p className="text-xs text-gray-500 mt-4">
          Powered by WedTalku - Buat Undangan Digital Anda
        </p>
      </footer>
    </div>
  )
}

export default InvitationPreview