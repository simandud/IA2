import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiArrowLeft } from 'react-icons/fi';
import ProductViewer3D from '../components/3D/ProductViewer3D';
import { productAPI } from '../services/api';
import useCartStore from '../store/useCartStore';

function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await productAPI.getById(id);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addItem(product, quantity);
    alert('Added to cart!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white">Product not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <FiArrowLeft />
          Back to Shop
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* 3D Viewer */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="h-[600px] rounded-2xl overflow-hidden"
          >
            <ProductViewer3D product={product} className="w-full h-full" />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <div className="inline-block px-3 py-1 bg-blue-500/20 rounded-full text-blue-400 text-sm mb-4">
                {product.category}
              </div>
              <h1 className="text-4xl font-bold text-white mb-4">{product.name}</h1>
              <p className="text-2xl font-bold text-blue-400 mb-6">
                ${product.price.toFixed(2)}
              </p>
            </div>

            <div className="border-t border-gray-700 pt-6">
              <h2 className="text-xl font-semibold text-white mb-3">Description</h2>
              <p className="text-gray-400">{product.description}</p>
            </div>

            {product.specifications && (
              <div className="border-t border-gray-700 pt-6">
                <h2 className="text-xl font-semibold text-white mb-3">Specifications</h2>
                <div className="grid grid-cols-2 gap-4">
                  {product.specifications.material && (
                    <div>
                      <p className="text-gray-500 text-sm">Material</p>
                      <p className="text-white">{product.specifications.material}</p>
                    </div>
                  )}
                  {product.specifications.dimensions && (
                    <div>
                      <p className="text-gray-500 text-sm">Dimensions</p>
                      <p className="text-white">
                        {product.specifications.dimensions.width}x
                        {product.specifications.dimensions.height}x
                        {product.specifications.dimensions.depth}
                        {product.specifications.dimensions.unit}
                      </p>
                    </div>
                  )}
                  {product.specifications.printTime && (
                    <div>
                      <p className="text-gray-500 text-sm">Print Time</p>
                      <p className="text-white">{product.specifications.printTime}</p>
                    </div>
                  )}
                  {product.specifications.layerHeight && (
                    <div>
                      <p className="text-gray-500 text-sm">Layer Height</p>
                      <p className="text-white">{product.specifications.layerHeight}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="border-t border-gray-700 pt-6">
              <div className="flex items-center gap-4 mb-6">
                <label className="text-white font-semibold">Quantity:</label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-colors"
                  >
                    -
                  </button>
                  <span className="text-white text-lg w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-colors"
                  >
                    +
                  </button>
                </div>
                <p className="text-gray-400 text-sm">
                  {product.stock} available
                </p>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FiShoppingCart />
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
