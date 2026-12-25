import { io } from 'socket.io-client'
import { BASE_URL } from '../utils/constant'
import { useAuthStore } from '../app/store/authStore'

let socket = null

export const connectSocket = () => {
  if (!socket) {
    socket = io(BASE_URL, {
      transports: ['websocket'],
      withCredentials: true,
      auth: (cb) => cb({ token: useAuthStore.getState().token }),
      forceNew: true, // ✅ add here
    })
  }
  return socket
}

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export const getSocket = () => socket