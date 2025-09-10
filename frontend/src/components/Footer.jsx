import React from "react";
// import CountryFlag from "react-emoji-flag";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-8 py-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white text-xl font-semibold mb-4">GO-MAKKAH</h3>
          <p className="text-sm leading-relaxed">
            Comprendre, Choisir et Réussir votre Pèlerinage..
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Resources</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-white transition">
                Blog
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                FAQs
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Support
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Get in Touch</h4>
          <p className="text-sm">32 avenue Pierre 5emarde, 94200</p>
          <p className="text-sm">01 49 87 70 21</p>
          <p className="text-sm">info@gomakkah.com</p>
          <div className="flex space-x-4 mt-4">
            <a href="#" className="hover:text-white transition">
              🇹🇳
            </a>
            <a href="#" className="hover:text-white transition">
              🇸🇦
            </a>
            <a href="#" className="hover:text-white transition">
              🇩🇿
            </a>
            <a href="#" className="hover:text-white transition">
              {/* <CountryFlag countryCode="US" title="United States" /> */}
            </a>
            <a href="#" className="hover:text-white transition">
              🇫🇷
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} GO-MAKKAH. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
