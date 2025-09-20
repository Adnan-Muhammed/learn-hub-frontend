import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import InputField from "../../components/forms/InputField";
import FormWrapper from "../../components/forms/FormWrapper";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "",
    password: "",
    profilePicture: null
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [previewUrl, setPreviewUrl] = useState("");
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    
    if (name === "profilePicture" && files.length > 0) {
      const file = files[0];
      setFormData(prev => ({
        ...prev,
        [name]: file
      }));
      
      const reader = new FileReader();
      reader.onload = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
      
      if (errors[name]) {
        setErrors(prev => ({
          ...prev,
          [name]: ""
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
      
      if (errors[name]) {
        setErrors(prev => ({
          ...prev,
          [name]: ""
        }));
      }
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    validateField(name, formData[name]);
  };

  const validateField = (name, value) => {
    let error = "";
    
    switch(name) {
      case "username":
        if (!value.trim()) error = "Username is required";
        else if (value.length < 3) error = "Username must be at least 3 characters";
        break;
      case "email":
        if (!value) error = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = "Invalid email format";
        break;
      case "role":
        if (!value) error = "Please select a role";
        break;
      case "password":
        if (!value) error = "Password is required";
        else if (value.length < 6) error = "Password must be at least 6 characters";
        break;
      default:
        break;
    }
    
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
    
    return !error;
  };

  const validateForm = () => {
    let isValid = true;
    
    Object.keys(formData).forEach(key => {
      if (key !== "profilePicture") {
        if (!validateField(key, formData[key])) {
          isValid = false;
        }
      }
    });
    
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const allTouched = {};
    Object.keys(formData).forEach(key => {
      if (key !== "profilePicture") {
        allTouched[key] = true;
      }
    });
    setTouched(allTouched);
    
    if (validateForm()) {
      const submitData = new FormData();
      Object.keys(formData).forEach(key => {
        submitData.append(key, formData[key]);
      });
      
      console.log("Form submitted:", formData);
      alert("Signup successful!");
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <FormWrapper
      title="Join LearnHub Today!"
      subtitle="Create your account and start your learning journey"
    >
      <form onSubmit={handleSubmit} noValidate encType="multipart/form-data">
        {/* Profile Picture Upload */}
        <div className="mb-6 flex flex-col items-center">
          <div className="relative w-24 h-24 mb-3">
            {previewUrl ? (
              <img
                src={previewUrl}
                alt="Profile preview"
                className="w-full h-full rounded-full object-cover border-2 border-gray-300"
              />
            ) : (
              <div className="w-full h-full rounded-full bg-gray-200 flex items-center justify-center border-2 border-gray-300">
                <svg className="w-10 h-10 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
          
          <input
            type="file"
            id="profilePicture"
            name="profilePicture"
            ref={fileInputRef}
            onChange={handleChange}
            accept="image/*"
            className="hidden"
          />
          
          <button
            type="button"
            onClick={triggerFileInput}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            {previewUrl ? "Change photo" : "Upload profile photo"}
          </button>
        </div>

        <InputField
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.username}
          touched={touched.username}
          required
        />

        <InputField
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
          touched={touched.email}
          required
        />

        {/* Role Selection */}
        <div className="mb-4">
          <div className={`border bg-gray-50 rounded-lg p-3 w-full mt-1 ${
            errors.role && touched.role ? "border-red-500" : "border-gray-300"
          }`}>
            <div className="flex items-center mb-2">
              <input
                type="radio"
                id="student"
                name="role"
                value="student"
                checked={formData.role === "student"}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className="h-4 w-4 text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor="student" className="ml-2 text-gray-700">
                Student
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                id="tutor"
                name="role"
                value="tutor"
                checked={formData.role === "tutor"}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                className="h-4 w-4 text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor="tutor" className="ml-2 text-gray-700">
                Tutor
              </label>
            </div>
          </div>
          {errors.role && touched.role && (
            <p className="text-red-500 text-xs mt-1">{errors.role}</p>
          )}
        </div>

        <InputField
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.password}
          touched={touched.password}
          required
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg w-full transition-colors shadow-md mb-4"
        >
          Create Account
        </button>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline font-medium">
            Log in
          </Link>
        </p>
      </form>
    </FormWrapper>
  );
};

export default Register;