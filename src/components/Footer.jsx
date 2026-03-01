export default function Footer() {
    return (
        <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-auto py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
                <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent mb-4">
                    ShopSphere
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6 max-w-md">
                    Your one-stop destination for modern, premium, and quality products. Experience the blend of style and substance.
                </p>
                <div className="flex space-x-6 text-sm text-gray-500 dark:text-gray-400">
                    <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-blue-600 transition-colors">Contact Us</a>
                </div>
                <p className="mt-8 text-xs text-gray-400 dark:text-gray-500">
                    © {new Date().getFullYear()} ShopSphere. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
