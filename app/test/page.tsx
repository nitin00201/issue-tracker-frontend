export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">Tailwind CSS v4 Test</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Colors</h2>
            <div className="space-y-2">
              <div className="p-2 bg-red-500 text-white">Red 500</div>
              <div className="p-2 bg-blue-500 text-white">Blue 500</div>
              <div className="p-2 bg-green-500 text-white">Green 500</div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Typography</h2>
            <div className="space-y-2">
              <p className="text-sm">Small text</p>
              <p className="text-base">Base text</p>
              <p className="text-lg">Large text</p>
              <p className="text-xl">Extra large text</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Buttons</h2>
            <div className="flex flex-wrap gap-4">
              <button className="btn btn-primary">Primary Button</button>
              <button className="btn btn-secondary">Secondary Button</button>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Badges</h2>
            <div className="flex flex-wrap gap-4">
              <span className="badge badge-open">Open</span>
              <span className="badge badge-in-progress">In Progress</span>
              <span className="badge badge-resolved">Resolved</span>
              <span className="badge badge-closed">Closed</span>
              <span className="badge badge-low">Low</span>
              <span className="badge badge-medium">Medium</span>
              <span className="badge badge-high">High</span>
              <span className="badge badge-critical">Critical</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}