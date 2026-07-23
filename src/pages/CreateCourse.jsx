import { useEffect, useRef, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Toaster, toast } from "react-hot-toast";
import { FaPhotoVideo } from "react-icons/fa";
import axios from "axios";

const CreateCourse = () => {
  const [toastId, setToastId] = useState(null);
  const [course_name, setCourseTitle] = useState("");

  const [courses_desc, setCoursesDescription] = useState("");
  const [price, setPrice] = useState("");

  const [image, setImage] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [rows, setRows] = useState([]);
  // ===== Subject ========
  const [subjectData, setSubjectData] = useState([]);
  const [idSubjects, setIdSubject] = useState("");
  const [subjectName, setSubjectName] = useState("");

  // ====== Teacher ==============
  const [teacherData, setTeacherData] = useState([]);
  const [idTeachers, setIdTeachers] = useState("");
  const [teachersName, setTeacherName] = useState("");

  // ======= Course Priorities ========
  const [priorityData, setPriorityData] = useState([]);
  const [idCoursesPriorities, setIdCoursesPriorities] = useState("");
  const [priority, setPriority] = useState("");
  const [courseCategory, setCourseCategory] = useState([]);
  const [courseCategories, setCourseCategries] = useState(null);
  // ======= Course Duration =================
  const [duration, setDuration] = useState("");
  const imageRef = useRef(null);

  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });

  // ============== Get Data From Courses ==============================
  const getCoursesFormApi = async () => {
    try {
      const getCoursesData = await axiosInstance.get(`/courses/getAll`);
      const responseData = getCoursesData.data;
      setRows(responseData);
    } catch (error) {
      console.log("getCourse From Api", error.message);
    }
  };

  // ================= Get Data from Subject ==============================
  const getAllSubject = async () => {
    try {
      const getSubjectData = await axiosInstance.get(`/subjects/getAll`);
      const responseData = getSubjectData.data;
      setSubjectData(responseData);
    } catch (error) {
      console.log("getAllSubject From Api", error.message);
    }
  };

  const getAllCourseCategory = async () => {
    try {
      const getCourseCateogy = await axiosInstance.get(
        `/courseCategories/getAll`
      );
      const responseData = getCourseCateogy.data;
      setCourseCategory(responseData);
    } catch (error) {
      console.log("getAllSubject From Api", error.message);
    }
  };

  // ================= Get Data from Subject ==============================
  const getAllTeacher = async () => {
    try {
      const getCoursesData = await axiosInstance.get(`/teachers/getAll`);
      const responseData = getCoursesData.data;
      setTeacherData(responseData);
    } catch (error) {
      console.log("getAllTeacher From Api", error.message);
    }
  };

  // ================= Get Data from Courses Priroty ==============================
  const getAllPriorities = async () => {
    try {
      const getCoursesData = await axiosInstance.get(
        `/coursePriorities/getAll`
      );
      const responseData = getCoursesData.data;
      setPriorityData(responseData);
    } catch (error) {
      console.log("getAllPriorities From Api", error.message);
    }
  };
  console.log("coursePriorities/getAll", priorityData);

  useEffect(() => {
    getCoursesFormApi();
    getAllSubject();
    getAllTeacher();
    getAllPriorities();
    getAllCourseCategory();
  }, []);

  // Handle the file upload
  //image handling:
  // const handleImageFileChange = (e) => {
  //   const file = e.target.files[0];
  //   if (file) {
  //     setImage(file);
  //     const reader = new FileReader();
  //     reader.onload = () => {
  //       setImagePreview(reader.result);
  //     };
  //     reader.readAsDataURL(file);
  //   } else {
  //     setImage("");
  //   }
  // };

  const handleImageFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // ============= onchange subject data ======================

  const handleChangeSubject = (value) => {
    const selectSubject = subjectData.find((c) => c.name === value);

    if (selectSubject) {
      setIdSubject(selectSubject.idSubjects);
      setSubjectName(selectSubject.name);
    } else {
      setIdSubject("");
      setSubjectName(value);
    }
  };

  // =============== onchange teacher data ===================

  const handleChangeTeacher = (value) => {
    const selectTeacher = teacherData.find((c) => c.name === value);

    if (selectTeacher) {
      setIdTeachers(selectTeacher.idTeachers);
      setTeacherName(selectTeacher.name);
    } else {
      setIdTeachers("");
      setTeacherName(value);
    }
  };

  // =============== onchange priority data ===================

  const handleChangeCoursesPriority = (value) => {
    const selectPriority = priorityData.find((c) => c.priority === value);

    if (selectPriority) {
      setIdCoursesPriorities(selectPriority.idCoursesPriorities);
      setPriority(selectPriority.priority);
    } else {
      setIdTeachers("");
      setTeacherName(value);
    }
  };

  console.log(
    `idSubject,
          ,subjectName,
          course_name ,
          courses_desc ,
          idTeachers,
          teachersName ,
          idCoursesPriorities ,
          priority ,
          price ,
          image`,
    courseCategories,
    idSubjects,
    subjectName,
    course_name,
    courses_desc,
    idTeachers,
    teachersName,
    idCoursesPriorities,
    priority,
    price,
    image
  );

  // ================ Post Coururses =========================
  const hnadlePostCourse = async (event) => {
    if (event.detail > 1) {
      return;
    }
    if (!idSubjects && !subjectName) {
      toast.error("Please Selected Any Subject😢");
      return;
    }
    if (!course_name) {
      toast.error("Course name aren't Provite😢");
      return;
    }
    if (!courses_desc) {
      toast.error("Course description aren't Provite😢");
      return;
    }
    if (!idTeachers && !teachersName) {
      toast.error("Please Selected Any Teacher😢");
      return;
    }
    if (!idCoursesPriorities && !priority) {
      toast.error("Courses Priorities are not Selected😢");
      return;
    }
    if (!image) {
      toast.error("Courses Priorities are not Selected😢");
      return;
    }
    if (!courseCategories) {
      toast.error("Courses courseCategories are not Selected😢");
      return;
    }
    try {
      if (
        idSubjects &&
        subjectName &&
        course_name &&
        courses_desc &&
        idTeachers &&
        teachersName &&
        idCoursesPriorities &&
        priority &&
        price &&
        courseCategories &&
        image
      ) {
        const newToastId = toast.loading("Waiting...");
        const formData = new FormData();
        formData.append("idSubjects", idSubjects);
        formData.append("course_name", course_name);
        formData.append("course_desc", courses_desc);
        formData.append("idTeachers", idTeachers);
        formData.append("price", price);
        formData.append("duration", duration);
        formData.append("idCoursesPriorities", idCoursesPriorities);
        formData.append("image", image);
        formData.append("idCourseCategories", courseCategories);
        const response = await axiosInstance.post(
          "/courses/postCourses",
          formData
        );
        toast.dismiss(newToastId);
        if (response.status === 200) {
          if (toastId) {
            toast.dismiss(toastId);
          }
          const successToastId = toast.success(
            "Courses saved successfully!🤩",
            {
              duration: 1000,
            }
          );
          setToastId(successToastId);
          // Course Api Call
          getCoursesFormApi();
        } else {
          toast.error("One or Many Field Empty 😢");
        }
      }
    } catch (error) {
      toast.error("Sorry😢 Server Problem Can't Courses 😢");
    }
  };

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Create Course
        </h1>
        <Toaster />

        {/* Product Name */}
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Subject Name
          </label>
          <select
            onChange={(event) => handleChangeSubject(event.target.value)}
            value={subjectName}
            required={true}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter subject name"
          >
            {subjectData &&
              subjectData.map((subject) => (
                <option key={subject.idSubjects} value={subject.name}>
                  {subject.name}
                </option>
              ))}
          </select>
        </div>
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Couses Name
          </label>
          <input
            type="text"
            onChange={(event) => setCourseTitle(event.target.value)}
            value={course_name}
            required={true}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter subject name"
          />
        </div>
        {/* Product Description */}
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Couses Description
          </label>
          <ReactQuill
            theme="snow"
            onChange={setCoursesDescription}
            value={courses_desc}
            required={true}
            placeholder="Write product description..."
            className="bg-white rounded-lg"
          />
        </div>

        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Teacher Name
          </label>
          <input
            type="text"
            onChange={(event) => handleChangeTeacher(event.target.value)}
            value={teachersName}
            required={true}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter Teacher name"
            list="allTeacher"
          />
          <datalist id="allTeacher">
            {teacherData &&
              teacherData.map((teacher) => (
                <option key={teacher.idTeachers} value={teacher.name}>
                  {teacher.name}
                </option>
              ))}
          </datalist>
        </div>

        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Price
          </label>
          <input
            type="number"
            onChange={(event) => setPrice(event.target.value)}
            value={price}
            required={true}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter price"
          />
        </div>
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Duration
          </label>
          <input
            type="number"
            onChange={(event) => setDuration(event.target.value)}
            value={duration}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter discount price"
          />
        </div>
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Course Priorities
          </label>
          <input
            type="text"
            onChange={(event) =>
              handleChangeCoursesPriority(event.target.value)
            }
            value={priority}
            required={true}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter Teacher name"
            list="priorityData"
          />
          <datalist id="priorityData">
            {priorityData &&
              priorityData.map((priority) => (
                <option
                  key={priority.idCoursesPriorities}
                  value={priority.priority}
                >
                  {priority.priority}
                </option>
              ))}
          </datalist>
        </div>

        {/* Image Upload and Preview */}
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Course Image
          </label>
          <div className="flex items-center gap-4">
            <label className="flex items-center justify-center w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500">
              <FaPhotoVideo className="text-3xl text-gray-400" />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageFileChange}
                className="hidden"
                ref={imageRef}
              />
            </label>
            {imagePreview && (
              <div className="w-24 h-24 rounded-lg overflow-hidden">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Course Type
          </label>
          <select
            required={true}
            onChange={(event) => setCourseCategries(event.target.value)}
            value={courseCategories}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {courseCategory &&
              courseCategory.map((courseCateroy) => (
                <option
                  key={courseCateroy.idCourseCategories}
                  value={courseCateroy.idCourseCategories}
                >
                  {courseCateroy.courseCategories}
                </option>
              ))}
          </select>
        </div>

        {/* Save Button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={hnadlePostCourse}
            className="bg-blue-600 text-white w-full px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
          >
            Save Course
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateCourse;
