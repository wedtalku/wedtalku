import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, Heart, Search } from 'lucide-react'

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Heart className="w-8 h-8 text-primary-600" />
            <span className="text-xl font-bold text-gray-900">WedTalku</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/templates" className="text-gray-700 hover:text-primary-600 transition-colors">
              Template
            </Link>
            <Link to="/features" className="text-gray-700 hover:text-primary-600 transition-colors">
              Fitur
            </Link>
            <Link to="/pricing" className="text-gray-700 hover:text-primary-600 transition-colors">
              Harga
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-primary-600 transition-colors">
              Tentang
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-primary-600 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <Link to="/login" className="text-gray-700 hover:text-primary-600 transition-colors">
              Masuk
            </Link>
            <Link to="/register" className="btn-primary">
              Daftar
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600 hover:text-primary-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <Link to="/templates" className="text-gray-700 hover:text-primary-600">
                Template
              </Link>
              <Link to="/features" className="text-gray-700 hover:text-primary-600">
                Fitur
              </Link>
              <Link to="/pricing" className="text-gray-700 hover:text-primary-600">
                Harga
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-primary-600">
                Tentang
              </Link>
              <div className="flex items-center space-x-4 pt-4 border-t">
                <Link to="/login" className="text-gray-700 hover:text-primary-600">
                  Masuk
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  Daftar
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header