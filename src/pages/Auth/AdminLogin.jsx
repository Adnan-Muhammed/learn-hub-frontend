import React, { useState } from "react";
import { Link } from "react-router-dom";
import InputField from "../../components/forms/InputField";
import FormWrapper from "../../components/forms/FormWrapper";

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true
    }));
    validateField(name, formData[name]);
  };

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "email":
        if (!value) error = "Email is required";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          error = "Invalid email format";
        break;
      case "password":
        if (!value) error = "Password is required";
        else if (value.length < 6)
          error = "Password must be at least 6 characters";
        break;
      default:
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [name]: error
    }));
    return !error;
  };

  const validateForm = () => {
    let isValid = true;
    Object.keys(formData).forEach((key) => {
      if (!validateField(key, formData[key])) {
        isValid = false;
      }
    });
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = {};
    Object.keys(formData).forEach((key) => {
      allTouched[key] = true;
    });
    setTouched(allTouched);

    if (validateForm()) {
      console.log("Admin login submitted:", formData);
      alert("Admin login successful!");
    }
  };

  return (
    <FormWrapper
      title="Admin Portal"
      subtitle="Access the administrative dashboard"
    >
      <form onSubmit={handleSubmit} noValidate>
        <InputField
          type="email"
          name="email"
          placeholder="Admin Email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
          touched={touched.email}
          required
        />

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
          className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-4 rounded-lg w-full transition-colors shadow-md mb-4"
        >
          Admin Login
        </button>

        <div className="text-center space-y-2">
          <p className="text-sm text-gray-600">
            Back to user login?{" "}
            <Link to="/login" className="text-blue-600 hover:underline font-medium">
              User Login
            </Link>
          </p>
          
          <p className="text-sm text-gray-600">
            Demo access?{" "}
            <Link to="/admin/dashboard" className="text-green-600 hover:underline font-medium">
              View Dashboard
            </Link>
          </p>
        </div>
      </form>
    </FormWrapper>
  );
};

export default AdminLogin;