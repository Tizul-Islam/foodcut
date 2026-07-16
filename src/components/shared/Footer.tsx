import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-gray-400 py-16 border-t border-white/5">
      <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Section */}
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-500 to-red-600" />
            <span className="text-xl font-bold text-white">
              PHOENIX <span className="text-red-500 font-normal">Restaurant</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed">
            Authenticity starts with quality. We source the finest ingredients, combining fresh local produce with imported spices to achieve true Chinese flavor profiles.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            {["Order Online", "Menu", "About Us", "Location"].map((link) => (
              <li key={link}>
                <Link href="#" className="hover:text-red-500 transition-colors">
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Business Hours */}
        <div>
          <h4 className="text-white font-semibold mb-6">Business Hours</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-between">
              <span>Mon - Fri:</span>
              <span className="text-white">10:00 AM - 10:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sat - Sun:</span>
              <span className="text-white">10:00 AM - 11:00 PM</span>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-semibold mb-6">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-red-500 shrink-0" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-red-500 shrink-0" />
              <span>hello@phoenixrestaurant.com</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-red-500 shrink-0" />
              <span>123 Culinary Ave, Toronto, ON, Canada</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs">
        <p>&copy; {new Date().getFullYear()} PHOENIX Restaurant. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <Link href="#" className="hover:text-white">Privacy Policy</Link>
          <Link href="#" className="hover:text-white">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
