import Link from "next/link";
import Navbar from "@/src/components/Navbar";

export default function PitchPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-indigo-600 mb-2">
              HospitalGaja
            </h1>
            <p className="text-xl text-gray-600">호스피탈가자 - Let's Go to the Hospital</p>
          </div>

          {/* Problem */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-3xl">🚨</span>
              The Problem
            </h2>
            <div className="bg-red-50 border-l-4 border-red-400 p-6 rounded-r-lg">
              <p className="text-gray-800 leading-relaxed mb-3">
                <strong>2.5+ million foreigners</strong> live in Korea, but hospital registration forms 
                are <strong>Korean-only</strong>. This creates:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Confusion and errors in critical medical forms</li>
                <li>Increased staff burden translating and correcting forms</li>
                <li>Longer wait times and frustrated patients</li>
                <li>Barriers to healthcare access for foreigners</li>
              </ul>
            </div>
          </section>

          {/* Target Audience */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-3xl">🎯</span>
              Target Audience
            </h2>
            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-r-lg">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">B2B: Hospitals & Clinics</h3>
                  <p className="text-gray-700">
                    Large university hospitals, international clinics, and regional hospitals 
                    serving diverse communities
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">B2G: Government Healthcare</h3>
                  <p className="text-gray-700">
                    Public health centers, NHIS (National Health Insurance Service), 
                    and government medical kiosks
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Solution */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-3xl">✨</span>
              Our Solution
            </h2>
            <div className="bg-green-50 border-l-4 border-green-400 p-6 rounded-r-lg">
              <p className="text-gray-800 leading-relaxed mb-4">
                <strong>HospitalGaja</strong> is a lightweight, drop-in UI plugin that transforms 
                existing Korean hospital forms into multilingual, user-friendly experiences.
              </p>
              
              <h3 className="font-semibold text-gray-900 mb-3">Key Features:</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">🌐</span>
                  <span><strong>Language Selector:</strong> Switch between Korean, English, Chinese (expandable)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">💡</span>
                  <span><strong>Smart Field Explanations:</strong> Context-aware tooltips for confusing fields 
                  (e.g., "Resident Registration Number" explained for foreigners)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">✅</span>
                  <span><strong>Validation Helpers:</strong> Real-time format guidance (phone numbers, IDs, etc.)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">🔒</span>
                  <span><strong>Privacy-First:</strong> Translates UI only - submits data unchanged to 
                  hospital's existing Korean backend</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Business Model */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-3xl">💼</span>
              B2B/B2G Business Model
            </h2>
            <div className="bg-purple-50 border-l-4 border-purple-400 p-6 rounded-r-lg">
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Integration Methods:</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                    <li>Web widget (single script tag)</li>
                    <li>Mobile SDK for hospital apps</li>
                    <li>Kiosk API for self-service terminals</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Revenue Model:</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                    <li><strong>SaaS Subscription:</strong> Monthly/annual license per hospital</li>
                    <li><strong>Tiered Pricing:</strong> Based on hospital size and transaction volume</li>
                    <li><strong>Government Contracts:</strong> Bulk licensing for public health systems</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Value Proposition:</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700 ml-4">
                    <li>No database migration or backend changes required</li>
                    <li>Reduced staff workload and faster patient processing</li>
                    <li>Improved patient satisfaction and accessibility</li>
                    <li>GDPR/PIPA compliant (no data storage by plugin)</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Why Now */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="text-3xl">⏰</span>
              Why Now?
            </h2>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
              <ul className="space-y-2 text-gray-700">
                <li>• Korea's foreign resident population growing 5%+ annually</li>
                <li>• Government pushing digital healthcare transformation</li>
                <li>• Post-pandemic focus on accessible, remote-friendly healthcare</li>
                <li>• Rising demand for DEI (Diversity, Equity, Inclusion) in public services</li>
              </ul>
            </div>
          </section>

          {/* Call to Action */}
          <section className="text-center pt-8 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to See It in Action?
            </h2>
            <Link
              href="/demo"
              className="inline-block px-8 py-4 bg-indigo-600 text-white rounded-lg font-semibold text-lg hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all"
            >
              Try the Demo
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}
