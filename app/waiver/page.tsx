'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Waiver() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [accepted, setAccepted] = useState(false)
  const [signature, setSignature] = useState('')

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    } else {
      router.push('/auth/login')
    }
  }, [router])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!accepted) {
      alert('Please accept the waiver to continue')
      return
    }

    if (!signature) {
      alert('Please provide your digital signature')
      return
    }

    // Store waiver acceptance
    if (user) {
      localStorage.setItem(`waiver_${user.id}`, JSON.stringify({
        accepted: true,
        signature,
        timestamp: new Date().toISOString(),
        ipAddress: 'Simulated IP',
      }))

      router.push('/dashboard')
    }
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <Link href="/" className="text-3xl font-bold text-primary-600">
            ValetUp
          </Link>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            Liability Waiver & Terms of Service
          </h2>
          <p className="mt-2 text-gray-600">
            Please read and accept before using ValetUp services
          </p>
        </div>

        <div className="card">
          <div className="prose prose-sm max-w-none mb-6 max-h-96 overflow-y-auto p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-bold text-gray-900 mb-4">ValetUp Service Agreement and Liability Waiver</h3>

            <p><strong>Effective Date:</strong> {new Date().toLocaleDateString()}</p>

            <h4 className="font-semibold mt-4 mb-2">1. Acceptance of Terms</h4>
            <p className="text-gray-700 mb-3">
              By using ValetUp's platform and services, you acknowledge that you have read, understood, and agree to be bound by this agreement. If you do not agree to these terms, you may not use our services.
            </p>

            <h4 className="font-semibold mt-4 mb-2">2. Service Description</h4>
            <p className="text-gray-700 mb-3">
              ValetUp is a technology platform that connects vehicle owners ("Customers") with independent valet service providers ("Valet Drivers"). ValetUp does not provide valet services directly and is not responsible for the actions of Valet Drivers.
            </p>

            <h4 className="font-semibold mt-4 mb-2">3. Independent Contractors</h4>
            <p className="text-gray-700 mb-3">
              All Valet Drivers operating through the ValetUp platform are independent contractors, not employees, agents, or representatives of ValetUp. ValetUp does not control, direct, or supervise the manner in which Valet Drivers perform their services.
            </p>

            <h4 className="font-semibold mt-4 mb-2">4. Limitation of Liability</h4>
            <p className="text-gray-700 mb-3">
              <strong>IMPORTANT:</strong> You acknowledge and agree that:
            </p>
            <ul className="list-disc pl-5 text-gray-700 mb-3 space-y-2">
              <li>ValetUp is NOT liable for any damage, theft, loss, or injury arising from the use of valet services arranged through our platform</li>
              <li>You assume all risk associated with using valet services</li>
              <li>ValetUp is not responsible for the acts, errors, omissions, representations, warranties, breaches, or negligence of any Valet Driver</li>
              <li>You release ValetUp from any and all liability for personal injury, property damage, or any other harm that may result from valet services</li>
            </ul>

            <h4 className="font-semibold mt-4 mb-2">5. Insurance Requirements</h4>
            <p className="text-gray-700 mb-3">
              Customers and Valet Drivers are required to maintain appropriate insurance coverage:
            </p>
            <ul className="list-disc pl-5 text-gray-700 mb-3 space-y-2">
              <li><strong>Customers:</strong> Must maintain valid comprehensive and collision insurance on their vehicle</li>
              <li><strong>Valet Drivers:</strong> Must maintain valid auto insurance and commercial liability coverage as required by law</li>
              <li>ValetUp does not provide insurance coverage for vehicles or parties using the platform</li>
              <li>Any claims must be filed with the appropriate insurance provider</li>
            </ul>

            <h4 className="font-semibold mt-4 mb-2">6. Damage and Dispute Resolution</h4>
            <p className="text-gray-700 mb-3">
              In the event of vehicle damage, theft, or loss:
            </p>
            <ul className="list-disc pl-5 text-gray-700 mb-3 space-y-2">
              <li>Customers must immediately document the damage with photos and contact law enforcement if necessary</li>
              <li>Disputes are solely between the Customer and Valet Driver</li>
              <li>ValetUp may assist with communication but is not responsible for resolution</li>
              <li>All parties agree to pursue resolution through their insurance providers</li>
            </ul>

            <h4 className="font-semibold mt-4 mb-2">7. Release of Claims</h4>
            <p className="text-gray-700 mb-3">
              You hereby RELEASE, WAIVE, DISCHARGE, and COVENANT NOT TO SUE ValetUp, its officers, employees, and agents from any and all liability, claims, demands, actions, and causes of action whatsoever arising out of or related to any loss, damage, or injury that may be sustained while using the ValetUp platform or services arranged through it.
            </p>

            <h4 className="font-semibold mt-4 mb-2">8. Assumption of Risk</h4>
            <p className="text-gray-700 mb-3">
              You understand and acknowledge that using valet services involves inherent risks, including but not limited to:
            </p>
            <ul className="list-disc pl-5 text-gray-700 mb-3 space-y-2">
              <li>Vehicle damage or loss</li>
              <li>Theft of personal property</li>
              <li>Accidents or collisions</li>
              <li>Mechanical failures</li>
              <li>Traffic violations or parking tickets</li>
            </ul>
            <p className="text-gray-700 mb-3">
              You voluntarily assume all such risks and agree that ValetUp shall not be held responsible for any of these occurrences.
            </p>

            <h4 className="font-semibold mt-4 mb-2">9. User Responsibilities</h4>
            <p className="text-gray-700 mb-3">
              Customers agree to:
            </p>
            <ul className="list-disc pl-5 text-gray-700 mb-3 space-y-2">
              <li>Provide accurate vehicle information</li>
              <li>Remove all valuables from their vehicle</li>
              <li>Ensure their vehicle is in safe operating condition</li>
              <li>Maintain valid insurance coverage</li>
              <li>Pay all fees associated with valet services</li>
            </ul>

            <h4 className="font-semibold mt-4 mb-2">10. Indemnification</h4>
            <p className="text-gray-700 mb-3">
              You agree to indemnify, defend, and hold harmless ValetUp from any claims, liabilities, damages, losses, and expenses arising from your use of the platform or any violation of these terms.
            </p>

            <h4 className="font-semibold mt-4 mb-2">11. Governing Law</h4>
            <p className="text-gray-700 mb-3">
              This agreement shall be governed by and construed in accordance with the laws of the State of Utah, without regard to its conflict of law provisions.
            </p>

            <h4 className="font-semibold mt-4 mb-2">12. Severability</h4>
            <p className="text-gray-700 mb-3">
              If any provision of this waiver is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary so that this waiver shall otherwise remain in full force and effect.
            </p>

            <h4 className="font-semibold mt-4 mb-2">13. Acknowledgment</h4>
            <p className="text-gray-700 mb-3">
              BY SIGNING BELOW, YOU ACKNOWLEDGE THAT YOU HAVE READ AND UNDERSTOOD THIS WAIVER, THAT YOU HAVE HAD THE OPPORTUNITY TO CONSULT WITH LEGAL COUNSEL, AND THAT YOU VOLUNTARILY AGREE TO ITS TERMS.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-start">
              <input
                type="checkbox"
                id="accept"
                className="mt-1 h-5 w-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
              />
              <label htmlFor="accept" className="ml-3 text-sm text-gray-700">
                I have read and agree to the Liability Waiver and Terms of Service. I understand that I am releasing ValetUp from liability and assuming all risks associated with valet services.
              </label>
            </div>

            <div>
              <label htmlFor="signature" className="block text-sm font-medium text-gray-700 mb-1">
                Digital Signature (Type your full name)
              </label>
              <input
                id="signature"
                type="text"
                required
                placeholder="Type your full name"
                className="input-field"
                value={signature}
                onChange={(e) => setSignature(e.target.value)}
              />
              <p className="mt-2 text-xs text-gray-500">
                By typing your name, you are providing a legally binding digital signature
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-600">
              <p><strong>Timestamp:</strong> {new Date().toLocaleString()}</p>
              <p><strong>IP Address:</strong> Simulated (would be logged in production)</p>
            </div>

            <button type="submit" className="btn-primary w-full" disabled={!accepted || !signature}>
              Accept Waiver and Continue
            </button>

            <div className="text-center">
              <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
                ← Decline and return to home
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
