export function Footer() {
    return (
        <footer id="about" className="bg-gradient-to-r from-red-600 to-red-500 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <p className="text-sm">
                    &copy; {new Date().getFullYear()} TastyBites. All rights reserved.
                </p>
                <div className="mt-4 flex justify-center gap-6">
                    <a href="#" className="hover:text-red-100">Privacy Policy</a>
                    <a href="#" className="hover:text-red-100">Terms of Service</a>
                    <a href="#" className="hover:text-red-100">Contact Us</a>
                </div>
            </div>
        </footer>
    );
}
