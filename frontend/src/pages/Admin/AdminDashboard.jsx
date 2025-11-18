import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiShoppingBag, FiTrendingUp, FiDollarSign } from 'react-icons/fi';
import { authAPI, productAPI, orderAPI } from '../../services/api';

function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
    revenue: 0
  });
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [usersRes, productsRes, ordersRes] = await Promise.all([
        authAPI.getUsers(),
        productAPI.getAll(),
        orderAPI.getAll()
      ]);

      setUsers(usersRes.data);
      setOrders(ordersRes.data);

      const revenue = ordersRes.data.reduce((sum, order) => sum + order.totalPrice, 0);

      setStats({
        users: usersRes.data.length,
        products: productsRes.data.data.length,
        orders: ordersRes.data.length,
        revenue
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const statCards = [
    { icon: FiUsers, label: 'Total Users', value: stats.users, color: 'from-blue-500 to-purple-600' },
    { icon: FiShoppingBag, label: 'Total Products', value: stats.products, color: 'from-green-500 to-teal-600' },
    { icon: FiTrendingUp, label: 'Total Orders', value: stats.orders, color: 'from-orange-500 to-red-600' },
    { icon: FiDollarSign, label: 'Revenue', value: `$${stats.revenue.toFixed(2)}`, color: 'from-yellow-500 to-orange-600' }
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Admin Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`card p-6 bg-gradient-to-br ${stat.color}`}
            >
              <stat.icon className="text-4xl text-white mb-4" />
              <h3 className="text-white text-lg mb-2">{stat.label}</h3>
              <p className="text-3xl font-bold text-white">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Recent Users */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Recent Users</h2>
            <div className="space-y-4">
              {users.slice(0, 5).map((user) => (
                <div key={user._id} className="flex items-center gap-4 p-4 bg-gray-800 rounded-lg">
                  <img
                    src={user.avatar || 'https://via.placeholder.com/40'}
                    alt={user.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div className="flex-1">
                    <p className="text-white font-semibold">{user.name}</p>
                    <p className="text-gray-400 text-sm">{user.email}</p>
                  </div>
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs">
                    {user.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Orders */}
          <div className="card p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Recent Orders</h2>
            <div className="space-y-4">
              {orders.slice(0, 5).map((order) => (
                <div key={order._id} className="p-4 bg-gray-800 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-white font-semibold">Order #{order._id.slice(-6)}</p>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      order.status === 'delivered' ? 'bg-green-500/20 text-green-400' :
                      order.status === 'shipped' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm">{order.user?.name}</p>
                  <p className="text-white font-bold mt-2">${order.totalPrice.toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
