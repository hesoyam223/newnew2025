export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <img src="/src/assets/0b13b23d-90e3-4318-9d09-25d66b90c7c2.png" alt="H2 Logo" className="h-8" />
            <span className="text-lg font-semibold">H2 Digital Systems Ltd</span>
          </div>

          <div className="text-center md:text-right space-y-2">
            <p className="text-gray-400 text-sm">
              71-75 Shelton Street<br />
              Covent Garden<br />
              London<br />
              WC2H 9JQ
            </p>
            <p className="text-gray-400">
              <a href="mailto:h2digitalsystemsltd@gmail.com" className="hover:text-white transition-colors">
                h2digitalsystemsltd@gmail.com
              </a>
            </p>
            <p className="text-gray-500 text-sm mt-4">
              © {currentYear} H2 Digital Systems Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
