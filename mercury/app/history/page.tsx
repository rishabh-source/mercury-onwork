'use client'
import Sidebar from "@/components/sidebar"
 import { useState } from "react"
// Update the import path below if your Button component is located elsewhere
import { Button } from "../../components/ui/button"
import {
  Search,
  Filter,
  Calendar,
  MessageSquare,
  Clock,
  Star,
  Trash2,
  MoreVertical,
  Archive,
} from "lucide-react"

export default function HistoryPage() {
  const conversationHistory = [
    {
      id: 1,
      title: "AI Development Best Practices",
      preview: "Let's discuss the latest trends in AI development and how to implement them effectively...",
      timestamp: "2 hours ago",
      date: "Today",
      messageCount: 24,
      isFavorited: true,
      category: "Development"
    },
    {
      id: 2,
      title: "React Component Architecture",
      preview: "I need help structuring my React components for better maintainability...",
      timestamp: "1 day ago",
      date: "Yesterday",
      messageCount: 18,
      isFavorited: false,
      category: "Frontend"
    },
    {
      id: 3,
      title: "Database Design Patterns",
      preview: "What are the best practices for designing scalable database schemas?",
      timestamp: "3 days ago",
      date: "This Week",
      messageCount: 31,
      isFavorited: true,
      category: "Backend"
    },
    {
      id: 4,
      title: "API Integration Strategies",
      preview: "How do I handle rate limiting and error handling in API integrations?",
      timestamp: "1 week ago",
      date: "Last Week",
      messageCount: 15,
      isFavorited: false,
      category: "Backend"
    },
    {
      id: 5,
      title: "UI/UX Design Principles",
      preview: "Can you help me understand modern design patterns and user experience?",
      timestamp: "2 weeks ago",
      date: "Earlier",
      messageCount: 22,
      isFavorited: false,
      category: "Design"
    },
    {
      id: 6,
      title: "Machine Learning Basics",
      preview: "I'm new to ML and want to understand the fundamental concepts...",
      timestamp: "3 weeks ago",
      date: "Earlier",
      messageCount: 41,
      isFavorited: true,
      category: "AI/ML"
    }
  ]

  const categories = ["All", "Development", "Frontend", "Backend", "Design", "AI/ML"]
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [viewMode, setViewMode] = useState("list") // list or grid

  const filteredConversations = conversationHistory.filter(conversation => {
    const matchesSearch = conversation.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         conversation.preview.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || conversation.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const groupedConversations = filteredConversations.reduce<Record<string, typeof conversationHistory[0][]>>((groups, conversation) => {
    const date = conversation.date
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(conversation)
    return groups
  }, {})

  return (
    <div className="flex-1 flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">History</h1>
              <p className="text-gray-600 mt-1">Your conversation history and past chats</p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" size="sm">
                <Archive className="w-4 h-4 mr-2" />
                Archived
              </Button>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="whitespace-nowrap"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto p-6">
          {Object.keys(groupedConversations).length === 0 ? (
            // Empty State
            <div className="text-center py-12">
              <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No conversations found</h3>
              <p className="text-gray-500">
                {searchQuery || selectedCategory !== "All" 
                  ? "Try adjusting your search or filters"
                  : "Start a new conversation to see your history here"
                }
              </p>
            </div>
          ) : (
            // Conversation Groups
            <div className="space-y-8">
              {Object.entries(groupedConversations).map(([date, conversations]) => (
                <div key={date}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {date}
                  </h3>
                  <div className="grid gap-4">
                    {conversations.map((conversation) => (
                      <div
                        key={conversation.id}
                        className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-all duration-200 cursor-pointer group"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="text-lg font-semibold text-gray-900 truncate group-hover:text-blue-600 transition-colors">
                                {conversation.title}
                              </h4>
                              {conversation.isFavorited && (
                                <Star className="w-4 h-4 text-yellow-500 fill-current flex-shrink-0" />
                              )}
                              <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full flex-shrink-0">
                                {conversation.category}
                              </span>
                            </div>
                            <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                              {conversation.preview}
                            </p>
                            <div className="flex items-center text-xs text-gray-500 space-x-4">
                              <span className="flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {conversation.timestamp}
                              </span>
                              <span className="flex items-center">
                                <MessageSquare className="w-3 h-3 mr-1" />
                                {conversation.messageCount} messages
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button variant="ghost" size="sm">
                              <Star className={`w-4 h-4 ${conversation.isFavorited ? 'text-yellow-500 fill-current' : 'text-gray-400'}`} />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <MoreVertical className="w-4 h-4 text-gray-400" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
  
