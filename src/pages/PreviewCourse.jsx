import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { FaPhotoVideo } from "react-icons/fa";
import ReactQuill from "react-quill";

const PreviewCourse = () => {
  const [rows, setRows] = useState([]);
  const [updateFormOpen, setUpdateFormOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    idCourses: null,
    course_name: "",
    courses_desc: "",
    price: "",
    duration: null,
    image: null,
    imagePreview: "",
    idSubjects: null,
    subjectName: "",
    idTeachers: null,
    teachersName: "",
    idCoursesPriorities: null,
    priority: "",
  });

  // Data for dropdowns
  const [subjectData, setSubjectData] = useState([]);
  const [teacherData, setTeacherData] = useState([]);
  const [priorityData, setPriorityData] = useState([]);

  const imageRef = useRef(null);
  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });

  // Fetch all necessary data
  useEffect(() => {
    getCoursesFormApi();
    getAllSubject();
    getAllTeacher();
    getAllPriorities();
  }, []);

  // API functions
  const getAllSubject = async () => {
    try {
      const response = await axiosInstance.get(`/subjects/getAll`);
      setSubjectData(response.data);
    } catch (error) {
      console.error("getAllSubject error:", error.message);
    }
  };

  const getAllTeacher = async () => {
    try {
      const response = await axiosInstance.get(`/teachers/getAll`);
      setTeacherData(response.data);
    } catch (error) {
      console.error("getAllTeacher error:", error.message);
    }
  };

  const getAllPriorities = async () => {
    try {
      const response = await axiosInstance.get(`/coursePriorities/getAll`);
      setPriorityData(response.data);
    } catch (error) {
      console.error("getAllPriorities error:", error.message);
    }
  };

  const getCoursesFormApi = async () => {
    try {
      const response = await axiosInstance.get(`/courses/getAll`);
      setRows(response.data);
    } catch (error) {
      console.error("getCoursesFormApi error:", error.message);
    }
  };

  // Handle image file change
  const handleImageFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        image: file,
        imagePreview: URL.createObjectURL(file),
      }));
    }
  };

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle select changes
  const handleChangeSubject = (value) => {
    const selectSubject = subjectData.find((c) => c.name === value);
    setFormData((prev) => ({
      ...prev,
      idSubjects: selectSubject?.idSubjects || "",
      subjectName: selectSubject?.name || value,
    }));
  };

  const handleChangeTeacher = (value) => {
    const selectTeacher = teacherData.find((c) => c.name === value);
    setFormData((prev) => ({
      ...prev,
      idTeachers: selectTeacher?.idTeachers || "",
      teachersName: selectTeacher?.name || value,
    }));
  };

  const handleChangeCoursesPriority = (value) => {
    const selectPriority = priorityData.find((c) => c.priority === value);
    setFormData((prev) => ({
      ...prev,
      idCoursesPriorities: selectPriority?.idCoursesPriorities || "",
      priority: selectPriority?.priority || value,
    }));
  };

  // Handle update button click
  const handleUpdate = (course) => {
    setFormData({
      idCourses: course.idCourses,
      course_name: course.course_name,
      courses_desc: course.course_desc,
      price: course.price,
      duration: course.duration,
      image: null,
      imagePreview: course?.Image?.image_url,
      idSubjects: course?.idSubjects,
      subjectName: course?.Subject?.name,
      idTeachers: course?.idTeachers,
      teachersName: course?.Teacher?.name,
      idCoursesPriorities: course?.idCoursesPriorities,
      priority: course?.CoursesPriority?.priority,
    });
    setUpdateFormOpen(true);
  };

  // Handle form submission
  const handleUpdateCourse = async (e) => {
    e.preventDefault();

    if (!formData.idCourses) {
      toast.error("Please select a course to update");
      return;
    }

    const requiredFields = [
      "idSubjects",
      "course_name",
      "courses_desc",
      "idTeachers",
      "idCoursesPriorities",
      "price",
    ];

    for (const field of requiredFields) {
      if (!formData[field]) {
        toast.error(`Please fill in ${field.replace("_", " ")}`);
        return;
      }
    }

    try {
      const newToastId = toast.loading("Updating course...");

      const formDataToSend = new FormData();
      formDataToSend.append("idCourses", formData.idCourses);
      formDataToSend.append("idSubjects", formData.idSubjects);
      formDataToSend.append("course_name", formData.course_name);
      formDataToSend.append("course_desc", formData.courses_desc);
      formDataToSend.append("idTeachers", formData.idTeachers);
      formDataToSend.append("price", formData.price);
      formDataToSend.append("duration", formData.duration);
      formDataToSend.append(
        "idCoursesPriorities",
        formData.idCoursesPriorities
      );
      if (formData.image) {
        formDataToSend.append("image", formData.image);
      }

      const response = await axiosInstance.put(
        "/courses/updateCourses",
        formDataToSend
      );

      toast.dismiss(newToastId);

      if (response.status === 200) {
        toast.success("Course updated successfully! 🤩", { duration: 2000 });
        // getCoursesFormApi();
        setUpdateFormOpen(false);
      }
    } catch (error) {
      toast.error("Failed to update course. Please try again.");
      console.error("Update error:", error);
    }
  };
  console.log("formdata", formData);

  // Handle delete
  const handleDelete = async (id) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this course?"
      );
      if (confirmDelete) {
        await axiosInstance.delete(`/courses/deleteCourses?idCourses=${id}`);
        toast.success("Course deleted successfully!");
        getCoursesFormApi();
      }
    } catch (error) {
      console.error("Delete error:", error.message);
      toast.error("Failed to delete course.");
    }
  };

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-4">
      <div className="p-2 flex items-center justify-between">
        <h1 className="font-bold text-2xl">All Courses</h1>
        <Link
          to={"/course/create"}
          className="bg-blue-400 px-4 py-2 rounded-md font-semibold hover:bg-blue-500 transition"
        >
          + Create New Course
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-auto h-[92%] mt-4">
        <table className="w-full">
          <thead className="bg-gray-200 sticky top-0">
            <tr>
              <th className="p-2">Subject</th>
              <th className="p-2">Course Name</th>
              <th className="p-2">Priorities</th>
              <th className="p-2">Teacher</th>
              <th className="p-2">Price</th>
              <th className="p-2">Duration</th>
              <th className="p-2">Thumbnail</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((item) => (
              <tr
                key={item.idCourses}
                className="border-b hover:bg-gray-100 cursor-pointer text-center"
              >
                <td className="p-2">{item?.Subject?.name}</td>
                <td className="p-2">{item.course_name}</td>
                <td className="p-2">{item?.CoursesPriority?.priority}</td>
                <td className="p-2">{item?.Teacher?.name || "N/A"}</td>
                <td className="p-2">${item.price}</td>
                <td className="p-2">{item.duration} days</td>
                <td className="p-2">
                  <img
                    src={item?.Image?.image_url}
                    alt="Course thumbnail"
                    className="size-24 object-cover mx-auto"
                  />
                </td>
                <td className="p-2">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleUpdate(item)}
                      className="bg-blue-400 px-3 py-1 shadow-md rounded-md text-white hover:bg-blue-500 transition"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(item.idCourses)}
                      className="bg-red-100 px-3 py-1 shadow-md rounded-md text-red-600 hover:bg-red-600 hover:text-white transition"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Update Popup */}
      {updateFormOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  Update Course
                </h2>
                <button
                  onClick={() => setUpdateFormOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <Toaster />

              <form onSubmit={handleUpdateCourse}>
                {/* Subject */}
                <div className="mb-6">
                  <label className="block text-lg font-semibold text-gray-700 mb-2">
                    Subject Name
                  </label>
                  <input
                    type="text"
                    onChange={(e) => handleChangeSubject(e.target.value)}
                    value={formData.subjectName}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter subject name"
                    list="allSubject"
                  />
                  <datalist id="allSubject">
                    {subjectData.map((subject) => (
                      <option key={subject.idSubjects} value={subject.name}>
                        {subject.name}
                      </option>
                    ))}
                  </datalist>
                </div>

                {/* Course Name */}
                <div className="mb-6">
                  <label className="block text-lg font-semibold text-gray-700 mb-2">
                    Course Name
                  </label>
                  <input
                    type="text"
                    name="course_name"
                    onChange={handleInputChange}
                    value={formData.course_name}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter course name"
                  />
                </div>

                {/* Course Description */}
                <div className="mb-6">
                  <label className="block text-lg font-semibold text-gray-700 mb-2">
                    Course Description
                  </label>
                  <ReactQuill
                    theme="snow"
                    onChange={(value) =>
                      setFormData((prev) => ({ ...prev, courses_desc: value }))
                    }
                    value={formData.courses_desc}
                    required
                    placeholder="Write course description..."
                    className="bg-white rounded-lg"
                  />
                </div>

                {/* Teacher */}
                <div className="mb-6">
                  <label className="block text-lg font-semibold text-gray-700 mb-2">
                    Teacher Name
                  </label>
                  <input
                    type="text"
                    onChange={(e) => handleChangeTeacher(e.target.value)}
                    value={formData.teachersName}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter teacher name"
                    list="allTeacher"
                  />
                  <datalist id="allTeacher">
                    {teacherData.map((teacher) => (
                      <option key={teacher.idTeachers} value={teacher.name}>
                        {teacher.name}
                      </option>
                    ))}
                  </datalist>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <label className="block text-lg font-semibold text-gray-700 mb-2">
                    Price
                  </label>
                  <input
                    type="number"
                    name="price"
                    onChange={handleInputChange}
                    value={formData.price}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter price"
                  />
                </div>

                {/* Duration */}
                <div className="mb-6">
                  <label className="block text-lg font-semibold text-gray-700 mb-2">
                    Duration (days)
                  </label>
                  <input
                    type="number"
                    name="duration"
                    onChange={handleInputChange}
                    value={formData.duration}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter duration in days"
                  />
                </div>

                {/* Priority */}
                <div className="mb-6">
                  <label className="block text-lg font-semibold text-gray-700 mb-2">
                    Course Priority
                  </label>
                  <input
                    type="text"
                    onChange={(e) =>
                      handleChangeCoursesPriority(e.target.value)
                    }
                    value={formData.priority}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter priority"
                    list="priorityData"
                  />
                  <datalist id="priorityData">
                    {priorityData.map((priority) => (
                      <option
                        key={priority.idCoursesPriorities}
                        value={priority.priority}
                      >
                        {priority.priority}
                      </option>
                    ))}
                  </datalist>
                </div>

                {/* Image */}
                <div className="mb-6">
                  <label className="block text-lg font-semibold text-gray-700 mb-2">
                    Course Image
                  </label>
                  <div className="flex items-center gap-4">
                    <label className="flex flex-col items-center justify-center w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500">
                      <FaPhotoVideo className="text-3xl text-gray-400" />
                      <span className="text-xs text-gray-500 mt-1">Change</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageFileChange}
                        className="hidden"
                        ref={imageRef}
                      />
                    </label>
                    {formData.imagePreview && (
                      <div className="w-24 h-24 rounded-lg overflow-hidden border border-gray-200">
                        <img
                          src={formData.imagePreview}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-4 mt-8">
                  <button
                    type="button"
                    onClick={() => setUpdateFormOpen(false)}
                    className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-blue-500 rounded-lg text-white hover:bg-blue-600 transition"
                  >
                    Update Course
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PreviewCourse;
