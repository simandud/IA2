import { io } from 'socket.io-client';
import useAuthStore from '../store/useAuthStore';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

class SocketService {
  constructor() {
    this.socket = null;
    this.connected = false;
  }

  connect() {
    const token = useAuthStore.getState().token;

    if (!token) {
      console.warn('No token available, cannot connect to socket');
      return;
    }

    if (this.socket?.connected) {
      console.log('Socket already connected');
      return;
    }

    this.socket = io(SOCKET_URL, {
      auth: { token }
    });

    this.socket.on('connect', () => {
      console.log('Socket connected');
      this.connected = true;
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected');
      this.connected = false;
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.connected = false;
    }
  }

  emit(event, data) {
    if (this.socket && this.connected) {
      this.socket.emit(event, data);
    } else {
      console.warn('Socket not connected');
    }
  }

  on(event, callback) {
    if (this.socket) {
      this.socket.on(event, callback);
    }
  }

  off(event, callback) {
    if (this.socket) {
      this.socket.off(event, callback);
    }
  }

  // Message methods
  sendMessage(recipientId, content, attachments = []) {
    this.emit('message:send', { recipientId, content, attachments });
  }

  getMessages(otherUserId, limit = 50) {
    this.emit('messages:get', { otherUserId, limit });
  }

  markAsRead(messageId) {
    this.emit('message:read', { messageId });
  }

  startTyping(recipientId) {
    this.emit('typing:start', { recipientId });
  }

  stopTyping(recipientId) {
    this.emit('typing:stop', { recipientId });
  }

  // Notification methods
  sendNotification(recipientId, notification) {
    this.emit('notification:send', { recipientId, notification });
  }
}

const socketService = new SocketService();

export default socketService;
