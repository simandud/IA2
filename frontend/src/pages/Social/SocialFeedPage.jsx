import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiMessageCircle, FiSend } from 'react-icons/fi';
import { postAPI } from '../../services/api';
import useAuthStore from '../../store/useAuthStore';

function SocialFeedPage() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [loading, setLoading] = useState(true);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await postAPI.getAll();
      setPosts(response.data.posts);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    try {
      await postAPI.create({ content: newPost });
      setNewPost('');
      fetchPosts();
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  const handleLike = async (postId) => {
    try {
      await postAPI.like(postId);
      fetchPosts();
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Social Feed</h1>

        {/* Create Post */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6 mb-8"
        >
          <form onSubmit={handleCreatePost}>
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 resize-none"
              rows="3"
            />
            <div className="mt-4 flex justify-end">
              <button type="submit" className="btn-primary flex items-center gap-2">
                <FiSend />
                Post
              </button>
            </div>
          </form>
        </motion.div>

        {/* Posts */}
        <div className="space-y-6">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="loading-spinner"></div>
            </div>
          ) : posts.length > 0 ? (
            posts.map((post) => (
              <motion.div
                key={post._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card p-6"
              >
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={post.author?.avatar || 'https://via.placeholder.com/40'}
                    alt={post.author?.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-semibold">{post.author?.name}</h3>
                    <p className="text-gray-400 text-sm">
                      {post.author?.position || 'Employee'}
                    </p>
                  </div>
                  <span className="text-gray-500 text-sm">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <p className="text-gray-300 mb-4">{post.content}</p>

                {post.tags && post.tags.length > 0 && (
                  <div className="flex gap-2 mb-4">
                    {post.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-6 pt-4 border-t border-gray-700">
                  <button
                    onClick={() => handleLike(post._id)}
                    className={`flex items-center gap-2 transition-colors ${
                      post.likes?.includes(user?._id)
                        ? 'text-red-500'
                        : 'text-gray-400 hover:text-red-500'
                    }`}
                  >
                    <FiHeart className={post.likes?.includes(user?._id) ? 'fill-current' : ''} />
                    <span>{post.likes?.length || 0}</span>
                  </button>

                  <button className="flex items-center gap-2 text-gray-400 hover:text-blue-500 transition-colors">
                    <FiMessageCircle />
                    <span>{post.comments?.length || 0}</span>
                  </button>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400">No posts yet. Be the first to share!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SocialFeedPage;
