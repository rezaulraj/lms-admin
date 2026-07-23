import axios from "axios";
import React, { useState, useEffect } from "react";
import {
  FiEdit,
  FiTrash2,
  FiPlus,
  FiSearch,
  FiX,
  FiBook,
} from "react-icons/fi";

const Exams = () => {
  const [exams, setExams] = useState([]);
  const [courses, setCourses] = useState([]);
  const [filteredExams, setFilteredExams] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [courseLoading, setCourseLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isExamNotRelatedToCourse, setIsExamNotRelatedToCourse] =
    useState(false);
  const [isMultipleCourseSelection, setIsMultipleCourseSelection] =
    useState(false);
  const [selectedCourses, setSelectedCourses] = useState([]);

  const [formData, setFormData] = useState({
    idExams: "",
    examName: "",
    description: "",
    available_from: "",
    duration: "",
    time_limit: "",
    idImages: 0,
    idCourses: [],
  });

  const axiosInstance = axios.create({
    baseURL:
      import.meta.env.VITE_BASE_URL ||
      "https://backendoflms.crowningenglish.com:6969/api",
  });

  const fetchExams = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/exams/getAll");
      setExams(response.data);
      setFilteredExams(response.data);
      setLoading(false);
    } catch (error) {
      setError("Failed to fetch exams: " + error.message);
      setLoading(false);

      setTimeout(() => {
        setError("");
      }, 5000);
    }
  };

  const fetchCourses = async () => {
    try {
      setCourseLoading(true);
      const response = await axiosInstance.get("/courses/getAll");
      setCourses(response.data);
      setCourseLoading(false);
    } catch (error) {
      console.error("Failed to fetch courses: " + error.message);
      setCourseLoading(false);
    }
  };

  useEffect(() => {
    fetchExams();
    fetchCourses();
  }, []);

  useEffect(() => {
    const filtered = exams.filter(
      (exam) =>
        exam.examName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exam.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredExams(filtered);
  }, [searchTerm, exams]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSingleCourseChange = (e) => {
    const { value } = e.target;
    // Convert single course to array format
    setFormData({
      ...formData,
      idCourses: value ? [parseInt(value)] : [],
    });
  };

  const handleMultipleCourseChange = (courseId) => {
    const updatedSelectedCourses = selectedCourses.includes(courseId)
      ? selectedCourses.filter((id) => id !== courseId)
      : [...selectedCourses, courseId];

    setSelectedCourses(updatedSelectedCourses);

    // Update formData with the array of course IDs
    setFormData({
      ...formData,
      idCourses: updatedSelectedCourses,
    });
  };

  const handleNotRelatedToCourseChange = (e) => {
    const isChecked = e.target.checked;
    setIsExamNotRelatedToCourse(isChecked);

    // If "not related to course" is checked, set empty array and disable multiple course selection
    if (isChecked) {
      setIsMultipleCourseSelection(false);
      setSelectedCourses([]);
      setFormData({
        ...formData,
        idCourses: [], // Empty array for no course
      });
    }
  };

  const handleMultipleCourseSelectionChange = (e) => {
    const isChecked = e.target.checked;
    setIsMultipleCourseSelection(isChecked);

    // If multiple course selection is checked, disable "not related to course"
    if (isChecked) {
      setIsExamNotRelatedToCourse(false);
      setFormData({
        ...formData,
        idCourses: selectedCourses,
      });
    } else {
      // When switching from multiple to single, keep the first selected course if any
      const singleCourse =
        selectedCourses.length > 0 ? [selectedCourses[0]] : [];
      setFormData({
        ...formData,
        idCourses: singleCourse,
      });
      setSelectedCourses(singleCourse);
    }
  };

  const resetForm = () => {
    setFormData({
      idExams: "",
      examName: "",
      description: "",
      available_from: "",
      duration: "",
      time_limit: "",
      idImages: 0,
      idCourses: [],
    });
    setIsEditing(false);
    setIsExamNotRelatedToCourse(false);
    setIsMultipleCourseSelection(false);
    setSelectedCourses([]);
    setError("");
    setSuccess("");
  };

  const createExam = async (e) => {
    e.preventDefault();
    try {
      // Prepare data - idCourses is always an array
      const examData = {
        ...formData,
        // idCourses is already an array from formData
      };

      await axiosInstance.post("/exams/postExams", examData);

      setSuccess("Exam created successfully!");
      setShowModal(false);
      resetForm();
      fetchExams();

      setTimeout(() => {
        setSuccess("");
      }, 5000);
    } catch (error) {
      setError("Failed to create exam: " + error.message);

      setTimeout(() => {
        setError("");
      }, 5000);
    }
  };

  const updateExam = async (e) => {
    e.preventDefault();
    try {
      // For update, also use array format
      const examData = {
        ...formData,
        // idCourses is already an array from formData
      };

      await axiosInstance.put(
        `/exams/updateExamsByID?idExams=${formData.idExams}`,
        examData
      );
      setSuccess("Exam updated successfully!");
      setShowModal(false);
      resetForm();
      fetchExams();

      setTimeout(() => {
        setSuccess("");
      }, 5000);
    } catch (error) {
      setError("Failed to update exam: " + error.message);

      setTimeout(() => {
        setError("");
      }, 5000);
    }
  };

  const deleteExam = async (id) => {
    if (window.confirm("Are you sure you want to delete this exam?")) {
      try {
        await axiosInstance.delete(`/exams/deleteExamsByID?idExams=${id}`);
        setSuccess("Exam deleted successfully!");
        fetchExams();

        setTimeout(() => {
          setSuccess("");
        }, 5000);
      } catch (error) {
        setError("Failed to delete exam: " + error.message);

        setTimeout(() => {
          setError("");
        }, 5000);
      }
    }
  };

  const editExam = (exam) => {
    // Convert exam data to array format
    let idCoursesArray = [];

    if (exam.Courses && exam.Courses.length > 0) {
      // If exam has courses, extract the IDs
      idCoursesArray = exam.Courses.map((course) => course.idCourses);
    } else if (exam.idCourses) {
      // If it's a single course ID, convert to array
      idCoursesArray = [exam.idCourses];
    }

    setFormData({
      idExams: exam.idExams,
      examName: exam.examName,
      description: exam.description,
      available_from: exam.available_from || "",
      duration: exam.duration || "",
      time_limit: exam.time_limit || "",
      idImages: exam.idImages || 0,
      idCourses: idCoursesArray,
    });

    // Set checkbox states based on exam data
    const hasNoCourses = idCoursesArray.length === 0;
    const hasMultipleCourses = idCoursesArray.length > 1;

    setIsExamNotRelatedToCourse(hasNoCourses);
    setIsMultipleCourseSelection(hasMultipleCourses);
    setSelectedCourses(idCoursesArray);

    setIsEditing(true);
    setShowModal(true);
  };

  const getCourseNames = (exam) => {
    if (exam.Courses && exam.Courses.length > 0) {
      if (exam.Courses.length === 1) {
        return exam.Courses[0].course_name;
      } else {
        return `${exam.Courses.length} courses`;
      }
    }
    return "Not related to any course";
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  // Get current single course value for dropdown (first item in array or empty)
  const getCurrentSingleCourseValue = () => {
    return formData.idCourses.length > 0
      ? formData.idCourses[0].toString()
      : "";
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <div className="flex items-center">
          <div className="bg-indigo-100 p-3 rounded-full mr-4">
            <FiBook className="text-indigo-600 text-2xl" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-indigo-700">
              Exams Management
            </h1>
            <p className="text-gray-500">Create and manage your exams</p>
          </div>
        </div>
        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <div className="relative">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search exams..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center shadow-md hover:shadow-lg transition-all"
          >
            <FiPlus className="mr-2" /> Add Exam
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError("")} className="text-red-700">
            <FiX />
          </button>
        </div>
      )}

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 flex justify-between items-center">
          <span>{success}</span>
          <button onClick={() => setSuccess("")} className="text-green-700">
            <FiX />
          </button>
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
          </div>
        ) : filteredExams.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            {searchTerm ? "No exams match your search." : "No exams available."}
            <div className="mt-4">
              <button
                onClick={() => setShowModal(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center mx-auto"
              >
                <FiPlus className="mr-2" /> Create New Exam
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Exam Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Course
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Available From
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Duration
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredExams.map((exam) => (
                  <tr
                    key={exam.idExams}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {exam.examName}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-500 max-w-xs truncate">
                        {exam.description}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {getCourseNames(exam)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {formatDate(exam.available_from)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {exam.duration ? `${exam.duration} minutes` : "N/A"}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => editExam(exam)}
                          className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 p-2 rounded-md transition-colors"
                          title="Edit exam"
                        >
                          <FiEdit />
                        </button>
                        <button
                          onClick={() => deleteExam(exam.idExams)}
                          className="text-red-600 hover:text-red-900 bg-red-50 p-2 rounded-md transition-colors"
                          title="Delete exam"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center p-4 z-50">
          <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-auto p-6">
            <button
              onClick={() => {
                setShowModal(false);
                resetForm();
              }}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <FiX className="text-xl" />
            </button>

            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {isEditing ? "Edit Exam" : "Add New Exam"}
            </h2>

            <form onSubmit={isEditing ? updateExam : createExam}>
              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="examName"
                >
                  Exam Name *
                </label>
                <input
                  type="text"
                  id="examName"
                  name="examName"
                  value={formData.examName}
                  onChange={handleInputChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                  placeholder="Enter exam name"
                />
              </div>

              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="description"
                >
                  Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  rows="3"
                  required
                  placeholder="Enter exam description"
                />
              </div>

              {/* Checkbox for exam not related to course */}
              <div className="mb-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={isExamNotRelatedToCourse}
                    onChange={handleNotRelatedToCourseChange}
                    className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out"
                  />
                  <span className="ml-2 text-gray-700 text-sm">
                    This exam is not related to any course
                  </span>
                </label>
              </div>

              {/* Checkbox for multiple course selection */}
              {!isExamNotRelatedToCourse && (
                <div className="mb-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={isMultipleCourseSelection}
                      onChange={handleMultipleCourseSelectionChange}
                      className="form-checkbox h-4 w-4 text-indigo-600 transition duration-150 ease-in-out"
                    />
                    <span className="ml-2 text-gray-700 text-sm">
                      Assign to multiple courses
                    </span>
                  </label>
                </div>
              )}

              {/* Single Course selection - only show if checkboxes are not checked */}
              {!isExamNotRelatedToCourse && !isMultipleCourseSelection && (
                <div className="mb-4">
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="idCourses"
                  >
                    Course
                  </label>
                  <select
                    id="idCourses"
                    name="idCourses"
                    value={getCurrentSingleCourseValue()}
                    onChange={handleSingleCourseChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">Select a Course</option>
                    {courses.map((course) => (
                      <option key={course.idCourses} value={course.idCourses}>
                        {course.course_name}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Multiple Course selection - only show if multiple course checkbox is checked */}
              {!isExamNotRelatedToCourse && isMultipleCourseSelection && (
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Select Courses
                  </label>
                  <div className="max-h-40 overflow-y-auto border rounded p-2">
                    {courses.map((course) => (
                      <label
                        key={course.idCourses}
                        className="flex items-center mb-2"
                      >
                        <input
                          type="checkbox"
                          checked={selectedCourses.includes(course.idCourses)}
                          onChange={() =>
                            handleMultipleCourseChange(course.idCourses)
                          }
                          className="form-checkbox h-4 w-4 text-indigo-600"
                        />
                        <span className="ml-2 text-gray-700 text-sm">
                          {course.course_name}
                        </span>
                      </label>
                    ))}
                  </div>
                  {selectedCourses.length > 0 && (
                    <p className="text-sm text-gray-500 mt-2">
                      Selected: {selectedCourses.length} course(s)
                    </p>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="available_from"
                  >
                    Available From
                  </label>
                  <input
                    type="date"
                    id="available_from"
                    name="available_from"
                    value={formData.available_from}
                    onChange={handleInputChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="duration"
                  >
                    Duration (minutes)
                  </label>
                  <input
                    type="number"
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    min="0"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="time_limit"
                >
                  Time Limit (minutes)
                </label>
                <input
                  type="number"
                  id="time_limit"
                  name="time_limit"
                  value={formData.time_limit}
                  onChange={handleInputChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  min="0"
                />
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors"
                >
                  {isEditing ? "Update Exam" : "Create Exam"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Exams;
