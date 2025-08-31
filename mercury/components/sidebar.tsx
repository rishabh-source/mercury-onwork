"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  MessageCircle,
  History,
  FileText,
  Cable as Cube,
  Users,
  HelpCircle,
  User,
  Clock,
  Folder,
  Settings,
  Bug,
  Share,
  RotateCcw,
  LogOut,
  Search,
  X,
} from "lucide-react"

const recentChats = [
  { id: 1, title: "AI Development Tips", time: "2 hours ago" },
  { id: 2, title: "React Best Practices", time: "1 day ago" },
  { id: 3, title: "Database Design", time: "3 days ago" },
  { id: 4, title: "API Integration", time: "1 week ago" },
]

const recentProjects = [
  { id: 1, name: "E-commerce App", status: "Active" },
  { id: 2, name: "Portfolio Website", status: "Completed" },
  { id: 3, name: "Chat Application", status: "In Progress" },
  { id: 4, name: "Dashboard UI", status: "Planning" },
]

export default function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const userMenuRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey) {
        switch (e.key.toLowerCase()) {
          case "q":
            e.preventDefault()
            router.push("/")
            break
          case "h":
            e.preventDefault()
            router.push("/history")
            break
          case "f":
            e.preventDefault()
            router.push("/files")
            break
          case "p":
            e.preventDefault()
            router.push("/projects")
            break
          case "c":
            e.preventDefault()
            router.push("/community")
            break
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [router])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Toggle sidebar on logo click
  const toggleSidebar = () => {
    setIsExpanded(!isExpanded)
    if (isExpanded) {
      setHoveredItem(null) // Clear hovered item when closing
    }
  }

  const navigationItems = [
    { icon: MessageCircle, label: "Chat", href: "/", shortcut: "Ctrl+Q" },
    { icon: History, label: "History", href: "/history", shortcut: "Ctrl+H", hasChild: true },
    { icon: FileText, label: "Files", href: "/files", shortcut: "Ctrl+F" },
    { icon: Cube, label: "Projects", href: "/projects", shortcut: "Ctrl+P", hasChild: true },
    { icon: Users, label: "Community", href: "/community", shortcut: "Ctrl+C" },
  ]

  const userMenuItems = [
    { icon: Settings, label: "Settings", href: "/settings" },
    { icon: Bug, label: "Report Issue", href: "/report" },
    { icon: Users, label: "Community", href: "/community" },
    { icon: HelpCircle, label: "FAQ", href: "/faq" },
    { icon: Share, label: "Shared Links", href: "/shared" },
    { icon: RotateCcw, label: "Upgrade Plan", href: "/upgrade" },
    { icon: LogOut, label: "Sign Out", href: "/signout" },
  ]

  return (
    <div className="relative">
      <div
        className={`${
          isExpanded ? "w-64" : "w-16"
        } bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ease-in-out relative z-10 h-screen`}
      >
        {/* Logo Header */}
        <div className="h-16 flex items-center justify-between px-3 border-b border-gray-100">
          <div 
            className="flex items-center space-x-3 cursor-pointer hover:opacity-80 transition-opacity"
            onClick={toggleSidebar}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 hover:scale-105 transition-transform">
              <div className="w-4 h-4 bg-white rounded-lg"></div>
            </div>
            {isExpanded && (
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent whitespace-nowrap">
                Mercury
              </h1>
            )}
          </div>
          {/* Close Button */}
          {isExpanded && (
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8 text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              onClick={toggleSidebar}
              title="Close sidebar"
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Search Bar */}
        {isExpanded && (
          <div className="p-3 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:bg-gray-100"
              />
            </div>
          </div>
        )}

        {/* Navigation Items */}
        <div className="flex-1 py-4 overflow-y-auto">
          <nav className="space-y-1 px-2">
            {navigationItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => item.hasChild && isExpanded && setHoveredItem(item.label)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <Link href={item.href}>
                    <Button
                      variant="ghost"
                      className={`w-full justify-start h-12 px-3 ${
                        isActive
                          ? "bg-blue-50 text-blue-600 border-r-2 border-blue-600"
                          : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                      } ${!isExpanded ? "justify-center" : ""}`}
                    >
                      <item.icon className={`w-5 h-5 ${isExpanded ? "mr-3" : ""} flex-shrink-0`} />
                      {isExpanded && (
                        <div className="flex items-center justify-between w-full">
                          <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
                          <span className="text-xs text-gray-400 ml-2">{item.shortcut}</span>
                        </div>
                      )}
                    </Button>
                  </Link>
                </div>
              )
            })}
          </nav>
        </div>

        {/* User Section at Bottom */}
        <div className="border-t border-gray-100 p-3 space-y-2">
          {/* Help and Profile Links */}
          <div className="space-y-1">
            <Link href="/help">
              <Button
                variant="ghost"
                className={`w-full justify-start h-10 px-3 ${
                  pathname === "/help" ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                } ${!isExpanded ? "justify-center" : ""}`}
              >
                <HelpCircle className={`w-4 h-4 ${isExpanded ? "mr-3" : ""} flex-shrink-0`} />
                {isExpanded && <span className="text-sm font-medium whitespace-nowrap">Help</span>}
              </Button>
            </Link>
            
            <Link href="/profile">
              <Button
                variant="ghost"
                className={`w-full justify-start h-10 px-3 ${
                  pathname === "/profile" ? "bg-blue-50 text-blue-600" : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                } ${!isExpanded ? "justify-center" : ""}`}
              >
                <User className={`w-4 h-4 ${isExpanded ? "mr-3" : ""} flex-shrink-0`} />
                {isExpanded && <span className="text-sm font-medium whitespace-nowrap">Profile</span>}
              </Button>
            </Link>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-100 pt-2">
            {/* User Avatar and Info */}
            <div className="relative" ref={userMenuRef}>
              <div
                className="flex items-center p-2 cursor-pointer hover:bg-gray-50 rounded-lg transition-colors"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <Avatar className="w-8 h-8 bg-blue-500 flex-shrink-0">
                  <AvatarFallback className="text-white text-sm font-medium">M</AvatarFallback>
                </Avatar>
                {isExpanded && (
                  <div className="ml-3 flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">Mercury User</p>
                    <p className="text-xs text-gray-500 truncate">user@mercury.com</p>
                  </div>
                )}
              </div>

              {/* User Dropdown Menu */}
              {showUserMenu && isExpanded && (
                <div className="absolute bottom-full left-0 right-0 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg z-30 max-h-64 overflow-y-auto">
                  <div className="py-2">
                    {userMenuItems.map((item, index) => (
                      <div key={item.href}>
                        <Link href={item.href}>
                          <div className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors">
                            <item.icon className="w-4 h-4 mr-3 flex-shrink-0" />
                            <span>{item.label}</span>
                          </div>
                        </Link>
                        {index === 5 && <div className="border-t border-gray-100 my-1" />}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* History Submenu */}
      {hoveredItem === "History" && isExpanded && (
        <div className="absolute left-64 top-0 w-72 bg-white border border-gray-200 rounded-r-lg shadow-lg z-20 h-full overflow-y-auto transform transition-all duration-300 ease-out animate-in slide-in-from-left-2 fade-in-0">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900 flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              Recent Chats
            </h3>
          </div>
          <div className="p-2">
            {recentChats.map((chat, index) => (
              <Link key={chat.id} href={`/history/${chat.id}`}>
                <div
                  className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-all duration-200 ease-in-out hover:scale-[1.02] hover:shadow-sm"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <p className="text-sm font-medium text-gray-900 truncate">{chat.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{chat.time}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Projects Submenu */}
      {hoveredItem === "Projects" && isExpanded && (
        <div className="absolute left-64 top-0 w-72 bg-white border border-gray-200 rounded-r-lg shadow-lg z-20 h-full overflow-y-auto transform transition-all duration-300 ease-out animate-in slide-in-from-left-2 fade-in-0">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900 flex items-center">
              <Folder className="w-4 h-4 mr-2" />
              Recent Projects
            </h3>
          </div>
          <div className="p-2">
            {recentProjects.map((project, index) => (
              <Link key={project.id} href={`/projects/${project.id}`}>
                <div
                  className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-all duration-200 ease-in-out hover:scale-[1.02] hover:shadow-sm"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <p className="text-sm font-medium text-gray-900 truncate">{project.name}</p>
                  <div className="flex items-center mt-1">
                    <div
                      className={`w-2 h-2 rounded-full mr-2 transition-all duration-200 ${
                        project.status === "Active"
                          ? "bg-green-500"
                          : project.status === "Completed"
                            ? "bg-blue-500"
                            : project.status === "In Progress"
                              ? "bg-yellow-500"
                              : "bg-gray-400"
                      }`}
                    />
                    <p className="text-xs text-gray-500">{project.status}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}