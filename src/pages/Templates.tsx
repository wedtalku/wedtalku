import React, { useState } from 'react'
import { Search, Star } from 'lucide-react'

const Templates: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('semua')
  const [selectedPrice, setSelectedPrice] = useState('semua')

  const categories = [
    { id: 'semua', name: 'Semua' },
    { id: 'modern', name: 'Modern' },
    { id: 'minimalis', name: 'Minimalis' },
    { id: 'traditional', name: 'Traditional' },
    { id: 'rustic', name: 'Rustic' },
    { id: 'elegant', name: 'Elegant' }
  ]

  const templates = [
    {
      id: 1,
      name: "Elegant Floral Gold",
      category: "modern",
      price: 0,
      rating: 4.8,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1519228421915-4a571ee53c7e?w=400&h=300&fit=crop",
      features: ["Responsive", "RSVP Form", "Gallery", "Countdown"],
      isPremium: false
    },
    {
      id: 2,
      name: "Minimalist White",
      category: "minimalis",
      price: 99000,
      rating: 4.9,
      reviews: 189,
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop",
      features: ["Responsive", "RSVP Form", "Gallery", "Countdown", "Music"],
      isPremium: true
    },
    {
      id: 3,
      name: "Traditional Jawa",
      category: "traditional",
      price: 149000,
      rating: 4.7,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=400&h=300&fit=crop",
      features: ["Responsive", "RSVP Form", "Gallery", "Countdown", "Music", "Video"],
      isPremium: true
    },
    {
      id: 4,
      name: "Rustic Garden",
      category: "rustic",
      price: 129000,
      rating: 4.6,
      reviews: 98,
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop",
      features: ["Responsive", "RSVP Form", "Gallery", "Countdown", "Music"],
      isPremium: true
    },
    {
      id: 5,
      name: "Elegant Rose",
      category: "elegant",
      price: 0,
      rating: 4.5,
      reviews: 267,
      image: "https://images.unsplash.com/photo-1522673607200-164d1a6a9476?w=400&h=300&fit=crop",
      features: ["Responsive", "RSVP Form", "Gallery"],
      isPremium: false
    },
    {
      id: 6,
      name: "Modern Dark",
      category: "modern",
      price: 199000,
      rating: 4.9,
      reviews: 145,
      image: "https://images.unsplash.com/photo-1531973846198-bda9fb8f2e5c?w=400&h=300&fit=crop",
      features: ["Responsive", "RSVP Form", "Gallery", "Countdown", "Music", "Video", "Animation"],
      isPremium: true
    }
  ]

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'semua' || template.category === selectedCategory
    const matchesPrice = selectedPrice === 'semua' || 
      (selectedPrice === 'free' && template.price === 0) ||
      (selectedPrice === 'premium' && template.price > 0)
    
    return matchesSearch && matchesCategory && matchesPrice
  })

  const formatPrice = (price: number) => {
    return price === 0 ? 'Gratis' : `Rp ${price.toLocaleString('id-ID')}`
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Template Undangan Pernikahan
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Pilih dari ratusan template undangan digital yang elegan dan modern. 
            Sesuaikan dengan tema pernikahan impian Anda.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari template..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-field"
            >
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>

            {/* Price Filter */}
            <select
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(e.target.value)}
              className="input-field"
            >
              <option value="semua">Semua Harga</option>
              <option value="free">Gratis</option>
              <option value="premium">Berbayar</option>
            </select>
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((template) => (
            <div key={template.id} className="card group">
              <div className="relative overflow-hidden">
                <img 
                  src={template.image} 
                  alt={template.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {template.isPremium && (
                  <div className="absolute top-4 right-4 bg-gold-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Premium
                  </div>
                )}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <button className="opacity-0 group-hover:opacity-100 bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    Preview Template
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {template.name}
                </h3>
                
                <div className="flex items-center mb-3">
                  <div className="flex items-center text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="ml-1 text-gray-700 text-sm">
                      {template.rating}
                    </span>
                  </div>
                  <span className="text-gray-500 text-sm ml-2">
                    ({template.reviews} reviews)
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {template.features.slice(0, 3).map((feature, index) => (
                    <span 
                      key={index}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                  {template.features.length > 3 && (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      +{template.features.length - 3} lagi
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <span className={`font-bold text-lg ${
                    template.price === 0 ? 'text-green-600' : 'text-primary-600'
                  }`}>
                    {formatPrice(template.price)}
                  </span>
                  <button className="btn-primary">
                    Pilih
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Tidak ada template yang ditemukan untuk pencarian "{searchTerm}"
            </p>
          </div>
        )}

        {/* Load More */}
        {filteredTemplates.length > 0 && (
          <div className="text-center mt-12">
            <button className="btn-secondary text-lg px-8 py-4">
              Muat Lebih Banyak Template
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Templates