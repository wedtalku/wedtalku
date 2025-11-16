import React, { useState } from 'react'
import { ArrowLeft, Edit, Share2, Download, Music } from 'lucide-react'
import InvitationPreview from '../components/InvitationPreview'

const Preview: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [showEditPanel, setShowEditPanel] = useState(false)

  const handleEdit = () => {
    // Navigate back to customize mode
    window.history.back()
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Undangan Pernikahan Digital",
        text: "Kami mengundang Anda untuk hadir di pernikahan kami",
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link undangan disalin!')
    }
  }

  const handleDownload = () => {
    // TODO: Implement download functionality
    alert('Fitur download akan segera tersedia')
  }

  const toggleMusic = () => {
    setIsPlaying(!isPlaying)
    // TODO: Implement music playback logic
  }

  return (
    <div className="relative">
      {/* Top Action Bar */}
      <div className="fixed top-4 left-4 right-4 z-50 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleEdit}
            className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Edit</span>
          </button>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={toggleMusic}
            className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
            title="Musik"
          >
            <Music className={`w-5 h-5 ${isPlaying ? 'text-primary-600' : 'text-gray-600'}`} />
          </button>
          <button
            onClick={handleShare}
            className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
            title="Bagikan"
          >
            <Share2 className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={handleDownload}
            className="bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
            title="Download"
          >
            <Download className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Preview Content */}
      <div className="pt-20">
        <InvitationPreview isEditMode={false} />
      </div>

      {/* Floating Edit Panel (Mobile) */}
      {showEditPanel && (
        <div className="fixed inset-0 bg-white z-50 md:hidden">
          <div className="flex items-center justify-between p-4 border-b">
            <h3 className="text-lg font-semibold">Edit Undangan</h3>
            <button
              onClick={() => setShowEditPanel(false)}
              className="p-2 text-gray-600 hover:text-gray-900"
            >
              ×
            </button>
          </div>
          <div className="p-4">
            <p className="text-gray-600 text-center py-8">
              Panel edit akan segera tersedia
            </p>
          </div>
        </div>
      )}

      {/* Desktop Edit Sidebar */}
      <div className="hidden md:block">
        <div className="fixed right-4 top-24 bg-white rounded-lg shadow-lg p-4 w-80 max-h-96 overflow-y-auto">
          <h3 className="font-semibold text-gray-900 mb-4">Pengaturan Cepat</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tema Musik
              </label>
              <select className="input-field text-sm">
                <option>Perfect - Ed Sheeran</option>
                <option>All of Me - John Legend</option>
                <option>A Thousand Years - Christina Perri</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Font Style
              </label>
              <select className="input-field text-sm">
                <option>Elegant Serif</option>
                <option>Modern Sans</option>
                <option>Classic Script</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Warna Tema
              </label>
              <div className="flex space-x-2">
                {['bg-red-500', 'bg-pink-500', 'bg-gold-500', 'bg-purple-500', 'bg-blue-500'].map((color, index) => (
                  <button
                    key={index}
                    className={`w-8 h-8 rounded-full ${color} border-2 border-gray-300 hover:border-gray-400`}
                  />
                ))}
              </div>
            </div>

            <button className="w-full btn-primary text-sm">
              Simpan Perubahan
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Mobile Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 md:hidden">
        <div className="flex space-x-2">
          <button
            onClick={() => setShowEditPanel(true)}
            className="flex-1 btn-primary flex items-center justify-center space-x-2"
          >
            <Edit className="w-4 h-4" />
            <span>Edit</span>
          </button>
          <button
            onClick={handleShare}
            className="flex-1 btn-secondary flex items-center justify-center space-x-2"
          >
            <Share2 className="w-4 h-4" />
            <span>Bagikan</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Preview