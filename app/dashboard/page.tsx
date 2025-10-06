'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

// Mock driver data (in production, this would come from an API)
const mockDrivers = [
  {
    id: '1',
    name: 'John Smith',
    photo: '👨',
    rating: 4.9,
    completedJobs: 247,
    price: 15,
    distance: '0.3 miles away',
    eta: '5 min',
    bio: 'Professional valet driver with 5+ years experience',
  },
  {
    id: '2',
    name: 'Maria Garcia',
    photo: '👩',
    rating: 5.0,
    completedJobs: 412,
    price: 18,
    distance: '0.5 miles away',
    eta: '7 min',
    bio: 'Certified valet specialist, careful and reliable',
  },
  {
    id: '3',
    name: 'David Chen',
    photo: '👨‍🦱',
    rating: 4.8,
    completedJobs: 189,
    price: 12,
    distance: '0.7 miles away',
    eta: '10 min',
    bio: 'Friendly driver, excellent customer service',
  },
  {
    id: '4',
    name: 'Sarah Johnson',
    photo: '👱‍♀️',
    rating: 4.9,
    completedJobs: 325,
    price: 16,
    distance: '0.4 miles away',
    eta: '6 min',
    bio: 'Experienced with luxury vehicles',
  },
]

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [selectedDriver, setSelectedDriver] = useState<any>(null)
  const [showRequest, setShowRequest] = useState(false)
  const [vehicleInfo, setVehicleInfo] = useState({
    make: '',
    model: '',
    color: '',
    licensePlate: '',
    specialInstructions: '',
  })

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (!storedUser) {
      router.push('/auth/login')
      return
    }

    const userData = JSON.parse(storedUser)
    const waiverAccepted = localStorage.getItem(`waiver_${userData.id}`)

    if (!waiverAccepted) {
      router.push('/waiver')
      return
    }

    setUser(userData)
  }, [router])

  const handleDriverSelect = (driver: any) => {
    setSelectedDriver(driver)
    setShowRequest(true)
  }

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Store request (MVP - would send to API in production)
    const request = {
      id: Date.now().toString(),
      driver: selectedDriver,
      vehicle: vehicleInfo,
      timestamp: new Date().toISOString(),
      status: 'pending',
    }

    localStorage.setItem(`request_${user.id}`, JSON.stringify(request))

    // Simulate driver acceptance
    setTimeout(() => {
      alert(`${selectedDriver.name} has accepted your request! They'll arrive in ${selectedDriver.eta}.`)
      setShowRequest(false)
      setSelectedDriver(null)
      setVehicleInfo({
        make: '',
        model: '',
        color: '',
        licensePlate: '',
        specialInstructions: '',
      })
    }, 1500)
  }

  const handleLogout = () => {
    if (confirm('Are you sure you want to log out?')) {
      localStorage.removeItem('user')
      router.push('/')
    }
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="text-2xl font-bold text-primary-600">
                ValetUp
              </Link>
              <div className="text-sm text-gray-600">
                Welcome, <span className="font-semibold">{user.name}</span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="text-gray-600 hover:text-gray-900 font-medium text-sm"
            >
              Log Out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Find Your Valet Driver
          </h1>
          <p className="text-gray-600">
            Browse available valet drivers near you and select your preferred driver
          </p>
        </div>

        {!showRequest ? (
          <>
            {/* Map placeholder */}
            <div className="card mb-8 h-64 flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-50">
              <div className="text-center">
                <div className="text-6xl mb-3">🗺️</div>
                <p className="text-gray-600 font-medium">
                  Map view showing available drivers
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  (Google Maps integration would go here in production)
                </p>
              </div>
            </div>

            {/* Driver List */}
            <div className="mb-4 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">
                Available Drivers ({mockDrivers.length})
              </h2>
              <div className="flex gap-2">
                <button className="text-sm px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                  Sort by Price
                </button>
                <button className="text-sm px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                  Sort by Rating
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {mockDrivers.map((driver) => (
                <div key={driver.id} className="card hover:shadow-xl transition-shadow cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="text-5xl">{driver.photo}</div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {driver.name}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <span className="flex items-center">
                              ⭐ {driver.rating}
                            </span>
                            <span>•</span>
                            <span>{driver.completedJobs} trips</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-primary-600">
                            ${driver.price}
                          </div>
                          <div className="text-xs text-gray-500">per service</div>
                        </div>
                      </div>

                      <p className="text-sm text-gray-600 mb-3">{driver.bio}</p>

                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                        <span>📍 {driver.distance}</span>
                        <span>⏱️ {driver.eta} ETA</span>
                      </div>

                      <button
                        onClick={() => handleDriverSelect(driver)}
                        className="btn-primary w-full"
                      >
                        Request {driver.name}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="max-w-2xl mx-auto">
            <div className="card">
              <div className="mb-6">
                <button
                  onClick={() => {
                    setShowRequest(false)
                    setSelectedDriver(null)
                  }}
                  className="text-primary-600 hover:text-primary-700 font-medium mb-4"
                >
                  ← Back to drivers
                </button>

                <div className="flex items-center gap-4 mb-6">
                  <div className="text-5xl">{selectedDriver.photo}</div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {selectedDriver.name}
                    </h2>
                    <div className="flex items-center gap-2 text-gray-600">
                      <span>⭐ {selectedDriver.rating}</span>
                      <span>•</span>
                      <span>{selectedDriver.completedJobs} trips</span>
                      <span>•</span>
                      <span className="font-semibold text-primary-600">
                        ${selectedDriver.price}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <form onSubmit={handleRequestSubmit} className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Vehicle Information
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Make
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Toyota"
                      className="input-field"
                      value={vehicleInfo.make}
                      onChange={(e) =>
                        setVehicleInfo({ ...vehicleInfo, make: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Model
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Camry"
                      className="input-field"
                      value={vehicleInfo.model}
                      onChange={(e) =>
                        setVehicleInfo({ ...vehicleInfo, model: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Color
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Silver"
                      className="input-field"
                      value={vehicleInfo.color}
                      onChange={(e) =>
                        setVehicleInfo({ ...vehicleInfo, color: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      License Plate
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="ABC-1234"
                      className="input-field"
                      value={vehicleInfo.licensePlate}
                      onChange={(e) =>
                        setVehicleInfo({ ...vehicleInfo, licensePlate: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Special Instructions (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any special parking instructions or preferences..."
                    className="input-field resize-none"
                    value={vehicleInfo.specialInstructions}
                    onChange={(e) =>
                      setVehicleInfo({ ...vehicleInfo, specialInstructions: e.target.value })
                    }
                  />
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Service Summary
                  </h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Driver:</span>
                      <span className="font-medium">{selectedDriver.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ETA:</span>
                      <span className="font-medium">{selectedDriver.eta}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Service Fee:</span>
                      <span className="font-medium">${selectedDriver.price}</span>
                    </div>
                    <div className="border-t border-gray-200 pt-2 mt-2">
                      <div className="flex justify-between text-base font-bold text-gray-900">
                        <span>Total:</span>
                        <span className="text-primary-600">${selectedDriver.price}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full text-lg">
                  Confirm Request
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
