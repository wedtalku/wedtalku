import React from 'react'
import { Link } from 'react-router-dom'
import { Star, Palette, Users, Zap, ArrowRight } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import PricingSection from '../components/PricingCard'

const Home: React.FC = () => {
  const features = [
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Desain Elegan",
      description: "Ratusan template undangan pernikahan yang indah dan modern"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Kustomisasi Mudah",
      description: "Sesuaikan undangan dengan gaya dan tema pernikahan Anda"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Instant Publish",
      description: "Publikasikan undangan digital Anda dalam hitungan menit"
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Fitur Premium",
      description: "RSVP online, galeri foto, countdown timer, dan masih banyak lagi"
    }
  ]

  const templates = [
    {
      id: 1,
      name: "Elegant Floral",
      category: "Modern",
      price: "Gratis",
      image: "https://images.unsplash.com/photo-1519228421915-4a571ee53c7e?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      name: "Minimalist Gold",
      category: "Minimalis",
      price: "Rp 99.000",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      name: "Rustic Garden",
      category: "Outdoor",
      price: "Rp 149.000",
      image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=400&h=300&fit=crop"
    },
    {
      id: 4,
      name: "Classic Royal",
      category: "Traditional",
      price: "Rp 199.000",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=400&h=300&fit=crop"
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Mengapa Memilih WedTalku?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Platform undangan pernikahan digital dengan fitur terlengkap 
              dan desain yang memukau
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-200 transition-colors">
                  <div className="text-primary-600">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Template Undangan Populer
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Pilih dari ratusan template desain yang indah dan elegan
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {templates.map((template) => (
              <div key={template.id} className="card">
                <div className="relative overflow-hidden h-48">
                  <img 
                    src={template.image} 
                    alt={template.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                    {template.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {template.name}
                  </h3>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-primary-600 font-semibold">
                      {template.price}
                    </span>
                    <div className="flex items-center text-yellow-500">
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4 fill-current" />
                      <Star className="w-4 h-4" />
                    </div>
                  </div>
                  <button className="w-full btn-secondary">
                    Preview
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/templates" className="btn-primary text-lg px-8 py-4">
              Lihat Semua Template
              <ArrowRight className="w-5 h-5 ml-2 inline" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Siap Membuat Undangan Pernikahan Impian Anda?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Bergabung dengan ribuan pasangan yang telah mempercayai WedTalku 
            untuk momen spesial mereka
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="bg-white text-primary-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg">
              Mulai Gratis
            </Link>
            <Link to="/contact" className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-primary-600 transition-all font-semibold text-lg">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <PricingSection />

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Apa Kata Mereka
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ribuan pasangan telah mempercayai WedTalku untuk momen spesial mereka
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-600">JD</span>
              </div>
              <div className="flex items-center justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Template-nya sangat elegan dan mudah dikustomisasi. Tamu-tamu kami 
                sangat terkesan dengan undangan digitalnya!"
              </p>
              <div>
                <p className="font-semibold text-gray-900">Jessica & David</p>
                <p className="text-sm text-gray-600">Pernikahan 2024</p>
              </div>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-gold-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-gold-600">AR</span>
              </div>
              <div className="flex items-center justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Fitur RSVP online sangat membantu mengelola tamu. Dashboard-nya 
                user-friendly dan lengkap."
              </p>
              <div>
                <p className="font-semibold text-gray-900">Andi & Rina</p>
                <p className="text-sm text-gray-600">Pernikahan 2024</p>
              </div>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-600">MF</span>
              </div>
              <div className="flex items-center justify-center mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">
                "Harganya sangat worth it dengan fitur yang didapat. Customer service 
                juga sangat responsif dan helpful."
              </p>
              <div>
                <p className="font-semibold text-gray-900">Michael & Farah</p>
                <p className="text-sm text-gray-600">Pernikahan 2023</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home