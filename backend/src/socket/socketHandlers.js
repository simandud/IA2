import Message from '../models/Message.js';
import jwt from 'jsonwebtoken';

const users = new Map(); // userId -> socketId

export const initializeSocket = (io) => {
  // Authentication middleware for Socket.io
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;

    if (!token) {
      return next(new Error('Authentication error'));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      next();
    } catch (error) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.userId}`);

    // Store user connection
    users.set(socket.userId, socket.id);

    // Emit online users
    io.emit('users:online', Array.from(users.keys()));

    // Join user's personal room
    socket.join(socket.userId);

    // Handle private messages
    socket.on('message:send', async (data) => {
      try {
        const { recipientId, content, attachments } = data;

        // Save message to database
        const message = await Message.create({
          sender: socket.userId,
          recipient: recipientId,
          content,
          attachments: attachments || []
        });

        // Populate sender info
        await message.populate('sender', 'name avatar');

        // Emit to recipient if online
        const recipientSocketId = users.get(recipientId);
        if (recipientSocketId) {
          io.to(recipientSocketId).emit('message:receive', message);
        }

        // Emit back to sender for confirmation
        socket.emit('message:sent', message);
      } catch (error) {
        console.error('Message send error:', error);
        socket.emit('message:error', { error: error.message });
      }
    });

    // Handle typing indicators
    socket.on('typing:start', (data) => {
      const { recipientId } = data;
      const recipientSocketId = users.get(recipientId);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('typing:start', {
          userId: socket.userId
        });
      }
    });

    socket.on('typing:stop', (data) => {
      const { recipientId } = data;
      const recipientSocketId = users.get(recipientId);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('typing:stop', {
          userId: socket.userId
        });
      }
    });

    // Handle message read status
    socket.on('message:read', async (data) => {
      try {
        const { messageId } = data;
        const message = await Message.findById(messageId);

        if (message && message.recipient.toString() === socket.userId) {
          message.isRead = true;
          message.readAt = Date.now();
          await message.save();

          // Notify sender
          const senderSocketId = users.get(message.sender.toString());
          if (senderSocketId) {
            io.to(senderSocketId).emit('message:read', { messageId });
          }
        }
      } catch (error) {
        console.error('Message read error:', error);
      }
    });

    // Handle get conversation history
    socket.on('messages:get', async (data) => {
      try {
        const { otherUserId, limit = 50 } = data;

        const messages = await Message.find({
          $or: [
            { sender: socket.userId, recipient: otherUserId },
            { sender: otherUserId, recipient: socket.userId }
          ]
        })
          .sort({ createdAt: -1 })
          .limit(limit)
          .populate('sender', 'name avatar')
          .populate('recipient', 'name avatar');

        socket.emit('messages:history', messages.reverse());
      } catch (error) {
        console.error('Get messages error:', error);
        socket.emit('messages:error', { error: error.message });
      }
    });

    // Handle notifications
    socket.on('notification:send', (data) => {
      const { recipientId, notification } = data;
      const recipientSocketId = users.get(recipientId);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('notification:receive', notification);
      }
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.userId}`);
      users.delete(socket.userId);
      io.emit('users:online', Array.from(users.keys()));
    });
  });

  return io;
};

export default initializeSocket;
