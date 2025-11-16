import React from 'react'
import { Check, X, Star, Heart } from 'lucide-react'

interface PricingCardProps {
  plan: {
    name: string
    price: string
    description: string
    features: string[]
    notIncluded?: string[]
    popular?: boolean
    buttonText: string
    buttonColor: string
  }
}

const PricingCard: React.FC<PricingCardProps> = ({ plan }) => {
  return (
    <div className={`relative bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 ${
      plan.popular ? 'ring-2 ring-primary-500' : ''
    }`}>
      {plan.popular && (
        <div className="absolute top-0 right-0 bg-primary-500 text-white px-4 py-1 rounded-bl-lg">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-medium">Paling Populer</span>
          </div>
        </div>
      )}

      <div className="p-8">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
          <div className="mb-3">
            <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
            {plan.price !== 'Gratis' && (
              <span className="text-gray-500">/bulan</span>
            )}
          </div>
          <p className="text-gray-600">{plan.description}</p>
        </div>

        <div className="space-y-4 mb-8">
          {plan.features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3">
              <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">{feature}</span>
            </div>
          ))}
          
          {plan.notIncluded?.map((feature, index) => (
            <div key={index} className="flex items-start space-x-3">
              <X className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
              <span className="text-gray-400">{feature}</span>
            </div>
          ))}
        </div>

        <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
          plan.popular 
            ? 'bg-primary-600 text-white hover:bg-primary-700' 
            : plan.buttonColor === 'secondary'
            ? 'bg-gray-100 text-gray-900 hover:bg-gray-200'
            : 'bg-gold-500 text-white hover:bg-gold-600'
        }`}>
          {plan.buttonText}
        </button>
      </div>
    </div>
  )
}

const PricingSection: React.FC = () => {
  const pricingPlans = [
    {
      name: 'Starter',
      price: 'Gratis',
      description: 'Cocok untuk mencoba fitur dasar',
      features: [
        '1 Template Gratis',
        'Kustomisasi Dasar',
        'RSVP Online (100 tamu)',
        '1 Galeri Foto (10 foto)',
        'Basic Analytics',
        'WedTalku Branding'
      ],
      notIncluded: [
        'Custom Domain',
        'Premium Templates',
        'Video Upload',
        'Music Upload',
        'Priority Support'
      ],
      buttonText: 'Mulai Gratis',
      buttonColor: 'secondary'
    },
    {
      name: 'Premium',
      price: 'Rp 149.000',
      description: 'Fitur lengkap untuk pernikahan impian',
      features: [
        '50+ Premium Templates',
        'Kustomisasi Lengkap',
        'RSVP Online (500 tamu)',
        'Unlimited Galeri Foto',
        'Video Upload',
        'Music Upload',
        'Custom Domain',
        'Advanced Analytics',
        'No Branding',
        'Priority Support'
      ],
      popular: true,
      buttonText: 'Pilih Premium',
      buttonColor: 'primary'
    },
    {
      name: 'Professional',
      price: 'Rp 299.000',
      description: 'Untuk wedding organizer dan profesional',
      features: [
        'Semua fitur Premium',
        'Unlimited Templates',
        'Unlimited RSVP',
        'White Label Option',
        'API Access',
        'Team Collaboration',
        'Custom Integrations',
        'Dedicated Support',
        'Custom Features on Request'
      ],
      buttonText: 'Hubungi Sales',
      buttonColor: 'gold'
    }
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Pilih Paket yang Sesuai
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dari gratis hingga profesional, kami punya paket untuk setiap kebutuhan pernikahan Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={index} plan={plan} />
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Pertanyaan yang Sering Diajukan
          </h3>
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">
                Apa bedanya paket Gratis dan Berbayar?
              </h4>
              <p className="text-gray-600">
                Paket gratis memiliki template terbatas dan fitur dasar, sementara paket berbayar 
                menawarkan akses ke semua template premium, fitur kustomisasi lengkap, dan tanpa branding.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">
                Bisakah saya mengubah paket kapan saja?
              </h4>
              <p className="text-gray-600">
                Ya, Anda bisa upgrade atau downgrade paket kapan saja. Perubahan akan berlaku 
                pada siklus penagihan berikutnya.
              </p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h4 className="font-semibold text-gray-900 mb-2">
                Apakah ada biaya tersembunyi?
              </h4>
              <p className="text-gray-600">
                Tidak, semua harga yang tertera adalah harga final. Tidak ada biaya setup, 
                biaya maintenance, atau biaya tersembunyi lainnya.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-gold-100 text-gold-700 px-6 py-3 rounded-full">
            <Heart className="w-5 h-5" />
            <span className="font-medium">
              30 hari uang kembali untuk paket berbayar
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PricingSection
export { PricingCard }