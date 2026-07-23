import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { BiReset, BiSolidBookAdd } from "react-icons/bi";
import { MdDeleteForever, MdEditSquare } from "react-icons/md";

const ChapterCreate = () => {
  const [toastId, setToastId] = useState(null);
  const [chapter, setChapter] = useState("");
  const [course_name, setCourseName] = useState("");
  const [course, setCourses] = useState([]);
  const [idCourses, setIdCourses] = useState("");
  const [chapterData, setChapterData] = useState(null);
  const [idChapters, setIdChapter] = useState(null);
  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });
  const getCoursesData = async () => {
    try {
      const getCourses = await axiosInstance.get(`/courses/getAll`);
      const responseData = getCourses.data;
      setCourses(responseData);
    } catch (error) {
      console.log("getCourses", error.message);
    }
  };

  const getChapters = async () => {
    try {
      const getChapter = await axiosInstance.get("/chapters/getAll");
      const responseChapter = getChapter.data;
      setChapterData(responseChapter);
    } catch (error) {
      console.log("getCoruse", error);
    }
  };

  useEffect(() => {
    getCoursesData();
    getChapters();
  }, []);

  const handleChangeCourses = (value) => {
    const selectCourse = course.find((c) => c.course_name === value);

    if (selectCourse) {
      setIdCourses(selectCourse.idCourses);
      setCourseName(selectCourse.course_name);
    } else {
      setIdCourses("");
      setCourseName(value);
    }
  };
  console.log("ID Courses", idCourses, course_name);

  // ================ Chapter Create =============================

  const handleCreateChapters = async (event) => {
    if (event.detail > 1) {
      return;
    }

    if (!idCourses && !course_name && !chapter) {
      toast.error("Can't leave empty field😢");
      return;
    }
    if (!course_name) {
      toast.error("Please Select any Course😢");
      return;
    }
    if (!chapter) {
      toast.error("Plese Write a New Chapter😢");
      return;
    }
    try {
      const response = await axiosInstance.post(`/chapters/postChapters`, {
        name: chapter,
        idCourses: idCourses,
      });
      if (response.status === 200) {
        if (toastId) {
          toast.dismiss(toastId);
        }
        const successToastId = toast.success("Chapter saved successfully!🤩", {
          duration: 1000,
        });
        getChapters();
        setToastId(successToastId);
        setIdCourses("");
        setCourseName("");
        setChapter("");
      }
    } catch (error) {
      toast.error("Sorry😢 Server Problem Can't Insert Chapter 😢");
    }
  };

  const handleUpdateChapters = async (event) => {
    if (event.detail > 1) {
      return;
    }

    if (!idCourses) {
      toast.error("Select a row");
      return;
    }
    if (!course_name && !chapter) {
      toast.error("Can't leave empty field😢");
      return;
    }
    if (!course_name) {
      toast.error("Please Select any Course😢");
      return;
    }
    if (!chapter) {
      toast.error("Plese Write a New Chapter😢");
      return;
    }
    try {
      const response = await axiosInstance.put(`/chapters/updateChapters`, {
        idChapters,
        name: chapter,
        idCourses: idCourses,
      });
      if (response.status === 200) {
        if (toastId) {
          toast.dismiss(toastId);
        }
        const successToastId = toast.success("Chapter saved successfully!🤩", {
          duration: 1000,
        });
        getChapters();
        setToastId(successToastId);
        setIdCourses("");
        setCourseName("");
        setChapter("");
      }
    } catch (error) {
      toast.error("Sorry😢 Server Problem Can't Insert Chapter 😢");
    }
  };

  // ==================== Delete Subject ======================
  const handleDeleteChapter = async (event) => {
    if (event.detail > 1) return;
    if (!idChapters) {
      toast.error("Please Select Any Row");
      return;
    }

    try {
      const response = await axiosInstance.delete(
        `/chapters/deleteChapters?idChapters=${idChapters}`
      );
      if (response.status === 200) {
        toast.dismiss(toastId);
        const successToastId = toast.success("Chapter Delete Successfully!", {
          duration: 1000,
        });
        getChapters();
        setToastId(successToastId);
        setIdCourses("");
        setCourseName("");
        setChapter("");
      }
    } catch (error) {
      toast.error("Sorry😢 Server Problem Can't Delete Subject 😢");
    }
  };

  const handleDataRetive = (item) => {
    setCourseName(item.name);
    setIdChapter(item.idChapters);
    setChapter(item.name);
  };

  const handleReset = () => {
    setCourseName("");
    setIdChapter("");
    setChapter("");
  };
  console.log("coursename, ichiper, chapter", course_name, idChapters, chapter);

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Create Chapter</h1>

      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-6">
        <div className="grid grid-cols-1 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Course Name
            </label>
            <input
              type="text"
              onChange={(event) => handleChangeCourses(event.target.value)}
              value={course_name}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
              list="allCourses"
            />
            <datalist id="allCourses">
              {course &&
                course.map((course) => (
                  <option key={course.idCourses} value={course.course_name}>
                    {course.course_name}
                  </option>
                ))}
            </datalist>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Chapter Name
            </label>
            <input
              type="text"
              onChange={(event) => setChapter(event.target.value)}
              value={chapter}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
        </div>

        <div className="flex justify-center space-x-4">
          <button
            onClick={handleCreateChapters}
            className="flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <BiSolidBookAdd className="mr-2" />
            Add
          </button>
          <button
            onClick={handleUpdateChapters}
            className="flex items-center justify-center px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          >
            <MdEditSquare className="mr-2" />
            Edit
          </button>
          <button
            onClick={handleDeleteChapter}
            className="flex items-center justify-center px-4 py-2 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <MdDeleteForever className="mr-2" />
            Delete
          </button>
          <button
            onClick={handleReset}
            className="flex items-center justify-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            <BiReset className="mr-2" />
            Reset
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-8 bg-white rounded-lg shadow-xl p-6">
        <h2 className="text-xl font-semibold text-indigo-900 mb-4">
          Chapater List
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-indigo-50">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium text-indigo-900">
                  ID
                </th>
                <th className="px-4 py-2 text-left text-sm font-medium text-indigo-900">
                  Course Name
                </th>
                <th className="px-4 py-2 text-left text-sm font-medium text-indigo-900">
                  Chapter Name
                </th>
              </tr>
            </thead>
            <tbody>
              {chapterData &&
                chapterData.map((cdata, index) => {
                  // Find the course object based on idCourses
                  const courseName = course.find(
                    (c) => c.idCourses === cdata.idCourses
                  )?.course_name;

                  return (
                    <tr
                      key={cdata.idChapters}
                      onClick={() => handleDataRetive(cdata)}
                      className="border-b hover:bg-gray-200 cursor-pointer"
                    >
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {index + 1}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {courseName || "Unknown Course"}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-700">
                        {cdata.name}
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ChapterCreate;
