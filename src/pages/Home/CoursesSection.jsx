import { useState } from "react";
import CourseCard from "../../components/common/CourseCard/CourseCard";

const CoursesSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Web Development",
    "Data Science",
    "UI/UX Design",
    "Business",
    "Languages",
  ];

  const courses = [
    {
      id: 1,
      title: "React for Beginners",
      description: "Learn the basics of React and build dynamic UIs with hands-on projects.",
      category: "Web Development",
      rating: 4.5,
      reviews: 1240,
      instructor: "Sarah Johnson",
      price: 49.99,
      badge: "BESTSELLER",
      icon: "fab fa-react",
      color: "green",
    },
    // ... other courses
  ];

  const filteredCourses = activeCategory === "All" 
    ? courses 
    : courses.filter(course => course.category === activeCategory);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-4">Featured Courses</h2>
        <p className="text-gray-600 text-center mb-10 max-w-3xl mx-auto">
          Discover our most popular courses created by expert tutors
        </p>
        
        {/* Category Filters */}
        <div className="flex justify-center mb-10 gap-2 flex-wrap">
          {categories.map(category => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full border ${
                activeCategory === category
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="px-6 py-3 bg-white border border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50">
            View All Courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default CoursesSection;