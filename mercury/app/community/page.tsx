export default function CommunityPage() {
  const communityFeatures = [
    {
      title: "Popular Discussions",
      description: "Join trending conversations in the community",
      size: "large",
      stats: "2.4k active discussions",
    },
    {
      title: "Expert Contributors",
      description: "Connect with AI experts and researchers",
      size: "medium",
      stats: "150+ experts",
    },
    {
      title: "Weekly Challenges",
      description: "Participate in AI prompt challenges",
      size: "medium",
      stats: "New challenge every Monday",
    },
    {
      title: "Community Guidelines",
      description: "Learn how to be a great community member",
      size: "small",
      stats: "Updated monthly",
    },
    {
      title: "Featured Projects",
      description: "Showcase your AI-powered projects",
      size: "large",
      stats: "500+ projects shared",
    },
    {
      title: "Help Center",
      description: "Get help from community moderators",
      size: "small",
      stats: "24/7 support",
    },
    {
      title: "Local Meetups",
      description: "Find AI enthusiasts in your area",
      size: "medium",
      stats: "50+ cities worldwide",
    },
    {
      title: "Resource Library",
      description: "Access curated AI learning materials",
      size: "medium",
      stats: "1000+ resources",
    },
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-light text-gray-900 mb-4">Community</h1>
            <p className="text-lg text-gray-600">Connect with other Grok users, share insights, and grow together.</p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
            {communityFeatures.map((feature, index) => (
              <div
                key={index}
                className={`
                  bg-white rounded-2xl p-6 border border-gray-200 hover:border-gray-300 
                  transition-all duration-200 hover:shadow-lg cursor-pointer group
                  ${feature.size === "large" ? "lg:col-span-2 lg:row-span-2" : ""}
                  ${feature.size === "medium" ? "lg:col-span-2" : ""}
                  ${feature.size === "small" ? "lg:col-span-1" : ""}
                `}
              >
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 bg-gray-100 rounded-xl mb-4 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                      <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{feature.description}</p>
                  </div>
                  <div className="mt-auto">
                    <span className="text-xs text-gray-500 bg-gray-50 px-3 py-1 rounded-full">{feature.stats}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Community Stats */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">25,000+</div>
              <div className="text-gray-600">Active Members</div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">150,000+</div>
              <div className="text-gray-600">Messages Shared</div>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">500+</div>
              <div className="text-gray-600">Projects Showcased</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
