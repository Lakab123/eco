import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FiMenu, FiSearch, FiBell, FiMessageCircle, FiMoon, FiSun,
  FiUser, FiSettings, FiLock, FiClock, FiLogOut, FiChevronDown,
  FiInfo, FiSend, FiPaperclip, FiSmile, FiMoreVertical,
  FiCheck, FiImage, FiVideo, FiFile, FiX
} from 'react-icons/fi'
import { useAuth } from '../../../hooks/useAuth'
import { useTheme } from '../../../hooks/useTheme'
import { useNavigate } from 'react-router-dom'
import DemoModeSwitcher from '../../../components/DemoModeSwitcher'
const TopNavbar = ({ toggleSidebar, isSidebarOpen, isMobile }) => {
  const { user, logout, isDemoMode } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)
  const [isMessagesOpen, setIsMessagesOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [messageInput, setMessageInput] = useState('')
  const [unreadCount, setUnreadCount] = useState(5)
  const [messageUnreadCount, setMessageUnreadCount] = useState(3)
  const [selectedChat, setSelectedChat] = useState(null)
  const [activeTab, setActiveTab] = useState('messages')
  
  const searchRef = useRef(null)
  const messagesRef = useRef(null)
  const notificationRef = useRef(null)
  const profileRef = useRef(null)

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false)
      }
      if (messagesRef.current && !messagesRef.current.contains(event.target)) {
        setIsMessagesOpen(false)
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationOpen(false)
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  // Messages Data
  const chats = [
    {
      id: 1,
      name: 'John Doe',
      avatar: 'JD',
      lastMessage: 'Hey, thanks for your help!',
      time: '5 min ago',
      unread: 2,
      online: true,
      messages: [
        { id: 1, sender: 'John Doe', text: 'Hello! I have a question about my order.', time: '10:30 AM', type: 'text' },
        { id: 2, sender: 'Me', text: 'Sure, what can I help you with?', time: '10:32 AM', type: 'text' },
        { id: 3, sender: 'John Doe', text: 'When will my order #12345 be delivered?', time: '10:33 AM', type: 'text' },
        { id: 4, sender: 'Me', text: 'Let me check that for you.', time: '10:35 AM', type: 'text' },
        { id: 5, sender: 'John Doe', text: 'Thanks for your help!', time: '10:40 AM', type: 'text' },
      ]
    },
    {
      id: 2,
      name: 'Jane Smith',
      avatar: 'JS',
      lastMessage: 'Can you send me the invoice?',
      time: '1 hour ago',
      unread: 1,
      online: false,
      messages: [
        { id: 1, sender: 'Jane Smith', text: 'Hi, I need a copy of my invoice.', time: '09:15 AM', type: 'text' },
        { id: 2, sender: 'Me', text: 'Sure, I\'ll send it right away.', time: '09:20 AM', type: 'text' },
        { id: 3, sender: 'Me', text: 'Here is your invoice #INV-001.pdf', time: '09:21 AM', type: 'file' },
        { id: 4, sender: 'Jane Smith', text: 'Can you send me the invoice?', time: '09:25 AM', type: 'text' },
      ]
    },
    {
      id: 3,
      name: 'Robert Johnson',
      avatar: 'RJ',
      lastMessage: 'The product is excellent!',
      time: '2 hours ago',
      unread: 0,
      online: true,
      messages: [
        { id: 1, sender: 'Robert Johnson', text: 'Just received my order!', time: '08:00 AM', type: 'text' },
        { id: 2, sender: 'Robert Johnson', text: 'The product is excellent!', time: '08:05 AM', type: 'text' },
        { id: 3, sender: 'Me', text: 'That\'s great to hear!', time: '08:10 AM', type: 'text' },
      ]
    },
    {
      id: 4,
      name: 'Emily Davis',
      avatar: 'ED',
      lastMessage: 'When is the next restock?',
      time: '3 hours ago',
      unread: 0,
      online: false,
      messages: [
        { id: 1, sender: 'Emily Davis', text: 'When is the next restock?', time: '07:30 AM', type: 'text' },
        { id: 2, sender: 'Me', text: 'We\'ll restock next week.', time: '07:35 AM', type: 'text' },
      ]
    },
    {
      id: 5,
      name: 'Michael Wilson',
      avatar: 'MW',
      lastMessage: 'Thanks for the discount!',
      time: '5 hours ago',
      unread: 0,
      online: true,
      messages: [
        { id: 1, sender: 'Michael Wilson', text: 'Thanks for the discount!', time: '06:00 AM', type: 'text' },
        { id: 2, sender: 'Me', text: 'You\'re welcome!', time: '06:05 AM', type: 'text' },
      ]
    },
  ]

  const notifications = [
    { 
      id: 1, 
      title: 'New Order #12345', 
      message: 'John Doe placed a new order worth $234.50',
      time: '5 min ago',
      read: false,
      type: 'order',
      icon: 'order',
      color: 'blue'
    },
    { 
      id: 2, 
      title: 'Low Stock Alert', 
      message: 'Product "Wireless Headphones" is running low (5 left)',
      time: '1 hour ago',
      read: false,
      type: 'stock',
      icon: 'stock',
      color: 'red'
    },
    { 
      id: 3, 
      title: 'New User Registration', 
      message: 'Jane Smith created a new account',
      time: '2 hours ago',
      read: false,
      type: 'user',
      icon: 'user',
      color: 'green'
    },
    { 
      id: 4, 
      title: 'Payment Received', 
      message: 'Payment of $567.80 received from Robert Johnson',
      time: '3 hours ago',
      read: true,
      type: 'payment',
      icon: 'payment',
      color: 'purple'
    },
    { 
      id: 5, 
      title: 'Delivery Update', 
      message: 'Order #12346 has been dispatched',
      time: '5 hours ago',
      read: true,
      type: 'delivery',
      icon: 'delivery',
      color: 'orange'
    },
  ]

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'order': return '🛒'
      case 'stock': return '⚠️'
      case 'user': return '👤'
      case 'payment': return '💳'
      case 'delivery': return '🚚'
      default: return '📬'
    }
  }

  const getNotificationColor = (type) => {
    switch(type) {
      case 'order': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
      case 'stock': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
      case 'user': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
      case 'payment': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
      case 'delivery': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-700/30 dark:text-gray-400'
    }
  }

  const handleSendMessage = () => {
    if (messageInput.trim() && selectedChat) {
      console.log('Sending message:', messageInput)
      setMessageInput('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const profileMenu = [
    { icon: FiUser, label: 'My Profile', path: '/admin/profile' },
    { icon: FiSettings, label: 'Account Settings', path: '/admin/settings' },
    { icon: FiLock, label: 'Change Password', path: '/admin/security' },
    { icon: FiClock, label: 'Activity History', path: '/admin/activity-logs' },
    { divider: true },
    { icon: FiLogOut, label: 'Logout', action: handleLogout },
  ]

  return (
    <header className="fixed top-0 right-0 left-0 z-40 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between px-4 h-16">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <FiMenu className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </motion.button>
          {isMobile && (
            <span className="text-lg font-bold text-gray-800 dark:text-white">
              StoreAdmin
            </span>
          )}
        </div>

        {/* Search Bar - Desktop */}
        <div className="flex-1 max-w-2xl mx-4 hidden md:block" ref={searchRef}>
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search orders, products, customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchOpen(true)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl border border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 transition-all duration-200 outline-none"
            />
            <AnimatePresence>
              {isSearchOpen && searchQuery && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
                >
                  <div className="p-2">
                    <div className="px-3 py-2 text-xs text-gray-500 dark:text-gray-400">Recent Searches</div>
                    <button className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-3">
                      <FiSearch className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">Wireless Headphones</span>
                    </button>
                    <button className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-3">
                      <FiSearch className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">Order #12345</span>
                    </button>
                    <button className="w-full text-left px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-3">
                      <FiSearch className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">John Doe</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Search Icon - Mobile */}
          <button 
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors md:hidden"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <FiSearch className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
          <DemoModeSwitcher />
          {/* Demo Mode Badge */}
          {isDemoMode && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-medium rounded-full"
            >
              <FiInfo className="w-3 h-3" />
              Demo Mode
            </motion.div>
          )}

          {/* Theme Toggle */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <FiSun className="w-5 h-5 text-yellow-400" />
            ) : (
              <FiMoon className="w-5 h-5 text-gray-600" />
            )}
          </motion.button>

          {/* Messages */}
          <div className="relative" ref={messagesRef}>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsMessagesOpen(!isMessagesOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative"
              aria-label="Messages"
            >
              <FiMessageCircle className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              {messageUnreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {messageUnreadCount}
                </span>
              )}
            </motion.button>

            {/* Messages Dropdown */}
            <AnimatePresence>
              {isMessagesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-96 sm:w-[420px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
                >
                  {/* Header */}
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white">Messages</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{messageUnreadCount} unread</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-sm text-blue-600 hover:underline">Mark all read</button>
                      <button 
                        onClick={() => setIsMessagesOpen(false)}
                        className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        <FiX className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex border-b border-gray-200 dark:border-gray-700">
                    <button
                      onClick={() => setActiveTab('messages')}
                      className={`flex-1 px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                        activeTab === 'messages'
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                      }`}
                    >
                      Recent Chats
                    </button>
                    <button
                      onClick={() => setActiveTab('chats')}
                      className={`flex-1 px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                        activeTab === 'chats'
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                      }`}
                    >
                      All Chats
                    </button>
                  </div>

                  {activeTab === 'messages' ? (
                    // Chat List
                    <div className="max-h-96 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700">
                      {chats.map((chat) => (
                        <motion.div
                          key={chat.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          onClick={() => setSelectedChat(chat)}
                          className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors ${
                            selectedChat?.id === chat.id ? 'bg-gray-50 dark:bg-gray-700/50' : ''
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="relative">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                                {chat.avatar}
                              </div>
                              {chat.online && (
                                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></span>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-start">
                                <p className="text-sm font-medium text-gray-800 dark:text-white truncate">
                                  {chat.name}
                                </p>
                                <span className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap ml-2">
                                  {chat.time}
                                </span>
                              </div>
                              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                {chat.lastMessage}
                              </p>
                            </div>
                            {chat.unread > 0 && (
                              <span className="w-5 h-5 bg-blue-500 text-white text-xs font-bold rounded-full flex items-center justify-center flex-shrink-0">
                                {chat.unread}
                              </span>
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    // All Chats View
                    <div className="max-h-96 overflow-y-auto p-4">
                      <div className="space-y-2">
                        <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                          <p className="text-sm text-gray-500 dark:text-gray-400 text-center">No archived chats</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Chat View */}
                  {selectedChat && (
                    <div className="border-t border-gray-200 dark:border-gray-700">
                      <div className="p-3 bg-gray-50 dark:bg-gray-700/50 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-xs">
                            {selectedChat.avatar}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-800 dark:text-white">{selectedChat.name}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {selectedChat.online ? 'Online' : 'Offline'}
                            </p>
                          </div>
                        </div>
                        <button className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">
                          <FiMoreVertical className="w-4 h-4 text-gray-500" />
                        </button>
                      </div>
                      <div className="max-h-48 overflow-y-auto p-4 space-y-3">
                        {selectedChat.messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex ${msg.sender === 'Me' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div className={`max-w-[70%] ${msg.sender === 'Me' ? 'order-2' : 'order-1'}`}>
                              <div className={`px-4 py-2 rounded-2xl ${
                                msg.sender === 'Me'
                                  ? 'bg-blue-500 text-white rounded-br-sm'
                                  : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white rounded-bl-sm'
                              }`}>
                                <p className="text-sm">{msg.text}</p>
                                {msg.type === 'file' && (
                                  <div className="flex items-center gap-1 mt-1 text-xs opacity-75">
                                    <FiFile className="w-3 h-3" />
                                    <span>Invoice.pdf</span>
                                  </div>
                                )}
                              </div>
                              <p className={`text-xs text-gray-500 dark:text-gray-400 mt-1 ${
                                msg.sender === 'Me' ? 'text-right' : 'text-left'
                              }`}>
                                {msg.time}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                      {/* Message Input */}
                      <div className="p-3 border-t border-gray-200 dark:border-gray-700 flex items-center gap-2">
                        <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                          <FiPaperclip className="w-4 h-4 text-gray-500" />
                        </button>
                        <button className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                          <FiImage className="w-4 h-4 text-gray-500" />
                        </button>
                        <input
                          type="text"
                          placeholder="Type a message..."
                          value={messageInput}
                          onChange={(e) => setMessageInput(e.target.value)}
                          onKeyPress={handleKeyPress}
                          className="flex-1 px-3 py-1.5 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        />
                        <button
                          onClick={handleSendMessage}
                          disabled={!messageInput.trim()}
                          className="p-1.5 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <FiSend className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Footer */}
                  <div className="p-3 border-t border-gray-200 dark:border-gray-700">
                    <button className="w-full text-center text-sm text-blue-600 hover:underline font-medium">
                      View all conversations
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Notifications */}
          <div className="relative" ref={notificationRef}>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative"
              aria-label="Notifications"
            >
              <FiBell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </motion.button>

            {/* Notification Dropdown */}
            <AnimatePresence>
              {isNotificationOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
                >
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white">Notifications</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{unreadCount} unread</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-sm text-blue-600 hover:underline">Mark all read</button>
                      <button 
                        onClick={() => setIsNotificationOpen(false)}
                        className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      >
                        <FiX className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  </div>
                  <div className="max-h-96 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700">
                    {notifications.map((notification) => (
                      <motion.div
                        key={notification.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors ${
                          !notification.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                        }`}
                      >
                        <div className="flex gap-3">
                          <div className={`p-2 rounded-lg ${getNotificationColor(notification.type)}`}>
                            <span className="text-lg">{getNotificationIcon(notification.type)}</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-800 dark:text-white">
                              {notification.title}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">
                              {notification.message}
                            </p>
                            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                              {notification.time}
                            </p>
                          </div>
                          {!notification.read && (
                            <div className="w-2 h-2 bg-blue-500 rounded-full mt-1 flex-shrink-0" />
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-gray-200 dark:border-gray-700">
                    <button className="w-full text-center text-sm text-blue-600 hover:underline font-medium">
                      View all notifications
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Profile"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                {user?.name?.charAt(0) || 'D'}
              </div>
              <FiChevronDown className="w-4 h-4 text-gray-600 dark:text-gray-300" />
            </motion.button>

            {/* Profile Dropdown Menu */}
            <AnimatePresence>
              {isProfileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
                >
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <p className="font-semibold text-gray-800 dark:text-white">{user?.name || 'Demo User'}</p>
                    <p className="text-sm text-gray-500">{user?.email || 'demo@store.com'}</p>
                    <p className="text-xs text-blue-600 mt-1 font-medium">Super Admin</p>
                    {isDemoMode && (
                      <p className="text-xs text-yellow-600 mt-1 font-medium">🔓 Demo Mode</p>
                    )}
                  </div>
                  <div className="py-2">
                    {profileMenu.map((item, index) => (
                      item.divider ? (
                        <div key={`divider-${index}`} className="border-t border-gray-200 dark:border-gray-700 my-1" />
                      ) : (
                        <motion.button
                          key={item.path || item.label}
                          whileHover={{ x: 4 }}
                          onClick={item.action || (() => {
                            navigate(item.path)
                            setIsProfileOpen(false)
                          })}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          <item.icon className="w-4 h-4" />
                          {item.label}
                          {item.label === 'Logout' && isDemoMode && (
                            <span className="ml-auto text-xs text-yellow-500">(Demo)</span>
                          )}
                        </motion.button>
                      )
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
          >
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl border border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-gray-600 transition-all duration-200 outline-none"
                autoFocus
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default TopNavbar