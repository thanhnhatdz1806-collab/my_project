import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-slate-300 py-12 border-t border-slate-800 mt-auto">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-between gap-8">
          <div className="w-full lg:w-1/3">
            <Link className="flex items-center tracking-wide no-underline hover:no-underline font-extrabold text-white text-2xl gap-2 mb-4" href="/shop">
              <i className="fa-solid fa-car-side text-blue-500"></i>
              NHAT<span className="text-blue-500">STORE</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              The premium destination for buying your next dream car. We offer a wide selection of luxury, sports, and family vehicles with top-tier customer service.
            </p>
          </div>

          <div className="w-full lg:w-1/4">
            <h3 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/shop/cars" className="hover:text-blue-400 transition-colors">All Cars</Link></li>
              <li><Link href="/shop/brands" className="hover:text-blue-400 transition-colors">Our Brands</Link></li>
              <li><Link href="/shop/financing" className="hover:text-blue-400 transition-colors">Financing</Link></li>
              <li><Link href="/shop/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div className="w-full lg:w-1/4">
            <h3 className="font-bold text-white mb-4 uppercase tracking-wider text-sm">Connect With Us</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-400 hover:text-white transition-all">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-pink-600 hover:text-white transition-all">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} AutoStore Inc. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}