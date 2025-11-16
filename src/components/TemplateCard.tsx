import React from 'react'
import { Link } from 'react-router-dom'
import { Star, Heart, Eye, Clock } from 'lucide-react'
import type { Template } from '../types'

interface TemplateCardProps {
  template: Template
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template }) => {
  const formatPrice = (price: number) => {
    return price === 0 ? 'Gratis' : `Rp ${price.toLocaleString('id-ID')}`
  }

  return (
    <div className="card group cursor-pointer">
      <div className="relative overflow-hidden h-64">
        <img 
          src={template.thumbnail_url} 
          alt={template.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {template.is_premium && (
          <div className="absolute top-4 right-4 bg-gold-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Premium
          </div>
        )}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 space-y-3">
            <button className="w-full bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold mx-4">
              <Eye className="w-4 h-4 inline mr-2" />
              Preview
            </button>
            <Link 
              to="/customize" 
              className="block w-full bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold mx-4 text-center hover:bg-primary-700 transition-colors"
            >
              Pilih Template
            </Link>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
              {template.name}
            </h3>
            <p className="text-sm text-gray-500 capitalize">
              {template.category}
            </p>
          </div>
          <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
            <Heart className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex items-center mb-3">
          <div className="flex items-center text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="ml-1 text-gray-700 text-sm font-medium">
              4.8
            </span>
          </div>
          <span className="text-gray-500 text-sm ml-2">
            (234 ulasan)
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
              +{template.features.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className={`font-bold text-lg ${
            template.price === 0 ? 'text-green-600' : 'text-primary-600'
          }`}>
            {formatPrice(template.price)}
          </span>
          <div className="flex items-center text-gray-500 text-sm">
            <Clock className="w-4 h-4 mr-1" />
            <span>5 menit</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TemplateCard