import { motion } from 'framer-motion';

export default function Loader() {
    return (
        <div className="flex justify-center items-center py-20">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="w-12 h-12 border-4 border-gray-200 dark:border-gray-800 border-t-blue-600 dark:border-t-blue-500 rounded-full"
            />
        </div>
    );
}
