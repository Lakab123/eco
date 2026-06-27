import ChatWithSuperAdmin from '../components/Chat/ChatWithSuperAdmin'

const Chat = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
          Live Chat
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Real-time communication with Super Admin</p>
      </div>

      {/* Chat Component */}
      <div className="max-w-4xl mx-auto">
        <ChatWithSuperAdmin />
      </div>
    </div>
  )
}

export default Chat