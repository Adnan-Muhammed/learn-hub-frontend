const Testimonials = () => (
  <section className="py-32 px-8 bg-white">
    <h2 className="text-4xl font-bold text-center mb-14">
      What <span className="text-pink-500">Our Students</span> Say
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
      <div className="bg-gray-50 p-8 shadow-lg rounded-xl text-lg">
        <p className="italic text-gray-600 mb-6">
          "This platform helped me become a better developer!"
        </p>
        <h4 className="font-semibold text-xl">John Doe</h4>
      </div>
      <div className="bg-gray-50 p-8 shadow-lg rounded-xl text-lg">
        <p className="italic text-gray-600 mb-6">
          "High-quality courses and amazing instructors."
        </p>
        <h4 className="font-semibold text-xl">Jane Smith</h4>
      </div>
      <div className="bg-gray-50 p-8 shadow-lg rounded-xl text-lg">
        <p className="italic text-gray-600 mb-6">
          "I learned full-stack development in just 3 months!"
        </p>
        <h4 className="font-semibold text-xl">Alex Johnson</h4>
      </div>
    </div>
  </section>
);

export default Testimonials;