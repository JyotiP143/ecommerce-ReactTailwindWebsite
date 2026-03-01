import { motion } from 'framer-motion';
import { Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    const isWished = isInWishlist(product.id);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
            className="group flex flex-col bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-700/50 shadow-sm hover:shadow-xl transition-all duration-300"
        >
            <div className="relative aspect-[4/3] overflow-hidden bg-white p-6 flex items-center justify-center">
                <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    src={product.image}
                    alt={product.title}
                    className="object-contain w-full h-full mix-blend-multiply"
                />

                {/* Wishlist Button (Absolute) */}
                <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-4 right-4 p-2.5 rounded-full bg-white/80 backdrop-blur-sm border border-gray-100 shadow-sm hover:bg-white inset-auto transition-transform active:scale-95"
                    aria-label="Toggle Wishlist"
                >
                    <Heart
                        className={`w-5 h-5 transition-colors ${isWished ? 'fill-rose-500 text-rose-500' : 'text-gray-400 hover:text-rose-500'
                            }`}
                    />
                </button>

                {/* Categories tag */}
                <span className="absolute top-4 left-4 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-600 bg-gray-100/80 backdrop-blur-sm rounded-md">
                    {product.category}
                </span>
            </div>

            <div className="flex flex-col flex-grow p-5">
                <div className="flex justify-between items-start mb-2 gap-2">
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-lg leading-tight line-clamp-2" title={product.title}>
                        {product.title}
                    </h3>
                </div>

                {/* Rating simple mock (can integrate real rating if API has it) */}
                <div className="flex items-center space-x-1 mb-4">
                    <span className="text-yellow-400 text-sm">★</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                        {product.rating?.rate || '4.5'}
                        <span className="text-gray-400 dark:text-gray-500 ml-1 font-normal">
                            ({product.rating?.count || 0})
                        </span>
                    </span>
                </div>

                <div className="mt-auto flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900 dark:text-white">
                        ${product.price.toFixed(2)}
                    </span>
                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={() => addToCart(product)}
                        className="flex items-center justify-center p-2.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-blue-600 dark:hover:bg-blue-500 hover:text-white transition-colors duration-300"
                        aria-label="Add to Cart"
                    >
                        <ShoppingCart className="w-5 h-5" />
                    </motion.button>
                </div>
            </div>
        </motion.div>
    );
}
