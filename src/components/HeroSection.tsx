import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Sparkles, Users } from 'lucide-react'

const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-gold-50 py-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 bg-primary-600 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-gold-500 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Platform Undangan Digital #1 di Indonesia</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Undangan Pernikahan
              <span className="text-primary-600"> Digital</span>
              <br />
              yang <span className="text-gold-600">Elegan</span>
            </h1>

            <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Buat undangan pernikahan impian Anda dengan mudah dan cepat. 
              Ratusan template premium, kustomisasi lengkap, dan fitur RSVP online 
              untuk momen spesial Anda.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Link to="/templates" className="btn-primary text-lg px-8 py-4 group">
                <span>Lihat Template</span>
                <ArrowRight className="w-5 h-5 ml-2 inline group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/demo" className="btn-secondary text-lg px-8 py-4">
                Coba Demo Gratis
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-center justify-center lg:justify-start space-x-8 text-gray-600">
              <div className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-primary-600" />
                <span className="font-semibold">10,000+</span>
                <span className="text-sm">Pasangan Bahagia</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-red-500" />
                <span className="font-semibold">500+</span>
                <span className="text-sm">Template Premium</span>
              </div>
            </div>
          </div>

          {/* Image/Illustration */}
          <div className="relative">
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop&auto=format"
                alt="Beautiful wedding invitation"
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Rating 4.9/5</p>
                    <p className="text-sm text-gray-600">Dari 2,000+ Review</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute top-0 -right-4 w-32 h-32 bg-gold-200 rounded-full opacity-50 blur-2xl"></div>
            <div className="absolute -bottom-4 -right-8 w-40 h-40 bg-primary-200 rounded-full opacity-50 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection