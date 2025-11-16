import React, { useState } from 'react'
import { ArrowLeft, Eye, Save, Upload, Image, Music, Palette, Users, Heart } from 'lucide-react'

const Customize: React.FC = () => {
  const [activeTab, setActiveTab] = useState('details')
  const [formData, setFormData] = useState({
    brideName: '',
    groomName: '',
    weddingDate: '',
    weddingTime: '',
    weddingLocation: '',
    receptionLocation: '',
    coupleStory: '',
    fatherBride: '',
    motherBride: '',
    fatherGroom: '',
    motherGroom: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const tabs = [
    { id: 'details', name: 'Detail Pernikahan', icon: <Image className="w-4 h-4" /> },
    { id: 'parents', name: 'Orang Tua', icon: <Users className="w-4 h-4" /> },
    { id: 'story', name: 'Cerita Cinta', icon: <Heart className="w-4 h-4" /> },
    { id: 'gallery', name: 'Galeri Foto', icon: <Upload className="w-4 h-4" /> },
    { id: 'music', name: 'Musik', icon: <Music className="w-4 h-4" /> },
    { id: 'theme', name: 'Tema & Warna', icon: <Palette className="w-4 h-4" /> }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-primary-600 transition-colors">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Kustomisasi Undangan</h1>
              <p className="text-gray-600">Template: Elegant Floral Gold</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 btn-secondary">
              <Eye className="w-5 h-5" />
              <span>Preview</span>
            </button>
            <button className="flex items-center space-x-2 btn-primary">
              <Save className="w-5 h-5" />
              <span>Simpan</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm">
              {/* Tabs */}
              <div className="border-b border-gray-200">
                <nav className="flex space-x-1 p-1">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary-100 text-primary-700'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      {tab.icon}
                      <span className="hidden sm:inline">{tab.name}</span>
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === 'details' && (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nama Mempelai Wanina
                        </label>
                        <input
                          type="text"
                          name="brideName"
                          value={formData.brideName}
                          onChange={handleInputChange}
                          className="input-field"
                          placeholder="Masukkan nama mempelai wanita"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nama Mempelai Pria
                        </label>
                        <input
                          type="text"
                          name="groomName"
                          value={formData.groomName}
                          onChange={handleInputChange}
                          className="input-field"
                          placeholder="Masukkan nama mempelai pria"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Tanggal Pernikahan
                        </label>
                        <input
                          type="date"
                          name="weddingDate"
                          value={formData.weddingDate}
                          onChange={handleInputChange}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Waktu Pernikahan
                        </label>
                        <input
                          type="time"
                          name="weddingTime"
                          value={formData.weddingTime}
                          onChange={handleInputChange}
                          className="input-field"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Lokasi Akad Pernikahan
                      </label>
                      <input
                        type="text"
                        name="weddingLocation"
                        value={formData.weddingLocation}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Masukkan lokasi akad pernikahan"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Lokasi Resepsi (Opsional)
                      </label>
                      <input
                        type="text"
                        name="receptionLocation"
                        value={formData.receptionLocation}
                        onChange={handleInputChange}
                        className="input-field"
                        placeholder="Masukkan lokasi resepsi"
                      />
                    </div>
                  </div>
                )}

                {activeTab === 'parents' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Orang Tua Mempelai</h3>
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-md font-medium text-gray-700 mb-3">Orang Tua Mempelai Wanina</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Nama Ayah
                            </label>
                            <input
                              type="text"
                              name="fatherBride"
                              value={formData.fatherBride}
                              onChange={handleInputChange}
                              className="input-field"
                              placeholder="Masukkan nama ayah"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Nama Ibu
                            </label>
                            <input
                              type="text"
                              name="motherBride"
                              value={formData.motherBride}
                              onChange={handleInputChange}
                              className="input-field"
                              placeholder="Masukkan nama ibu"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-md font-medium text-gray-700 mb-3">Orang Tua Mempelai Pria</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Nama Ayah
                            </label>
                            <input
                              type="text"
                              name="fatherGroom"
                              value={formData.fatherGroom}
                              onChange={handleInputChange}
                              className="input-field"
                              placeholder="Masukkan nama ayah"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Nama Ibu
                            </label>
                            <input
                              type="text"
                              name="motherGroom"
                              value={formData.motherGroom}
                              onChange={handleInputChange}
                              className="input-field"
                              placeholder="Masukkan nama ibu"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'story' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Cerita Cinta</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bagikan cerita cinta kalian
                      </label>
                      <textarea
                        name="coupleStory"
                        value={formData.coupleStory}
                        onChange={handleInputChange}
                        rows={8}
                        className="input-field resize-none"
                        placeholder="Ceritakan bagaimana kalian bertemu, jatuh cinta, dan memutuskan untuk menikah..."
                      />
                      <p className="text-sm text-gray-500 mt-2">
                        {formData.coupleStory.length} karakter
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'gallery' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Galeri Foto</h3>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">
                        Klik untuk upload atau drag and drop
                      </p>
                      <p className="text-sm text-gray-500">
                        PNG, JPG, GIF hingga 10MB
                      </p>
                      <button className="mt-4 btn-secondary">
                        Pilih Foto
                      </button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[1, 2, 3, 4].map((item) => (
                        <div key={item} className="aspect-square bg-gray-100 rounded-lg"></div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'music' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Musik Latar</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Pilih lagu pernikahan
                        </label>
                        <select className="input-field">
                          <option>Pilih lagu...</option>
                          <option>Perfect - Ed Sheeran</option>
                          <option>All of Me - John Legend</option>
                          <option>A Thousand Years - Christina Perri</option>
                          <option>Thinking Out Loud - Ed Sheeran</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Atau upload lagu sendiri
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                          <Music className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600 mb-2">
                            MP3, WAV hingga 5MB
                          </p>
                          <button className="btn-secondary text-sm">
                            Upload Musik
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'theme' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Tema & Warna</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Skema Warna Utama
                      </label>
                      <div className="flex space-x-4">
                        {['bg-red-500', 'bg-gold-500', 'bg-pink-500', 'bg-purple-500', 'bg-blue-500'].map((color, index) => (
                          <button
                            key={index}
                            className={`w-12 h-12 rounded-lg ${color} border-2 border-gray-300 hover:border-gray-400 transition-colors`}
                          />
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Gaya Font
                      </label>
                      <select className="input-field">
                        <option>Elegant Serif</option>
                        <option>Modern Sans</option>
                        <option>Classic Script</option>
                        <option>Minimal Clean</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Preview Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview Undangan</h3>
              <div className="aspect-[9/16] bg-gradient-to-br from-primary-50 to-pink-50 rounded-lg overflow-hidden">
                <div className="p-6 text-center">
                  <div className="mb-6">
                    <h4 className="text-2xl font-serif text-gray-800 mb-2">
                      {formData.brideName || 'Nama Mempelai Wanina'} & 
                    </h4>
                    <h4 className="text-2xl font-serif text-gray-800">
                      {formData.groomName || 'Nama Mempelai Pria'}
                    </h4>
                  </div>
                  <div className="text-sm text-gray-600 space-y-2">
                    <p>{formData.weddingDate || 'Tanggal Pernikahan'}</p>
                    <p>{formData.weddingTime || 'Waktu'}</p>
                    <p>{formData.weddingLocation || 'Lokasi'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Customize