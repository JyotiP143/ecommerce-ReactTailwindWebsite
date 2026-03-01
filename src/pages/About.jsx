import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';

export default function About() {
    return (
        <PageTransition>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 overflow-hidden">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
                            Redefining Your <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-500">
                                Shopping Experience
                            </span>
                        </h1>
                        <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                            At ShopSphere, we believe in connecting people with the best products the world has to offer.
                            Our journey started with a simple vision: to create a curated marketplace where quality, aesthetics,
                            and value converge perfectly.
                        </p>
                        <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
                            We carefully select every item in our catalog to ensure it meets our rigid standards for
                            craftsmanship and design, all while keeping prices incredibly competitive.
                        </p>

                        <div className="flex gap-4">
                            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl flex-1 text-center shadow-sm">
                                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-1">10k+</div>
                                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium tracking-wide border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">Happy Customers</div>
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl flex-1 text-center shadow-sm">
                                <div className="text-3xl font-bold text-indigo-500 dark:text-indigo-400 mb-1">4.9/5</div>
                                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium tracking-wide border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">Average Rating</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mt-12 lg:mt-0 relative"
                    >
                        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
                            <img
                                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1200"
                                alt="Our store"
                                className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
                            <div className="absolute bottom-8 left-8 right-8">
                                <p className="text-white text-xl font-medium tracking-wide">
                                    "Quality is not an act, it is a habit."
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </PageTransition>
    );
}
