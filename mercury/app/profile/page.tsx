"use client"

import React from "react"
import Sidebar from "@/components/sidebar"

export default function ProfilePage() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">
      <Sidebar />
      <main className="flex-1 flex justify-center items-start py-12">
        <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md border border-gray-200">
          {/* Header */}
          <header className="flex items-center mb-8">
            <img
              src="https://via.placeholder.com/64"
              alt="Profile"
              className="rounded-full border-4 border-blue-200 shadow-md w-16 h-16 object-cover"
            />
            <div className="ml-5 flex flex-col justify-center">
              <h1 className="text-2xl font-extrabold text-gray-900 leading-tight">
                Khushi Kumari
              </h1>
              <p className="text-xs text-gray-500 tracking-wide">@khushi123</p>
            </div>
            <button
              className="ml-auto px-4 py-2 text-xs font-semibold border border-gray-300 rounded-lg hover:bg-gray-100 transition"
              aria-label="Change avatar"
            >
              Change avatar
            </button>
          </header>

          {/* Info Fields */}
          <section className="space-y-6 text-sm text-gray-700">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 uppercase tracking-wide font-semibold">
                  Full Name
                </p>
                <p className="font-medium text-gray-900">Khushi Kumari</p>
              </div>
              <button className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition">
                Edit
              </button>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 uppercase tracking-wide font-semibold">
                  Username
                </p>
                <p className="font-medium text-gray-900">khushi123</p>
              </div>
              <button className="px-3 py-1 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition">
                Edit
              </button>
            </div>

            <div>
              <p className="text-gray-500 uppercase tracking-wide font-semibold mb-1">
                Email
              </p>
              <p className="font-medium text-gray-900">khushikumari@example.com</p>
            </div>
          </section>

          {/* Divider */}
          <hr className="my-8 border-blue-100" />

          {/* Subscription + Actions */}
          <section className="space-y-5 text-sm text-gray-700">
            <div className="flex justify-between items-center">
              <span>
                Unlock the most powerful search with{" "}
                <span className="font-semibold text-gray-900">Pro</span>.
              </span>
              <button className="px-5 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
                Upgrade
              </button>
            </div>

            {/* Support and Signout expanded */}
            <div className="flex flex-col space-y-3 mt-6">
              <div className="flex justify-between items-center">
                <span>Support</span>
                <button className="px-6 py-2 text-xs bg-gray-100 rounded-lg hover:bg-gray-200 transition w-32">
                  Contact
                </button>
              </div>
              <div className="flex justify-between items-center">
                <span>
                  Signed in as <span className="font-semibold">khushi123</span>
                </span>
                <button
                  className="flex items-center gap-1 px-6 py-2 text-xs font-semibold bg-red-50 text-red-700 rounded-lg shadow-sm hover:bg-red-100 hover:text-red-800 transition w-32"
                  aria-label="Sign out"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 16l4-4m0 0l-4-4m4 4H7"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 8v8"
                    />
                  </svg>
                  Signout
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
