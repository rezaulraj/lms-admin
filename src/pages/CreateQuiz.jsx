import  { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const CreateQuiz = () => {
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

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      const response = await axiosInstance.get(`/quiz/getAll`);
      setQuizzes(response.data);
    } catch (error) {
      console.error("Error fetching quizzes:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const quizData = {
      quiz,
      quiz_mark,
      image: image ? { image } : null, // Assuming the API expects an image object
    };

    try {
      // Add new quiz
      await axiosInstance.post(`/quiz/postQuiz`, quizData);
      toast.success("New quiz added");
      fetchQuizzes();
      resetForm();
    } catch (error) {
      console.error("Error saving quiz:", error);
    }
  };

  const handleUpdate = async () => {
    const quizData = {
      idQuizes,
      quiz,
      quiz_mark,
      // image: image instanceof File ? { image } : { image_url: image },
    };
    try {
      // Update quiz
      await axiosInstance.put(`/quiz/updateQuizesByID`, quizData);
      toast.success("Quiz updated");
      fetchQuizzes();
      resetForm();
      setIsModalOpen(false); // Close the modal after update
    } catch (error) {
      console.error("Error updating quiz:", error);
    }
  };

  const handleEdit = (quiz) => {
    setIdQuizes(quiz.idQuizes);
    setQuiz(quiz.quiz);
    setQuizMark(quiz.quiz_mark);
    setImage(quiz.Image ? quiz?.Image?.image_url : "");
    setIsModalOpen(true); // Open the modal for editing
  };

  const handleDelete = async (quizId) => {
    if (window.confirm("Are you sure you want to delete this quiz?")) {
      try {
        await axiosInstance.delete(`/quiz/deleteQuizesByID?idQuizes=${quizId}`);
        toast.success("Quiz deleted successfully");
        fetchQuizzes();
      } catch (error) {
        console.error("Error deleting quiz:", error);
      }
    }
  };

  const resetForm = () => {
    setIdQuizes(null);
    setQuiz("");
    setQuizMark("");
    setImage("");
    setPreview("");
  };

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Quiz Management</h1>
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Quiz Name
            </label>
            <input
              type="text"
              value={quiz}
              onChange={(e) => setQuiz(e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Quiz Mark
            </label>
            <input
              type="number"
              value={quiz_mark}
              onChange={(e) => setQuizMark(e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Quiz Image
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
              Add Quiz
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
        <h2 className="text-2xl font-bold mb-4">Quizzes List</h2>
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Quiz Name</th>
              <th className="py-2 px-4 border-b">Quiz Mark</th>
              <th className="py-2 px-4 border-b">Image</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {quizzes.map((quiz) => (
              <tr key={quiz.idQuizes} className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b">{quiz.quiz}</td>
                <td className="py-2 px-4 border-b">{quiz.quiz_mark}</td>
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
            <h2 className="text-xl font-bold mb-4">Update Quiz</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Quiz Name
                </label>
                <input
                  type="text"
                  value={quiz}
                  onChange={(e) => setQuiz(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Quiz Mark
                </label>
                <input
                  type="number"
                  value={quiz_mark}
                  onChange={(e) => setQuizMark(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Quiz Image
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

export default CreateQuiz;
