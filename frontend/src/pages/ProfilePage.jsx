import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiEdit2, FiSave } from 'react-icons/fi';
import useAuthStore from '../store/useAuthStore';
import { authAPI } from '../services/api';

function ProfilePage() {
  const { user, updateUser } = useAuthStore();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || '',
    position: user?.position || '',
    department: user?.department || '',
    phone: user?.phone || ''
  });

  const handleSave = async () => {
    try {
      const response = await authAPI.updateProfile(formData);
      updateUser(response.data);
      setEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-8"
        >
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div className="flex items-center gap-6">
              <img
                src={user?.avatar || 'https://via.placeholder.com/100'}
                alt={user?.name}
                className="w-24 h-24 rounded-full border-4 border-blue-500"
              />
              <div>
                <h1 className="text-3xl font-bold text-white">{user?.name}</h1>
                <p className="text-gray-400">{user?.position || 'Employee'}</p>
                <span className="inline-block mt-2 px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">
                  {user?.role}
                </span>
              </div>
            </div>

            <button
              onClick={() => editing ? handleSave() : setEditing(true)}
              className="btn-primary flex items-center gap-2"
            >
              {editing ? <><FiSave /> Save</> : <><FiEdit2 /> Edit</>}
            </button>
          </div>

          {/* Profile Info */}
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                {editing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-field"
                  />
                ) : (
                  <p className="text-white">{user?.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                {editing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-field"
                  />
                ) : (
                  <p className="text-white">{user?.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Position</label>
                {editing ? (
                  <input
                    type="text"
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="input-field"
                  />
                ) : (
                  <p className="text-white">{user?.position || 'Not set'}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Department</label>
                {editing ? (
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="input-field"
                  />
                ) : (
                  <p className="text-white">{user?.department || 'Not set'}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Phone</label>
                {editing ? (
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="input-field"
                  />
                ) : (
                  <p className="text-white">{user?.phone || 'Not set'}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Bio</label>
              {editing ? (
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="input-field resize-none"
                  rows="4"
                />
              ) : (
                <p className="text-white">{user?.bio || 'No bio yet'}</p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ProfilePage;
