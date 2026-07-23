import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css"; // Import Quill styles

const BlogPost = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [userName, setUserName] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });

  useEffect(() => {
    getAllBlogs();
  }, []);

  const getAllBlogs = async () => {
    try {
      const response = await axiosInstance.get("/blogs/getAll");
      const datas = response.data;

      setBlogs(datas);
    } catch (error) {
      console.log("Error in Blog get data", error);
    }
  };
  // Handle image upload and preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file)); // Generate image preview URL
    }
  };

  // http://194.233.87.22:6969/api/blogs/postBlogs
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle form submission here
    try {
      if (!title || !description || !userName || image) {
        toast.error("someting you miss");
        return;
      }

      const payload = {
        title,
        description,
        userName,
        image,
      };
      const response = await axiosInstance.post("/blogs/postBlogs", payload);
      const saveBlog = response.data;
      console.log(payload);

      setBlogs([...blogs, saveBlog]);
      toast.success("New Blog added");
    } catch (error) {
      toast.error("something error in the server");
      console.log("Error in post blogs", error);
    }
  };

  const handleUpdate = async () => {};

  const handleDelete = async () => {};

  const handleUpdateDataRetive = (data) => {
    setTitle(data.title);
    setDescription(data.description);
    setImage(data.Image?.image);
    setUserName(data.userName);
  };

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 flex flex-col gap-y-4 items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-2xl">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Upload a New Blog Post
        </h1>
        <form onSubmit={handleSubmit}>
          {/* Title Input */}
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="title"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter the title"
              required
            />
          </div>

          {/* Author Input */}
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="author"
            >
              Author
            </label>
            <input
              type="text"
              id="author"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter the author's name"
              required
            />
          </div>

          {/* Rich Text Editor for Content */}
          <div className="mb-4">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="content"
            >
              Content
            </label>
            <ReactQuill
              value={description}
              onChange={setDescription}
              className="bg-white rounded-lg"
              placeholder="Write your content here"
              modules={{
                toolbar: [
                  [{ header: [1, 2, 3, false] }],
                  ["bold", "italic", "underline", "strike"],
                  [{ list: "ordered" }, { list: "bullet" }],
                  ["link", "image"],
                  ["clean"],
                ],
              }}
            />
          </div>

          {/* Image Upload and Preview */}
          <div className="mb-6">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="image"
            >
              Upload Image
            </label>
            <input
              type="file"
              id="image"
              onChange={handleImageChange}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              accept="image/*"
              required
            />
            {imagePreview && (
              <div className="mt-4">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Upload Post
          </button>
        </form>
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md w-[680px]">
        <h2 className="text-xl font-semibold mb-4">Blogs List</h2>
        <table className="w-full border mt-2 max-h-[60vh] overflow-y-auto">
          <thead>
            <tr>
              <th className="text-left p-2">item</th>
              <th className="text-left p-2">Title</th>
              <th className="text-left p-2">Auther</th>
              <th className="text-left p-2">Image</th>
              <th className="text-left p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog, inx) => (
              <tr
                key={blog.idBlogs}
                onClick={() => handleUpdateDataRetive(blog)}
                className="border-b hover:bg-gray-100"
              >
                <td className="p-2">{inx + 1}</td>
                <td className="p-2">{blog.title}</td>
                <td className="p-2">{blog.userName}</td>
                <td className="p-2">{blog?.Image?.image}</td>
                <td className="p-2 text-yellow-600 hover:text-yellow-700 flex items-center gap-2">
                  {/* <button
                    onClick={() => handleDataFiled(word)}
                    className="text-yellow-600 hover:text-yellow-700 mr-2 cursor-pointer"
                    disabled={loading}
                  >
                    Edit
                  </button> */}
                  edit
                  <button
                    // onClick={(e) => openDeleteDialog(e, word)}
                    className="text-red-500 hover:text-red-600 cursor-pointer"
                    // disabled={loading}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BlogPost;
