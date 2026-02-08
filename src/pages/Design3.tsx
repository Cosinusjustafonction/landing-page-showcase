import React from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

export function Design3() {
  return (
    <div className="min-h-screen bg-navy text-gray-900 font-sans">
      {/* Navigation Back */}
      <div className="fixed top-4 left-4 z-50">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg backdrop-blur-sm transition-colors text-white"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Showcase
        </Link>
      </div>

      <main className="pt-20">
        {/* Placeholder - the actual components would go here */}
        <div className="container mx-auto px-4 py-20 text-center text-white">
          <h1 className="text-5xl font-bold mb-4">Design 3</h1>
          <p className="text-xl text-gray-300 mb-8">Navy & Teal Theme with Modern Layout</p>
          <p className="text-gray-400">Components from this design will be displayed here when npm dependencies are installed.</p>
          <div className="mt-12 p-8 bg-gray-800/50 rounded-xl border border-gray-700 max-w-2xl mx-auto">
            <p className="text-sm text-gray-400">To fully activate this design, run:</p>
            <code className="block mt-4 p-4 bg-gray-900 rounded text-yellow-400 text-left">npm install</code>
          </div>
        </div>
      </main>
    </div>
  )
}
