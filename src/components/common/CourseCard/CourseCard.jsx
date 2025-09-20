const CourseCard = ({ course }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden course-card transition-all duration-300 hover:translate-y-[-5px] mx-auto w-full max-w-xs">
    <div className={`h-40 bg-${course.color}-100 relative`}>
      {course.badge && (
        <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs px-2 py-1 rounded">
          {course.badge}
        </span>
      )}
      <div className="h-full flex items-center justify-center">
        <i className={`${course.icon} text-5xl text-${course.color}-600`}></i>
      </div>
    </div>
    <div className="p-6">
      <div className="flex items-center mb-2">
        <span className="text-yellow-500">
          {[...Array(5)].map((_, i) => (
            <i
              key={i}
              className={`${
                i < Math.floor(course.rating) ? "fas" : "far"
              } fa-star ${
                i === Math.floor(course.rating) && course.rating % 1 !== 0
                  ? "fa-star-half-alt"
                  : ""
              }`}
            ></i>
          ))}
        </span>
        <span className="text-gray-600 text-sm ml-2">
          {course.rating} ({course.reviews.toLocaleString()})
        </span>
      </div>
      <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
      <p className="text-gray-600 mb-4">{course.description}</p>
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-gray-200 mr-2"></div>
          <span className="text-sm">{course.instructor}</span>
        </div>
        <span className="font-bold text-blue-600">${course.price}</span>
      </div>
    </div>
  </div>
);

export default CourseCard;