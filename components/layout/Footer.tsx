import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">SHEIN</h3>
            <p className="text-gray-300 text-sm mb-4">
              Your one-stop shop for the latest fashion trends at affordable prices.
              Now with AI-powered virtual try-on!
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="hover:text-secondary transition-colors">
                <Facebook size={20} />
              </Link>
              <Link href="#" className="hover:text-secondary transition-colors">
                <Instagram size={20} />
              </Link>
              <Link href="#" className="hover:text-secondary transition-colors">
                <Twitter size={20} />
              </Link>
              <Link href="#" className="hover:text-secondary transition-colors">
                <Youtube size={20} />
              </Link>
            </div>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/help/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/help/shipping" className="hover:text-white transition-colors">Shipping Info</Link></li>
              <li><Link href="/help/returns" className="hover:text-white transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="/help/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/help/size-guide" className="hover:text-white transition-colors">Size Guide</Link></li>
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h4 className="font-semibold mb-4">About Us</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="/sustainability" className="hover:text-white transition-colors">Sustainability</Link></li>
              <li><Link href="/press" className="hover:text-white transition-colors">Press</Link></li>
              <li><Link href="/affiliates" className="hover:text-white transition-colors">Affiliate Program</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link></li>
              <li><Link href="/accessibility" className="hover:text-white transition-colors">Accessibility</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-300">
          <p>&copy; {new Date().getFullYear()} SHEIN. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
