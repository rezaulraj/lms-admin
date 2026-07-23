import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const ViewCourse = () => {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showCourseContent, setShowCourseContent] = useState(false);
  const [isVideoPoppedUp, setVideoPopUp] = useState(false);
  const [selectedVideoUrl, setSelectedVideoUrl] = useState("");
  const [showUpdatePopup, setShowUpdatePopup] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [idChapters, setIdChapters] = useState(null);
  const [chapterName, setChapterName] = useState("");
  const [chapterData, setChapterData] = useState([]);
  const [allCourses, setAllCourses] = useState([]);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    video_name: "",
    video_type: "mp4",
    video_url: "",
    duration: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);

  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });

  const fetchData = async () => {
    try {
      const [coursesRes, chaptersRes, videosRes] = await Promise.all([
        axiosInstance.get("/courses/getAll"),
        axiosInstance.get("/chapters/getAll"),
        axiosInstance.get("/videos/getAll"),
      ]);

      setAllCourses(coursesRes.data);
      setChapterData(chaptersRes.data);

      // Group videos by course
      const courseMap = new Map();
      videosRes.data.forEach((video) => {
        const courseId = video.Chapter?.Course?.idCourses;
        if (courseId) {
          if (!courseMap.has(courseId)) {
            courseMap.set(courseId, {
              ...video.Chapter.Course,
              videos: [],
            });
          }
          courseMap.get(courseId).videos.push(video);
        }
      });

      // Include courses without videos
      const combinedCourses = coursesRes.data.map((course) => ({
        ...course,
        videos: courseMap.get(course.idCourses)?.videos || [],
      }));

      setCourses(combinedCourses);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Failed to load data.");
    }
  };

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

  // Delete a video by ID
  const handleDelete = async (id) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this video?"
      );
      if (confirmDelete) {
        await axiosInstance.delete(`/videos/delete?idVideos=${id}`);
        toast.success("Video deleted successfully!");
        fetchData();
      }
    } catch (error) {
      console.log("Error deleting video:", error.message);
      toast.error("Failed to delete video.");
    }
  };

  // Open video popup
  const openVideoPopup = (videoUrl) => {
    setSelectedVideoUrl(videoUrl);
    setVideoPopUp(true);
  };

  // Show course content in popup
  const showContent = (course) => {
    setSelectedCourse(course);
    setShowCourseContent(true);
  };

  // Open update popup and set initial form data
  const handleUpdate = (video) => {
    setSelectedVideo(video);
    setFormData({
      video_name: video.video_name,
      video_type: video.video_type,
      video_url: video.video_url,
      duration: video.duration,
    });
    setChapterName(video?.Chapter?.name);
    setIdChapters(video.idChapters);
    setShowUpdatePopup(true);
  };

  console.log("chaptername", chapterName);
  console.log("chapterid", idChapters);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle file selection for PDF upload
  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  // Submit the updated video data
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("video_name", formData.video_name);
      formDataToSend.append("video_type", formData.video_type);
      formDataToSend.append("duration", formData.duration);
      formDataToSend.append("idChapters", idChapters);

      if (formData.video_type === "pdf" && selectedFile) {
        formDataToSend.append("video_file", selectedFile);
      } else {
        formDataToSend.append("video_url", formData.video_url);
      }

      await axiosInstance.put(
        `/videos/update/${selectedVideo.idVideos}`,
        formDataToSend,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Video updated successfully!");
      setShowUpdatePopup(false);
      fetchData();
    } catch (error) {
      console.log("Error updating video:", error.message);
      toast.error("Failed to update video.");
    }
  };

  const handleRedired = () => {
    navigate("/content/uplode");
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-4">
      <div className="bg-white rounded-lg shadow-md overflow-auto">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">ID</th>
              <th className="p-2">Course Title</th>
              <th className="p-2">Number of Videos</th>
              <th className="p-2">Status</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course, index) => (
              <tr key={course.idCourses} className="border-b">
                <td className="p-2">{index + 1}</td>
                <td className="p-2">{course.course_name}</td>
                <td className="p-2">{course.videos.length}</td>
                <td className="p-2">
                  {course.videos.length === 0 ? (
                    <span className="text-red-500">No videos uploaded</span>
                  ) : (
                    <span className="text-green-500">Ready</span>
                  )}
                </td>
                <td className="p-2">
                  <button
                    onClick={() => {
                      setSelectedCourse(course);
                      setShowCourseContent(true);
                    }}
                    className="bg-blue-400 p-1 shadow-md rounded-md text-white hover:bg-blue-500"
                  >
                    {course.videos.length > 0 ? "View Content" : "Add Content"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Course Content Popup */}
      {showCourseContent && selectedCourse && (
        <div className="fixed inset-0 w-full h-full flex items-center justify-center z-50">
          <div
            className="absolute inset-0 w-full h-full bg-black/50"
            onClick={() => setShowCourseContent(false)}
          ></div>
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-6xl max-h-[95vh] overflow-y-auto relative">
            <button
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
              onClick={() => setShowCourseContent(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
            </button>

            <h2 className="text-2xl font-bold mb-4">{selectedCourse.name}</h2>
            <p className="text-gray-600 mb-6">{selectedCourse.description}</p>
            {selectedCourse.videos.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-lg text-gray-500">
                  No content uploaded yet.
                </p>
                <button
                  className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                  onClick={() => handleRedired()}
                >
                  Upload Content
                </button>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2">ID</th>
                    <th className="p-2">Video Name</th>
                    <th className="p-2">Type</th>
                    <th className="p-2">Chapter</th>
                    <th className="p-2">Content</th>
                    <th className="p-2">Duration</th>
                    <th className="p-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedCourse.videos.map((video, indx) => (
                    <tr key={video.idVideos} className="border-b">
                      <td className="p-2">{indx + 1}</td>
                      <td className="p-2">{video.video_name}</td>
                      <td className="p-2">{video.video_type}</td>
                      <td className="p-2">{video.Chapter?.name}</td>
                      <td className="p-2">
                        {video?.video_type === "mp4" && (
                          <button
                            onClick={() => openVideoPopup(video.video_url)}
                            className="w-16 h-16 rounded-full duration-150 bg-blue-500 hover:bg-blue-600 ring-offset-2 focus:ring text-white"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              className="w-6 h-6 m-auto"
                            >
                              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                            </svg>
                          </button>
                        )}
                        {video?.video_type === "pdf" && (
                          <a
                            href={video.video_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 hover:underline"
                          >
                            View PDF
                          </a>
                        )}
                        {video?.video_type === "text" && (
                          <a
                            href={video.video_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-500 hover:underline"
                          >
                            View Text
                          </a>
                        )}
                      </td>
                      <td className="p-2">{video.duration}</td>
                      <td className="p-2">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleUpdate(video)}
                            className="bg-blue-400 p-1 shadow-md rounded-md text-white hover:bg-blue-500"
                          >
                            Update
                          </button>
                          <button
                            onClick={() => handleDelete(video.idVideos)}
                            className="hover:bg-red-700 bg-transparent p-1 shadow-md rounded-md text-red-500 hover:text-white"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* Video Popup */}
      {isVideoPoppedUp && (
        <div className="fixed inset-0 w-full h-full flex items-center justify-center z-50">
          <div
            className="absolute inset-0 w-full h-full bg-black/50"
            onClick={() => setVideoPopUp(false)}
          ></div>
          <div className="px-4 relative">
            <button
              className="w-12 h-12 mb-5 rounded-full duration-150 bg-gray-800 hover:bg-gray-700 text-white"
              onClick={() => setVideoPopUp(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-5 h-5 m-auto"
              >
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
            </button>
            <video
              className="rounded-lg w-full max-w-2xl"
              controls
              autoPlay={true}
            >
              <source src={selectedVideoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      )}

      {/* Update Video Popup */}
      {showUpdatePopup && selectedVideo && (
        <div className="fixed inset-0 w-full h-full flex items-center justify-center z-50">
          <div
            className="absolute inset-0 w-full h-full bg-black/50"
            onClick={() => setShowUpdatePopup(false)}
          ></div>
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-2xl relative">
            <button
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center"
              onClick={() => setShowUpdatePopup(false)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
            </button>

            <h2 className="text-2xl font-bold mb-4">Update Video Content</h2>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-4 mb-4">
                <div>
                  <label className="block text-gray-700 mb-2">
                    Content Name
                  </label>
                  <input
                    type="text"
                    name="video_name"
                    value={formData.video_name}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    Content Type
                  </label>
                  <select
                    name="video_type"
                    value={formData.video_type}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded"
                    required
                  >
                    <option value="mp4">Video (URL)</option>
                    <option value="pdf">PDF</option>
                    <option value="text">Text</option>
                  </select>
                </div>

                {formData.video_type === "pdf" ? (
                  <div>
                    <label className="block text-gray-700 mb-2">PDF File</label>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="w-full p-2 border rounded"
                      required={!formData.video_url}
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Current file: {selectedVideo.video_url.split("/").pop()}
                    </p>
                  </div>
                ) : (
                  <div>
                    <label className="block text-gray-700 mb-2">
                      {formData.video_type === "mp4"
                        ? "Video URL"
                        : "Content URL"}
                    </label>
                    <input
                      type="url"
                      name="video_url"
                      value={formData.video_url}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded"
                      required
                    />
                  </div>
                )}

                <div>
                  <label className="block text-gray-700 mb-2">
                    Duration (minutes)
                  </label>
                  <input
                    type="number"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    className="w-full p-2 border rounded"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">Chapter ID</label>
                  <input
                    name="idChapters"
                    className="w-full p-2 border rounded"
                    required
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

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowUpdatePopup(false)}
                  className="bg-gray-400 p-2 rounded-md text-white hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-blue-500 p-2 rounded-md text-white hover:bg-blue-600"
                >
                  Update Content
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ViewCourse;
