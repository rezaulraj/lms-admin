import { useState, useEffect, useRef } from "react";
import { FaFilePdf } from "react-icons/fa6";
import { FaPhotoVideo } from "react-icons/fa";
import { BiSolidBookAdd } from "react-icons/bi";
import { MdEditSquare } from "react-icons/md";
import { toast, Toaster } from "react-hot-toast";
import axios from "axios";
const Courses = () => {
  const [toastId, setToastId] = useState(null);
  const [duration, setDuration] = useState("");
  const [videoType, setVideoType] = useState("mp-4");
  const [videoName, setVideoName] = useState("");
  const [video, setVideos] = useState("");
  const [videoPreview, setVideoPreview] = useState("");
  const [idChapters, setIdChapters] = useState(null);
  const [chapterName, setChapterName] = useState("");
  const [chapterData, setChapterData] = useState([]);

  const [getCourses, setGetCourses] = useState([]);
  const [idCourses, setIdCourses] = useState("");
  const [courseName, setCourseName] = useState("");
  const [vdo_cipher_video_id, setVideoCiperVideoId] = useState("");
  const [idQuizes, setIdQuizes] = useState();
  const [isChecked, setIsChecked] = useState(false);
  

  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });
  const fileInputRef = useRef(null);

  const handleImageFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideos(file);
      const reader = new FileReader();
      reader.onload = () => {
        setVideoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setVideos("");
    }
  };

  const handleUrlChange = (e) => {
    setVideos(e.target.value);
    setVideoPreview(e.target.value);
  };

  const handleTextChange = (e) => {
    setVideos(e.target.value);
    setVideoPreview(e.target.value);
  };

  // ========== Courses api ==================

  const getCoursesFormApi = async () => {
    try {
      const getCoursesData = await axiosInstance.get(`/courses/getAll`);
      const responseData = getCoursesData.data;
      setGetCourses(responseData);
    } catch (error) {
      console.log("getCourse From Api", error.message);
    }
  };

  // ========= Chapter api ================
  const getIdChapterFromApi = async () => {
    try {
      const getChapterData = await axiosInstance.get(`/chapters/getAll`);
      const responseData = getChapterData.data;
      setChapterData(responseData);
    } catch (error) {
      console.log("getChapter From Api", error.message);
    }
  };

  useEffect(() => {
    getCoursesFormApi();
    getIdChapterFromApi();
  }, []);

  const handleCourseChange = (value) => {
    const course = getCourses.find((c) => c.idCourses === value);
    if (course) {
      setIdCourses(course.idCourses);
      setCourseName(course.course_name);
    } else {
      setIdCourses("");
      setCourseName(value);
    }
  };

  // ============= onchange subject data ======================

  const handleChangeChapter = (value) => {
    const selectChapter = chapterData.find((c) => c.name === value);
    if (selectChapter) {
      setIdChapters(selectChapter.idChapters);
      setChapterName(selectChapter.name);
    } else {
      setIdChapters("");
      setChapterName(value);
    }
  };

  console.log(
    `idChapters,
        chapterName ,
        courseName ,
        videoName ,
        videoType ,
        video ,
        duration, veo_cyper`,

    idChapters,
    chapterName,
    courseName,
    videoName,
    videoType,
    video,
    duration,
    vdo_cipher_video_id
  );

  const handlePostVideos = async (event) => {
    if (event.detail > 1) {
      return;
    }
    if (!idChapters && !chapterName) {
      toast.error("Please Selected Any Chapter😢");
      return;
    }
    if (!courseName) {
      toast.error("Course name aren't Provite😢");
      return;
    }
    if (!videoName) {
      toast.error("Course description name aren't Provite😢");
      return;
    }

    if (!videoType) {
      toast.error("Content Type are not Selected😢");
      return;
    }
    if (!video) {
      toast.error("Content are not Selected😢");
      return;
    }
    if (!duration) {
      toast.error("Content duration are not Selected😢");
      return;
    }
    try {
      if (
        idChapters &&
        chapterName &&
        courseName &&
        videoName &&
        videoType &&
        video &&
        duration
      ) {
        const newToastId = toast.loading("Waiting...");
        const formData = new FormData();
        formData.append("video_name", videoName);
        formData.append("video_type", videoType);
        formData.append("idChapters", idChapters);
        formData.append("video_url", video);
        formData.append("duration", duration);
        formData.append("vdo_cipher_video_id", vdo_cipher_video_id);
        const response = await axiosInstance.post(
          "/videos/postVideos",
          formData
        );

        console.log("formData", formData);
        toast.dismiss(newToastId);
        if (response.status === 200) {
          if (toastId) {
            toast.dismiss(toastId);
          }
          const successToastId = toast.success(
            "Content Upload saved successfully!🤩",
            {
              duration: 1000,
            }
          );
          setToastId(successToastId);
          // Course Api Call
          getCoursesFormApi();
        } else {
          toast.error("Invalid Response 😢", response.status);
        }
      }
    } catch (error) {
      toast.dismiss();
      toast.error("Sorry😢 Server Problem Can't Courses 😢");
    }
  };

  const handleVideoId = (e) => {
    const url = e.target.value;
    setVideos(url);
    setVideoPreview(url);

    // Extract just the video ID (e.g., LH-S5v-D3hA)
    const videoId = url.split("v=")[1] || "";
    setVideoCiperVideoId(videoId);
  };

  console.log("vider", video, vdo_cipher_video_id);

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-4">
      <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
        Content Upload
      </h1>
      <Toaster />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white p-4 rounded-lg shadow-md">
          <label className="block text-sm font-medium text-gray-700">
            Content Name
          </label>
          <input
            type="text"
            className="w-full p-2 mt-1 border rounded-md"
            value={videoName}
            onChange={(e) => setVideoName(e.target.value)}
          />
        </div>

        <div className="bg-white p-4 rounded-lg shadow-md">
          <label className="block text-sm font-medium text-gray-700">
            Content Type
          </label>
          <select
            className="w-full p-2 mt-1 border rounded-md"
            value={videoType}
            onChange={(e) => setVideoType(e.target.value)}
          >
            <option>---select type----</option>
            <option value="video">Video</option>
            <option value="pdf">PDF</option>
            <option value="url">URL</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="bg-white p-4 rounded-lg shadow-md">
          <label className="block text-sm font-medium text-gray-700">
            Course Name
          </label>
          <input
            type="text"
            className="w-full p-2 mt-1 border rounded-md"
            value={courseName}
            onChange={(e) => handleCourseChange(e.target.value)}
            list="courses"
          />
          <datalist id="courses">
            {getCourses.map((course) => (
              <option key={course.idCourses} value={course.course_name} />
            ))}
          </datalist>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-md">
          <label className="block text-sm font-medium text-gray-700">
            Chapter
          </label>
          <input
            type="text"
            className="w-full p-2 mt-1 border rounded-md"
            value={chapterName}
            onChange={(e) => handleChangeChapter(e.target.value)}
            list="chapters"
          />
          <datalist id="chapters">
            {chapterData.map((chapter) => (
              <option key={chapter.idChapters} value={chapter.name} />
            ))}
          </datalist>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-md mb-4">
        <label className="block text-sm font-medium text-gray-700">
          Content Upload
        </label>
        {videoType === "video" || videoType === "pdf" ? (
          <div className="flex items-center justify-center p-4 border-2 border-dashed rounded-md mt-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageFileChange}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current.click()}
              className="flex items-center gap-2 p-2 bg-blue-500 text-white rounded-md"
            >
              {videoType === "video" ? <FaPhotoVideo /> : <FaFilePdf />}
              Upload {videoType === "video" ? "Video" : "PDF"}
            </button>
          </div>
        ) : (
          <input
            type="text"
            className="w-full p-2 mt-1 border rounded-md"
            placeholder="Enter URL"
            onChange={handleVideoId}
          />
        )}
      </div>
      {/* Preview Section */}
      <div className="bg-white p-4 rounded-lg shadow-md mb-4">
        <label className="block text-sm font-medium text-gray-700">
          Preview
        </label>
        <div className="mt-2">
          {videoType === "video" && videoPreview ? (
            <video
              src={videoPreview}
              controls
              className="w-full h-64 rounded-md"
            />
          ) : videoType === "pdf" && videoPreview ? (
            <iframe
              src={videoPreview}
              className="w-full h-64 rounded-md"
              title="PDF Preview"
            />
          ) : videoType === "url" && videoPreview ? (
            <a
              href={videoPreview}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline"
            >
              {videoPreview}
            </a>
          ) : (
            <p className="text-gray-500">No preview available.</p>
          )}
        </div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-md mb-4">
        <label className="block text-sm font-medium text-gray-700">
          Video Id
        </label>
        <input
          type="text"
          className="w-full p-2 mt-1 border rounded-md"
          value={vdo_cipher_video_id}
          onChange={(e) => setVideoCiperVideoId(e.target.value)}
        />
      </div>
      <div className="bg-white p-4 rounded-lg shadow-md mb-4">
        <div className="flex gap-x-2">
          <label htmlFor="" className="">
            checkbox
          </label>
          <input
            type="checkbox"
            id="quiz"
            checked={isChecked}
            onChange={() => setIsChecked(!isChecked)}
          />
        </div>
        <label className="block text-sm font-medium text-gray-700 ml-2">
          Quiz Name
        </label>

        <select
          className="w-full p-2 mt-1 border rounded-md"
          disabled={!isChecked} // Disable select if radio is not checked
          value={idQuizes}
          onChange={(e) => setIdQuizes(e.target.value)}
        >
          <option value="">--- Select -----</option>
          <option value="quiz1">Quiz 1</option>
          <option value="quiz2">Quiz 2</option>
        </select>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-md mb-4">
        <label className="block text-sm font-medium text-gray-700">
          Duration
        </label>
        <input
          type="text"
          className="w-full p-2 mt-1 border rounded-md"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />
      </div>

      <div className="flex justify-end gap-4">
        <button
          className="flex items-center gap-2 p-2 bg-green-500 hover:bg-green-600 shadow-md text-white rounded-md"
          onClick={handlePostVideos}
        >
          <BiSolidBookAdd />
          Add Content
        </button>
        <button className="flex items-center gap-2 p-2 shadow-md bg-transparent hover:bg-yellow-500 hover:text-white text-yellow-500 rounded-md">
          <MdEditSquare />
          Edit
        </button>
      </div>
    </div>
  );
};

export default Courses;
