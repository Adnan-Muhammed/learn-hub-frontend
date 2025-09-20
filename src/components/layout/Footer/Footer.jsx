const Footer = () => (
  <footer className="bg-gray-900 text-white py-16">
    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 px-8 text-lg">
      {/* Logo & About */}
      <div>
        <h2 className="text-3xl font-bold text-pink-500">LearnHub</h2>
        <p className="mt-6 text-gray-400 leading-relaxed">
          Empowering learners to achieve their goals through flexible, accessible education.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h3 className="font-semibold text-xl mb-5">Quick Links</h3>
        <ul className="space-y-3 text-gray-400">
          <li><a href="#hero">Home</a></li>
          <li><a href="#courses">Courses</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#instructors">Instructors</a></li>
          <li><a href="#blog">Blog</a></li>
        </ul>
      </div>

      {/* Support */}
      <div>
        <h3 className="font-semibold text-xl mb-5">Support</h3>
        <ul className="space-y-3 text-gray-400">
          <li><a href="#help">Help Center</a></li>
          <li><a href="#faq">FAQs</a></li>
          <li><a href="#terms">Terms of Service</a></li>
          <li><a href="#privacy">Privacy Policy</a></li>
        </ul>
      </div>

      {/* Newsletter */}
      <div>
        <h3 className="font-semibold text-xl mb-5">Newsletter</h3>
        <p className="text-gray-400 mb-6">Subscribe for updates & tips.</p>
        <div className="flex">
          <input
            type="email"
            placeholder="Your Email"
            className="px-4 py-3 w-full rounded-l-md focus:outline-none text-black text-lg"
          />
          <button className="bg-pink-500 px-6 py-3 rounded-r-md hover:bg-pink-600 text-lg">
            Subscribe
          </button>
        </div>
      </div>
    </div>
    <p className="text-center text-gray-500 mt-12 text-base">
      © 2025 LearnHub. All rights reserved.
    </p>
  </footer>
);

export default Footer;