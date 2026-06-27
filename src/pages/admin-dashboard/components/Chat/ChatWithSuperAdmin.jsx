import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiSend, FiPaperclip, FiImage, FiSmile, FiVideo,
  FiMic, FiMoreVertical, FiCheck, 
  FiClock, FiUser, FiSearch, FiX
} from 'react-icons/fi'
const ChatWithSuperAdmin = () => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'super_admin', text: 'Hello! How can I help you today?', time: '10:30 AM', status: 'read' },
    { id: 2, sender: 'admin', text: 'Hi! I need assistance with the order management system.', time: '10:32 AM', status: 'read' },
    { id: 3, sender: 'super_admin', text: 'Sure, what seems to be the issue?', time: '10:33 AM', status: 'read' },
    { id: 4, sender: 'admin', text: 'I\'m having trouble updating order statuses.', time: '10:35 AM', status: 'read' },
  ])
  
  const [newMessage, setNewMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [onlineStatus, setOnlineStatus] = useState(true)
  const messagesEndRef = useRef(null)
  const fileInputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages([
        ...messages,
        {
          id: messages.length + 1,
          sender: 'admin',
          text: newMessage,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'sent'
        }
      ])
      setNewMessage('')
      
      // Simulate typing indicator
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessages(prev => [
          ...prev,
          {
            id: prev.length + 1,
            sender: 'super_admin',
            text: 'Let me check that for you right now.',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: 'read'
          }
        ])
      }, 1500)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden h-[600px] flex flex-col"
    >
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between bg-gradient-to-r from-emerald-500/10 to-teal-500/10">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 flex items-center justify-center text-white font-semibold">
              SA
            </div>
            {onlineStatus && (
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-slate-800 rounded-full"></span>
            )}
          </div>
          <div>
            <p className="font-semibold text-gray-800 dark:text-white">Super Admin</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {onlineStatus ? '🟢 Online' : '🔴 Offline'}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
            <FiSearch className="w-4 h-4 text-gray-500" />
          </button>
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
            <FiMoreVertical className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-slate-900/50">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[70%] ${msg.sender === 'admin' ? 'order-2' : 'order-1'}`}>
              <div className={`px-4 py-2 rounded-2xl ${
                msg.sender === 'admin'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-br-sm'
                  : 'bg-white dark:bg-slate-700 text-gray-800 dark:text-white rounded-bl-sm shadow-sm'
              }`}>
                <p className="text-sm">{msg.text}</p>
              </div>
              <div className={`flex items-center gap-1 mt-1 ${
                msg.sender === 'admin' ? 'justify-end' : 'justify-start'
              }`}>
                <span className="text-xs text-gray-500 dark:text-gray-400">{msg.time}</span>
                {msg.sender === 'admin' && (
                  <span className="text-xs">
                    {msg.status === 'read' ? (
                      <FiCheck className="w-3 h-3 text-emerald-500" />
                    ) : msg.status === 'sent' ? (
                      <FiCheck className="w-3 h-3 text-gray-400" />
                    ) : (
                      <FiClock className="w-3 h-3 text-gray-400" />
                    )}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
        
        {/* Typing Indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="flex justify-start"
            >
              <div className="bg-white dark:bg-slate-700 px-4 py-2 rounded-2xl rounded-bl-sm shadow-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-800">
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
            <FiPaperclip className="w-5 h-5 text-gray-500" />
          </button>
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
            <FiImage className="w-5 h-5 text-gray-500" />
          </button>
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
            <FiSmile className="w-5 h-5 text-gray-500" />
          </button>
          <input
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
          />
          <button
            onClick={handleSendMessage}
            disabled={!newMessage.trim()}
            className="p-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiSend className="w-5 h-5" />
          </button>
        </div>
        <div className="flex gap-2 mt-2 text-xs text-gray-500 dark:text-gray-400">
          <span>📎 Attach files</span>
          <span>•</span>
          <span>🔒 End-to-end encrypted</span>
        </div>
      </div>
    </motion.div>
  )
}

export default ChatWithSuperAdmin