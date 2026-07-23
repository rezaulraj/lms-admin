import axios from "axios";
import React, { useState, useEffect } from "react";
import { FaTrash, FaEdit, FaPlus, FaSave } from "react-icons/fa";

const Written = () => {
  // Form states
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [examName, setExamName] = useState("");
  const [examDescription, setExamDescription] = useState("");
  const [availableFrom, setAvailableFrom] = useState("");
  const [dueAt, setDueAt] = useState("");
  const [examImage, setExamImage] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [mark, setMark] = useState("");
  const [examTime, setExamTime] = useState("");
  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });

  useEffect(() => {
    const getCoursesFormApi = async () => {
      try {
        const getCoursesData = await axiosInstance.get(`/courses/getAll`);
        const responseData = getCoursesData.data;
        setCourses(responseData);
      } catch (error) {
        console.log("getCourse From Api", error.message);
      }
    };
    getCoursesFormApi();
  }, []);

  console.log("get couse data", courses);

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setExamImage(file);
    }
  };

  // Submit the entire exam
  const handleSubmitExam = () => {
    if (!selectedCourse || !examName || questions.length === 0) {
      alert("Please fill all required fields and add at least one question");
      return;
    }

    const examData = {
      courseId: selectedCourse,
      title: examName,
      image: examImage,
      mark,
      examTime,
      questions,
    };

    console.log("Submitting exam:", examData);
    // Here you would typically send this data to your backend API
    alert("Exam created successfully!");

    // Reset form
    setSelectedCourse("");
    setExamName("");
    setExamImage(null);
    setQuestions([]);
    setMark("");
    setExamTime("");
  };

  console.log("selected couse", selectedCourse);

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8 relative">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Written Exam Setup
        </h1>

        {/* Course Selection */}
        <div className="mb-6">
          <label className="block text-xl font-semibold text-gray-700 mb-2">
            Choose Course*
          </label>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
            required
          >
            <option value="">----- Select Course -----</option>
            {courses.map((course) => (
              <option key={course.idCourses} value={course.idCourses}>
                {course.course_name}
              </option>
            ))}
          </select>
        </div>

        {/* Exam Name */}
        <div className="mb-6">
          <label className="block text-xl font-semibold text-gray-700 mb-2">
            Exam Title
          </label>
          <input
            type="text"
            value={examName}
            onChange={(e) => setExamName(e.target.value)}
            className="w-full h-10 p-2 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block text-xl font-semibold text-gray-700 mb-2">
            Exam Description
          </label>
          <input
            type="text"
            value={examDescription}
            onChange={(e) => setExamDescription(e.target.value)}
            className="w-full h-10 p-2 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-xl font-semibold text-gray-700 mb-2">
            Available From
          </label>
          <input
            type="date"
            value={availableFrom}
            onChange={(e) => setAvailableFrom(e.target.value)}
            className="w-full h-10 p-2 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-xl font-semibold text-gray-700 mb-2">
            Due At
          </label>
          <input
            type="date"
            value={dueAt}
            onChange={(e) => setDueAt(e.target.value)}
            className="w-full h-10 p-2 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-xl font-semibold text-gray-700 mb-2">
            Time Limit
          </label>
          <input
            type="number"
            value={dueAt}
            onChange={(e) => setDueAt(e.target.value)}
            className="w-full h-10 p-2 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Exam Image */}
        <div className="mb-6">
          <label className="block text-xl font-semibold text-gray-700 mb-2">
            Exam Image
          </label>
          <input
            type="file"
            onChange={handleImageUpload}
            accept="image/*"
            className="w-full p-2 rounded-md border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {examImage && (
            <div className="mt-2">
              <span className="text-sm text-gray-600">
                Selected: {examImage.name}
              </span>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSubmitExam}
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 shadow-md"
          >
            Create Exam
          </button>
        </div>
      </div>
    </div>
  );
};

export default Written;
