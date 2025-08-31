import Sidebar from "@/components/sidebar"

export default function ProjectsPage() {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-light text-gray-900 mb-4">Projects</h1>
          <p className="text-gray-600">Your AI projects and workflows.</p>
        </div>
      </div>
    </div>
  )
}
