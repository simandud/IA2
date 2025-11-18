import { motion } from 'framer-motion';
import { FiShoppingCart, FiEye } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import useCartStore from '../../store/useCartStore';

function ProductCard({ product }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product);
  };

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="card-3d bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-all duration-300"
    >
      <Link to={`/shop/product/${product._id}`}>
        {/* Image/3D Preview */}
        <div className="relative h-64 bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center">
          {product.images && product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-6xl">🎨</div>
          )}

          {/* Category badge */}
          <div className="absolute top-3 left-3 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs text-white">
            {product.category}
          </div>

          {/* Featured badge */}
          {product.featured && (
            <div className="absolute top-3 right-3 px-3 py-1 bg-yellow-500 rounded-full text-xs text-black font-semibold">
              Featured
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-xl font-semibold text-white mb-2 line-clamp-1">
            {product.name}
          </h3>

          <p className="text-gray-400 text-sm mb-4 line-clamp-2">
            {product.description}
          </p>

          {/* Specifications */}
          {product.specifications && (
            <div className="flex gap-2 mb-4 text-xs text-gray-500">
              {product.specifications.material && (
                <span className="px-2 py-1 bg-gray-800 rounded">
                  {product.specifications.material}
                </span>
              )}
              {product.specifications.dimensions && (
                <span className="px-2 py-1 bg-gray-800 rounded">
                  {product.specifications.dimensions.width}x
                  {product.specifications.dimensions.height}
                  {product.specifications.dimensions.unit}
                </span>
              )}
            </div>
          )}

          {/* Price and actions */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-white">
                ${product.price.toFixed(2)}
              </p>
              <p className="text-xs text-gray-500">
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </p>
            </div>

            <div className="flex gap-2">
              <Link
                to={`/shop/product/${product._id}`}
                className="p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              >
                <FiEye className="text-white" />
              </Link>

              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:shadow-lg rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiShoppingCart className="text-white" />
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default ProductCard;
