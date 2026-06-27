import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  messages: [],
  loading: false,
  error: null,
  unreadCount: 0,
  isTyping: false,
  onlineStatus: false
}

const adminChatSlice = createSlice({
  name: 'adminChat',
  initialState,
  reducers: {
    setMessages: (state, action) => {
      state.messages = action.payload
    },
    addMessage: (state, action) => {
      state.messages.push(action.payload)
      if (action.payload.sender === 'super_admin' && !action.payload.read) {
        state.unreadCount += 1
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
    setTyping: (state, action) => {
      state.isTyping = action.payload
    },
    setOnlineStatus: (state, action) => {
      state.onlineStatus = action.payload
    },
    markAsRead: (state, action) => {
      const message = state.messages.find(m => m.id === action.payload)
      if (message) {
        message.read = true
        state.unreadCount = Math.max(0, state.unreadCount - 1)
      }
    },
    markAllAsRead: (state) => {
      state.messages.forEach(m => {
        if (m.sender === 'super_admin') {
          m.read = true
        }
      })
      state.unreadCount = 0
    }
  }
})

export const { 
  setMessages, 
  addMessage, 
  setLoading, 
  setError, 
  setTyping, 
  setOnlineStatus,
  markAsRead,
  markAllAsRead
} = adminChatSlice.actions

export default adminChatSlice.reducer