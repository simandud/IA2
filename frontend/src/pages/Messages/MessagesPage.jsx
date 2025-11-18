import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSend } from 'react-icons/fi';
import socketService from '../../services/socket';
import { authAPI } from '../../services/api';
import useAuthStore from '../../store/useAuthStore';

function MessagesPage() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [onlineUsers, setOnlineUsers] = useState([]);
  const currentUser = useAuthStore((state) => state.user);

  useEffect(() => {
    fetchUsers();
    setupSocketListeners();

    return () => {
      socketService.off('message:receive');
      socketService.off('messages:history');
      socketService.off('users:online');
    };
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await authAPI.getUsers();
      setUsers(response.data.filter((u) => u._id !== currentUser._id));
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const setupSocketListeners = () => {
    socketService.on('message:receive', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    socketService.on('messages:history', (history) => {
      setMessages(history);
    });

    socketService.on('users:online', (userIds) => {
      setOnlineUsers(userIds);
    });
  };

  const handleSelectUser = (user) => {
    setSelectedUser(user);
    socketService.getMessages(user._id);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUser) return;

    socketService.sendMessage(selectedUser._id, newMessage);
    setNewMessage('');
  };

  return (
    <div className="h-screen pt-16 flex">
      {/* Users List */}
      <div className="w-80 bg-gray-900 border-r border-gray-800 overflow-y-auto">
        <div className="p-4 border-b border-gray-800">
          <h2 className="text-xl font-bold text-white">Messages</h2>
        </div>

        <div className="p-2">
          {users.map((user) => (
            <button
              key={user._id}
              onClick={() => handleSelectUser(user)}
              className={`w-full p-4 flex items-center gap-3 rounded-lg transition-colors ${
                selectedUser?._id === user._id
                  ? 'bg-blue-500/20'
                  : 'hover:bg-gray-800'
              }`}
            >
              <div className="relative">
                <img
                  src={user.avatar || 'https://via.placeholder.com/40'}
                  alt={user.name}
                  className="w-12 h-12 rounded-full"
                />
                {onlineUsers.includes(user._id) && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900" />
                )}
              </div>
              <div className="flex-1 text-left">
                <p className="text-white font-semibold">{user.name}</p>
                <p className="text-gray-400 text-sm">{user.position || 'Employee'}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 flex flex-col">
        {selectedUser ? (
          <>
            {/* Header */}
            <div className="p-4 bg-gray-900 border-b border-gray-800 flex items-center gap-3">
              <img
                src={selectedUser.avatar || 'https://via.placeholder.com/40'}
                alt={selectedUser.name}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h3 className="text-white font-semibold">{selectedUser.name}</h3>
                <p className="text-gray-400 text-sm">
                  {onlineUsers.includes(selectedUser._id) ? 'Online' : 'Offline'}
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${
                    msg.sender._id === currentUser._id ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-md p-4 rounded-2xl ${
                      msg.sender._id === currentUser._id
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-800 text-white'
                    }`}
                  >
                    <p>{msg.content}</p>
                    <p className="text-xs opacity-60 mt-1">
                      {new Date(msg.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-4 bg-gray-900 border-t border-gray-800">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 input-field"
                />
                <button type="submit" className="btn-primary px-6">
                  <FiSend />
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-gray-400">Select a user to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MessagesPage;
