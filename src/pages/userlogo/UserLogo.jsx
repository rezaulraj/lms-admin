import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const UserLogo = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [quiz, setQuiz] = useState("");
  const [quiz_mark, setQuizMark] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [idQuizes, setIdQuizes] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility
  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
  };

  const handleUpdate = async () => {};

  const handleEdit = (quiz) => {
    setIdQuizes(quiz.idQuizes);
    setQuiz(quiz.quiz);
    setQuizMark(quiz.quiz_mark);
    setImage(quiz.Image ? quiz?.Image?.image_url : "");
    setIsModalOpen(true); // Open the modal for editing
  };

  const handleDelete = async (quizId) => {};

  const resetForm = () => {
    setIdQuizes(null);
    setQuiz("");
    setQuizMark("");
    setImage("");
    setPreview("");
  };

  return (
    <div className="w-full min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Logo Update</h1>
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Logo Image
            </label>
            <input
              type="file"
              onChange={handleImageUpload}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
              accept="image/*"
            />
          </div>
          {preview && (
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Image Preview
              </label>
              <img
                src={preview}
                alt="Preview"
                className="mt-2 w-32 h-32 object-cover rounded-md"
              />
            </div>
          )}
          <div className="flex space-x-4">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              onClick={handleSubmit}
            >
              Add Logo
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
      <div className="max-w-4xl mx-auto mt-8">
        <h2 className="text-2xl font-bold mb-4">Logo</h2>
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Serial</th>

              <th className="py-2 px-4 border-b">Logo</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {quizzes.map((quiz) => (
              <tr key={quiz.idQuizes} className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b"></td>
                <td className="py-2 px-4 border-b"></td>
                <td className="py-2 px-4 border-b">
                  {quiz.Image && (
                    <img
                      src={quiz?.Image?.image_url}
                      alt="Quiz"
                      className="w-16 h-16 object-cover rounded-md"
                    />
                  )}
                </td>
                <td className="py-2 px-4 border-b space-x-2">
                  <button
                    onClick={() => handleEdit(quiz)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(quiz.idQuizes)}
                    className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for Update */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Update Logo</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Logo Image
                </label>
                <input
                  type="file"
                  onChange={handleImageUpload}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  accept="image/*"
                />
              </div>
              {preview && (
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Image Preview
                  </label>
                  <img
                    src={preview}
                    alt="Preview"
                    className="mt-2 w-32 h-32 object-cover rounded-md"
                  />
                </div>
              )}
              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={handleUpdate}
                  className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                >
                  Update Quiz
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserLogo;
