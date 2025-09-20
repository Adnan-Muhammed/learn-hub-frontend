const Hero = () => (
  <section id="hero" className="min-h-[600px] flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-8">
    <h1 className="text-6xl md:text-7xl font-extrabold mb-6">Welcome to LearnHub</h1>
    <p className="text-xl md:text-2xl max-w-3xl mb-8 leading-relaxed">
      Your e-learning platform to learn, practice, and grow your skills 🚀
    </p>
    <div className="flex gap-6">
      <a href="/login" className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold shadow-lg text-lg hover:bg-gray-200">
        Get started
      </a>
      <a href="/register" className="bg-pink-500 text-white px-8 py-4 rounded-lg font-semibold shadow-lg text-lg hover:bg-pink-600">
        Become a Tutor
      </a>
    </div>
  </section>
);

export default Hero;