import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import ProductCard from '../components/ProductCard';
import { useWishlist } from '../context/WishlistContext';

export default function Wishlist() {
    const { wishlist } = useWishlist();

    return (
        <PageTransition>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-extrabold text-gray-900 dark:text-white mb-10 flex items-center space-x-3"
                >
                    <span>Your</span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500">
                        Wishlist
                    </span>
                    <Heart className="w-8 h-8 text-pink-500 fill-pink-500 hidden sm:block" />
                </motion.h1>

                {wishlist.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm"
                    >
                        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-rose-50 dark:bg-rose-900/30 text-rose-500 mb-6">
                            <Heart className="w-10 h-10" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Your wishlist is empty</h2>
                        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">
                            Save items you love to your wishlist. Review them anytime and easily move them to your cart.
                        </p>
                        <Link
                            to="/"
                            className="inline-flex items-center space-x-2 bg-gradient-to-r from-gray-900 to-gray-800 hover:from-black hover:to-gray-900 dark:from-white dark:to-gray-200 dark:hover:from-gray-100 dark:hover:to-white text-white dark:text-gray-900 font-medium py-3 px-8 rounded-xl transition-all shadow-md"
                        >
                            <ShoppingBag className="w-4 h-4" />
                            <span>Explore Products</span>
                        </Link>
                    </motion.div>
                ) : (
                    <motion.div
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
                    >
                        <AnimatePresence>
                            {wishlist.map((product) => (
                                <motion.div
                                    key={product.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <ProductCard product={product} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </PageTransition>
    );
}
