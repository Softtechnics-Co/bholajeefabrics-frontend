'use client'

import HomeSectionsForm from '@/components/admin/HomeSectionsForm'
import ProductFlagSelector from '@/components/admin/ProductFlagSelector'

export default function NewArrivalsAdminPage() {
  return (
    <div className="p-4 md:p-8 max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-dawraz-black">New Arrivals</h1>
        <p className="text-sm text-gray-400 mt-1">
          Yahan select kiye products homepage ke "New Arrivals" section mein show hongay. Heading aur count bhi yahin se set karein.
        </p>
      </div>

      <HomeSectionsForm only="newArrivals" />

      <ProductFlagSelector
        flagKey="isNewArrival"
        accentClass="bg-dawraz-gold hover:bg-purple-600"
        goToLabel="Go to Homepage"
        goToHref="/"
      />
    </div>
  )
}
