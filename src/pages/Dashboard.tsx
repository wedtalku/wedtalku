import React, { useState } from 'react'
import { 
  Plus, 
  Eye, 
  Edit, 
  Trash2, 
  Share2, 
  Copy, 
  Calendar,
  Users,
  TrendingUp,
  Heart
} from 'lucide-react'

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('invitations')

  const invitations = [
    {
      id: 1,
      name: "Pernikahan Sarah & Budi",
      template: "Elegant Floral Gold",
      status: "published",
      views: 1250,
      rsvps: 89,
      createdDate: "2024-01-15",
      weddingDate: "2024-02-14",
      url: "wedtalku.com/sarah-budi"
    },
    {
      id: 2,
      name: "Pernikahan Maya & Rizki",
      template: "Minimalist White",
      status: "draft",
      views: 0,
      rsvps: 0,
      createdDate: "2024-01-20",
      weddingDate: "2024-03-20",
      url: "wedtalku.com/maya-rizki"
    }
  ]

  const stats = [
    { label: "Total Undangan", value: "2", icon: <Heart className="w-5 h-5" />, color: "bg-primary-100 text-primary-600" },
    { label: "Total Views", value: "1,250", icon: <Eye className="w-5 h-5" />, color: "bg-blue-100 text-blue-600" },
    { label: "Total RSVP", value: "89", icon: <Users className="w-5 h-5" />, color: "bg-green-100 text-green-600" },
    { label: "Pernikahan Aktif", value: "1", icon: <Calendar className="w-5 h-5" />, color: "bg-purple-100 text-purple-600" }
  ]

  const tabs = [
    { id: 'invitations', name: 'Undangan Saya', count: 2 },
    { id: 'analytics', name: 'Analitik', count: 0 },
    { id: 'settings', name: 'Pengaturan', count: 0 }
  ]

  const getStatusBadge = (status: string) => {
    const styles = {
      published: "bg-green-100 text-green-800",
      draft: "bg-yellow-100 text-yellow-800",
      archived: "bg-gray-100 text-gray-800"
    }
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
        {status === 'published' ? 'Dipublikasi' : status === 'draft' ? 'Draft' : 'Diarsipkan'}
      </span>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Kelola undangan pernikahan Anda</p>
          </div>
          <button className="btn-primary">
            <Plus className="w-5 h-5 mr-2 inline" />
            Buat Undangan Baru
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm">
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
                  <span>{tab.name}</span>
                  {tab.count > 0 && (
                    <span className="bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full text-xs">
                      {tab.count}
                    </span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'invitations' && (
              <div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Nama Undangan</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Template</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Status</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Views</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">RSVP</th>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {invitations.map((invitation) => (
                        <tr key={invitation.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-4">
                            <div>
                              <p className="font-medium text-gray-900">{invitation.name}</p>
                              <p className="text-sm text-gray-500">{invitation.weddingDate}</p>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <span className="text-sm text-gray-600">{invitation.template}</span>
                          </td>
                          <td className="py-4 px-4">
                            {getStatusBadge(invitation.status)}
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center text-sm text-gray-600">
                              <Eye className="w-4 h-4 mr-1" />
                              {invitation.views}
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center text-sm text-gray-600">
                              <Users className="w-4 h-4 mr-1" />
                              {invitation.rsvps}
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center space-x-2">
                              <button className="p-2 text-gray-600 hover:text-primary-600 transition-colors" title="Preview">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button className="p-2 text-gray-600 hover:text-blue-600 transition-colors" title="Edit">
                                <Edit className="w-4 h-4" />
                              </button>
                              <button className="p-2 text-gray-600 hover:text-green-600 transition-colors" title="Bagikan">
                                <Share2 className="w-4 h-4" />
                              </button>
                              <button className="p-2 text-gray-600 hover:text-gray-800 transition-colors" title="Salin Link">
                                <Copy className="w-4 h-4" />
                              </button>
                              <button className="p-2 text-gray-600 hover:text-red-600 transition-colors" title="Hapus">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="text-center py-12">
                <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Analitik Segera Hadir</h3>
                <p className="text-gray-600">
                  Fitur analitik untuk melihat statistik undangan Anda akan segera tersedia
                </p>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="text-center py-12">
                <p className="text-gray-600">
                  Pengaturan akun dan preferensi akan segera tersedia
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard