'use client'

import PaymentSettingsForm from '@/components/admin/PaymentSettingsForm'

export default function PaymentSettingsAdminPage() {
  return (
    <div className="p-4 md:p-8 max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-dawraz-black">Payment Settings</h1>
        <p className="text-sm text-gray-400 mt-1">
          Checkout par payment methods, bank account details aur delivery policy yahan se set karein.
        </p>
      </div>
      <PaymentSettingsForm />
    </div>
  )
}
