import Link from 'next/link'
import Image from 'next/image'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Logo and Description */}
        <div className="mb-16">
          <div className="flex items-center mb-6">
            <div className="text-3xl font-bold">Ethicraft</div>
          </div>
          <div className="max-w-md">
            <p className="text-gray-400 mb-2">Ethicraft was established in 2016</p>
            <p className="text-gray-400">for one thing: Revolution.</p>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Products */}
          <div>
            <h3 className="font-semibold text-white mb-6">Products</h3>
            <nav className="space-y-4">
              <Link href="/pricing" className="block text-gray-400 hover:text-white transition-colors">
                Pricing
              </Link>
              <Link href="/products" className="block text-gray-400 hover:text-white transition-colors">
                Products Overview
              </Link>
              <Link href="/groqcloud" className="block text-gray-400 hover:text-white transition-colors">
                GroqCloud™ Platform
              </Link>
              <Link href="/groqrack" className="block text-gray-400 hover:text-white transition-colors">
                GroqRack™ Cluster
              </Link>
            </nav>
          </div>

          {/* Enterprise */}
          <div>
            <h3 className="font-semibold text-white mb-6">Enterprise</h3>
            <nav className="space-y-4">
              <Link href="/enterprise" className="block text-gray-400 hover:text-white transition-colors">
                Enterprise Access
              </Link>
            </nav>
          </div>

          {/* Developers */}
          <div>
            <h3 className="font-semibold text-white mb-6">Developers</h3>
            <nav className="space-y-4">
              <Link href="/api" className="block text-gray-400 hover:text-white transition-colors">
                Free API Key
              </Link>
              <Link href="/start" className="block text-gray-400 hover:text-white transition-colors">
                Start Building
              </Link>
              <Link href="/libraries" className="block text-gray-400 hover:text-white transition-colors">
                Libraries
              </Link>
              <Link href="/demos" className="block text-gray-400 hover:text-white transition-colors">
                Demos
              </Link>
            </nav>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-white mb-6">Resources</h3>
            <nav className="space-y-4">
              <Link href="/blog" className="block text-gray-400 hover:text-white transition-colors">
                Blog
              </Link>
              <Link href="/case-studies" className="block text-gray-400 hover:text-white transition-colors">
                Case Studies
              </Link>
              <Link href="/news" className="block text-gray-400 hover:text-white transition-colors">
                News
              </Link>
              <Link href="/videos" className="block text-gray-400 hover:text-white transition-colors">
                Videos
              </Link>
              <Link href="/whitepapers" className="block text-gray-400 hover:text-white transition-colors">
                Whitepapers
              </Link>
            </nav>
          </div>

          {/* About */}
          <div>
            <h3 className="font-semibold text-white mb-6">About</h3>
            <nav className="space-y-4">
              <Link href="/about" className="block text-gray-400 hover:text-white transition-colors">
                About Ethicraft
              </Link>
              <Link href="/announcements" className="block text-gray-400 hover:text-white transition-colors">
                Announcements
              </Link>
              <Link href="/team" className="block text-gray-400 hover:text-white transition-colors">
                Team
              </Link>
              <Link href="/careers" className="block text-gray-400 hover:text-white transition-colors">
                Careers
              </Link>
              <Link href="/news" className="block text-gray-400 hover:text-white transition-colors">
                News
              </Link>
              <Link href="/contact" className="block text-gray-400 hover:text-white transition-colors">
                Contact Us
              </Link>
            </nav>
          </div>

          {/* Terms & Policies */}
          <div>
            <h3 className="font-semibold text-white mb-6">Terms & Policies</h3>
            <nav className="space-y-4">
              <Link href="/privacy" className="block text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/trust" className="block text-gray-400 hover:text-white transition-colors">
                Trust Center
              </Link>
              <Link href="/terms" className="block text-gray-400 hover:text-white transition-colors">
                Terms of Use
              </Link>
              <Link href="/groqcloud-terms" className="block text-gray-400 hover:text-white transition-colors">
                
              </Link>
              <Link href="/security" className="block text-gray-400 hover:text-white transition-colors">
                Security
              </Link>
              <Link href="/trademark" className="block text-gray-400 hover:text-white transition-colors">
                Trademark Policy
              </Link>
              <Link href="/cookies" className="block text-gray-400 hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Copyright */}
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <p className="text-gray-400 text-sm">
                © 2025 Ethicarft, Inc., All rights reserved.
              </p>
              <button className="text-gray-400 hover:text-white text-sm transition-colors">
                Manage cookies
              </button>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center space-x-4">
              {/* Discord */}
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419-.0002 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1568 2.4189Z"/>
                </svg>
              </Link>

              {/* X/Twitter */}
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </Link>

              {/* YouTube */}
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </Link>

              {/* Threads */}
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.5 12.068c0-3.518.85-6.372 2.495-8.423C5.845 1.205 8.598.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.616 12.068c0 3.15.69 5.561 2.051 7.17 1.43 1.782 3.632 2.694 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.742-1.75-.553-.624-1.394-.936-2.505-.925-1.075.01-1.969.315-2.652.905-.563.486-.16 1.756.1 2.296-.165.170-.334.329-.519.486-.2-.588-.358-1.351-.358-2.221 0-1.024.222-1.85.659-2.455.659-.915 1.775-1.378 3.319-1.378 1.543 0 2.659.463 3.318 1.378.222.309.372.678.448 1.102.311-.067.613-.118.892-.154.718-.092 1.319-.13 1.797-.113.677.024 1.236.119 1.668.282.218.082.403.184.556.307-.024-.317-.094-.62-.21-.909C18.613 2.7 15.925 1.98 12.199 2h-.013z"/>
                </svg>
              </Link>

              {/* LinkedIn */}
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </Link>

              {/* Instagram */}
              <Link href="#" className="text-gray-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer