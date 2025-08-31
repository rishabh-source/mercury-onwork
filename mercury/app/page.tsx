﻿"use client"

import React, { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { nanoid } from "nanoid"
import { useRouter } from "next/navigation"
import {
  Lock, Paperclip, ArrowUp, Globe, Zap, Brain, PenTool, Clock, Star, Bot, User
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Sidebar from "@/components/sidebar"

interface Message {
  id: string
  content: string
  role: "assistant" | "user"
  timestamp: Date
}

function MercuryLogoHeader() {
  return (
    <div className="flex flex-col items-center select-none">
      <div className="flex items-center mb-2">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-purple-500 flex items-center justify-center shadow-lg">
          <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center">
            <div className="w-3.5 h-3.5 bg-gradient-to-br from-blue-600 to-purple-500 rounded-full" />
          </div>
        </div>
        <span className="ml-3 text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Mercury
        </span>
      </div>
      <div className="text-gray-500 text-base tracking-wide">Chat</div>
    </div>
  )
}

const featureButtons = [
  { icon: Brain, label: "DeepSearch" },
  { icon: PenTool, label: "Create Images" },
  { icon: Clock, label: "Latest News" },
  { icon: Star, label: "Personas" },
]

function FeatureButtons() {
  return (
    <div className="flex flex-wrap gap-4 justify-center mb-6 select-none">
      {featureButtons.map((btn, idx) => (
        <Button
          key={idx}
          variant="outline"
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 text-base"
        >
          <btn.icon className="w-5 h-5" />
          {btn.label}
        </Button>
      ))}
    </div>
  )
}

function FullChatBar({
  inputValue,
  onChange,
  onSend,
  onKeyDown,
  selectedModel,
  setShowSelector,
  setSelectedModel,
  isLoading,
}: {
  inputValue: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onSend: () => void
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void
  selectedModel: string
  setShowSelector: React.Dispatch<React.SetStateAction<boolean>>
  setSelectedModel: React.Dispatch<React.SetStateAction<string>>
  isLoading: boolean
}) {
  return (
    <div className="flex items-center w-full max-w-2xl border border-gray-300  rounded-full px-5 py-1 bg-transparent">
      <Button variant="ghost" size="icon" className="text-gray-500 rounded-full">
        <Paperclip />
      </Button>
      <Button variant="ghost" size="icon" className="text-gray-500 rounded-full ml-1">
        <Globe />
      </Button>
      <Input
        spellCheck={false}
        placeholder="Type your prompt here"
        value={inputValue}
        onChange={onChange}
        onKeyDown={onKeyDown}
        disabled={isLoading}
        className="flex-1 mx-2 border-none outline-none bg-transparent text-base"
        style={{ boxShadow: "none" }}
      />
      <button
        type="button"
        onClick={() => setShowSelector(true)}
        className="ml-3 rounded-full bg-gray-100 border border-gray-200 text-gray-800 px-4 py-1 hover:bg-gray-200 transition"
        style={{ fontSize: "1rem" }}
      >
        {selectedModel}
      </button>
      <button
        type="button"
        className="ml-3 flex items-center justify-center rounded-full w-9 h-9 bg-gray-100 hover:bg-gray-200 text-gray-400"
        onClick={() => alert("Zap clicked")}
      >
        <Zap className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={onSend}
        disabled={!inputValue.trim() || isLoading}
        className={`ml-3 flex items-center justify-center rounded-full w-9 h-9 transition ${
          !isLoading && inputValue.trim()
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "bg-gray-100 text-gray-300 cursor-not-allowed"
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  )
}

export default function MercuryChat() {
  const [inputValue, setInputValue] = React.useState("")
  const [messages, setMessages] = React.useState<Message[]>([])
  const [isLoading, setIsLoading] = React.useState(false)
  const [started, setStarted] = React.useState(false)
  const [selectedModel, setSelectedModel] = React.useState("GPT 4o Mini")
  const [showSelector, setShowSelector] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const messagesEndRef = React.useRef<HTMLDivElement>(null)
  const router = useRouter()

  React.useEffect(() => {
    inputRef.current?.focus()
  }, [])

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  function sendMessage() {
    if (!inputValue.trim()) return
    
    if (!started) {
      // Generate a unique chat ID and store message in localStorage
      const chatId = nanoid()
      localStorage.setItem(`chat_${chatId}`, inputValue)
      router.push(`/chat/${chatId}`)
      return
    }
    
    const userMsg: Message = {
      id: nanoid(),
      content: inputValue,
      role: "user",
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInputValue("")
    setIsLoading(true)
    setTimeout(() => {
      const botMsg: Message = {
        id: nanoid(),
        content: "Demo response.",
        role: "assistant",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMsg])
      setIsLoading(false)
      inputRef.current?.focus()
    }, 1000)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1 min-h-0">
        <header className="flex h-16 items-center justify-between border-b border-gray-200 px-6 bg-white">
          <Button
            variant="outline"
            className="flex items-center gap-2 rounded-full text-gray-700 hover:bg-gray-100 px-4 py-2"
            onClick={() => {
              const chatId = nanoid()
              router.push(`/chat/${chatId}`)
            }}
          >
            <Clock className="w-4 h-4" />
            New Chat
          </Button>
          <Button
            variant="ghost"
            className="flex items-center gap-2 rounded-full text-gray-700 hover:bg-gray-100 px-4 py-2"
          >
            <Lock className="text-gray-500" />
            Private
          </Button>
        </header>
        {!started ? (
          <motion.div
            key="welcome"
            className="absolute inset-0 flex flex-col items-center justify-center select-none p-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
          >
            <MercuryLogoHeader />
            <FeatureButtons />
            <FullChatBar
              inputValue={inputValue}
              onChange={e => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              onSend={sendMessage}
              selectedModel={selectedModel}
              setShowSelector={setShowSelector}
              setSelectedModel={setSelectedModel}
              isLoading={isLoading}
            />
          </motion.div>
        ) : (
          <div className="flex flex-col flex-1 bg-gray-50 min-h-0">
            <div className="flex-1 overflow-y-auto p-6">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  } mb-4`}
                >
                  <div
                    className={`flex items-start gap-4 max-w-[70%] ${
                      msg.role === "user" ? "flex-row-reverse" : ""
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        msg.role === "user" ? "bg-blue-600" : "bg-gray-800"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <User className="w-6 h-6 text-white" />
                      ) : (
                        <Bot className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <div
                      className={`rounded-2xl p-4 break-words ${
                        msg.role === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-900"
                      }`}
                    >
                      {msg.content}
                      <div className="pt-1 text-xs opacity-60 text-right select-none">
                        {msg.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
              {isLoading && (
                <div className="flex items-center gap-2 pt-4 opacity-80">
                  <Bot className="animate-pulse text-gray-400" />
                  <div className="flex space-x-2">
                    <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce"></div>
                    <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce delay-75"></div>
                    <div className="h-2 w-2 rounded-full bg-gray-400 animate-bounce delay-150"></div>
                  </div>
                </div>
              )}
            </div>
            {/* Center the input bar */}
            <div className="p-4 flex justify-center bg-transparent">
              <FullChatBar
                inputValue={inputValue}
                onChange={e => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                onSend={sendMessage}
                selectedModel={selectedModel}
                setShowSelector={setShowSelector}
                setSelectedModel={setSelectedModel}
                isLoading={isLoading}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
