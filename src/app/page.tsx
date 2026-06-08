export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Barn Management
        </h1>
        <p className="text-gray-600 mb-8">
          Daily services · Invoices · Groom tasks · Supplies
        </p>
        <div className="bg-white rounded-xl border border-gray-200 p-6 text-left space-y-3">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">
            Coming soon
          </p>
          {[
            "Log daily services",
            "Generate monthly invoices",
            "Send groom task lists",
            "Track supplies",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3 text-gray-700">
              <span className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
