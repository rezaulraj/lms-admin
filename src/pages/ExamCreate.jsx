import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { BiSolidBookAdd, BiReset } from "react-icons/bi";

const ExamCreate = () => {
  const [data, setData] = useState([]);
  const [examName, setExamName] = useState("");
  const [price, setPrice] = useState("");
  const [isActive, setIsActive] = useState(false); // Default to false
  const [editId, setEditId] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });
  // Fetch all data
  const fetchData = async () => {
    try {
      const response = await axiosInstance.get("/exams/getAll");
      setData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle POST (Create)
  const handlePost = async () => {
    try {
      if (!examName || !price) {
        toast.error("someting is messing");
        return;
      }
      await axiosInstance.post("/exams/postExams", {
        examName,
        price,
        isActive,
      });
      toast.success("New Exam added");
      setExamName("");
      setIsActive(false); // Reset isActive to false
      fetchData();
    } catch (error) {
      console.error("Error posting data:", error);
      toast.error("Failed to add exam");
    }
  };

  // Handle PUT (Update)
  const handleUpdate = async () => {
    try {
      await axiosInstance.put("/exams/updateExamsByID", {
        idExams: editId,
        examName,
        isActive,
      });
      toast.success("Exam updated successfully");
      setIsEditModalOpen(false);
      setExamName("");
      setIsActive(false); // Reset isActive to false
      fetchData();
    } catch (error) {
      console.error("Error updating data:", error);
      toast.error("Failed to update exam");
    }
  };

  // Handle DELETE
  const handleDelete = async () => {
    try {
      await axiosInstance.delete(`/exams/deleteExamsByID?idExams=${deleteId}`);
      toast.success("Exam deleted successfully");
      setIsDeleteModalOpen(false);
      fetchData();
    } catch (error) {
      console.error("Error deleting data:", error);
      toast.error("Failed to delete exam");
    }
  };

  // Open Edit Modal
  const openEditModal = (item) => {
    setEditId(item.idExams);
    setExamName(item.examName);
    setIsActive(item.isActive || false); // Set isActive from the item
    setIsEditModalOpen(true);
  };

  // Open Delete Modal
  const openDeleteModal = (id) => {
    setDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  // Reset Form
  const handleReset = () => {
    setExamName("");
    setIsActive(false);
    setEditId(null);
  };

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-6">
      <h1 className="text-3xl text-center font-bold text-gray-800 mb-4">
        Exam Setup
      </h1>
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-6">
        <div className="flex flex-col items-center justify-center">
          <span className="text-xl font-semibold text-gray-700 mb-2">
            Exam Name
          </span>
          <input
            type="text"
            onChange={(event) => setExamName(event.target.value)}
            value={examName}
            className="w-full max-w-md h-10 p-2 rounded-md border border-gray-300 bg-white text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="flex flex-col items-center justify-center">
          <span className="text-xl font-semibold text-gray-700 mb-2">
            Price
          </span>
          <input
            type="number"
            onChange={(event) => setPrice(event.target.value)}
            value={price}
            className="w-full max-w-md h-10 p-2 rounded-md border border-gray-300 bg-white text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* isActive Toggle */}
        <div className="flex items-center justify-center mt-4">
          <label className="flex items-center cursor-pointer">
            <span className="mr-2 text-gray-700">Is Active:</span>
            <div className="relative">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="sr-only"
              />
              <div
                className={`block w-14 h-8 rounded-full ${
                  isActive ? "bg-blue-500" : "bg-gray-400"
                }`}
              ></div>
              <div
                className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${
                  isActive ? "transform translate-x-6" : ""
                }`}
              ></div>
            </div>
          </label>
        </div>

        <div className="flex space-x-4 items-center justify-center mt-6">
          <button
            onClick={handlePost}
            className="flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <BiSolidBookAdd className="mr-2" />
            Add
          </button>

          <button
            onClick={handleReset}
            className="flex items-center justify-center px-4 py-2 bg-gray-500 text-white rounded-lg shadow-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            <BiReset className="mr-2" />
            Reset
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="max-w-4xl mx-auto mt-8 bg-white rounded-lg shadow-xl p-6">
        <table className="w-full border-collapse">
          <thead className="bg-gray-200 sticky top-0">
            <tr className="font-bold divide-x">
              <th className="py-2 px-4">ID</th>
              <th className="py-2 px-4">Exam Name</th>
              <th className="py-2 px-4">Price</th>
              <th className="py-2 px-4">Is Active</th>
              <th className="py-2 px-4">Actions</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {data.map((item) => (
              <tr key={item.idExams} className="border-t hover:bg-gray-200">
                <td className="py-2 px-4">{item.idExams}</td>
                <td className="py-2 px-4">{item.examName}</td>
                <td className="py-2 px-4">{item.price}</td>
                <td className="py-2 px-4">{item.isActive ? "Yes" : "No"}</td>
                <td className="py-2 px-4">
                  <button
                    onClick={() => openEditModal(item)}
                    className="bg-yellow-500 text-white p-1 rounded mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => openDeleteModal(item.idExams)}
                    className="bg-red-500 text-white p-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-4 rounded">
            <h2 className="text-xl font-bold mb-4">Edit Exam</h2>
            <input
              type="text"
              value={examName}
              onChange={(e) => setExamName(e.target.value)}
              placeholder="exam name"
              className="border p-2 mb-4 w-full"
            />
            <input
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="exam price"
              className="border p-2 mb-4 w-full"
            />
            <div className="flex items-center mb-4">
              <label className="flex items-center cursor-pointer">
                <span className="mr-2 text-gray-700">Is Active:</span>
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="sr-only"
                  />
                  <div
                    className={`block w-14 h-8 rounded-full ${
                      isActive ? "bg-blue-500" : "bg-gray-400"
                    }`}
                  ></div>
                  <div
                    className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${
                      isActive ? "transform translate-x-6" : ""
                    }`}
                  ></div>
                </div>
              </label>
            </div>
            <div className="flex justify-end">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="bg-gray-500 text-white p-2 rounded mr-2"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="bg-blue-500 text-white p-2 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-4 rounded">
            <h2 className="text-xl font-bold mb-4">Confirm Delete</h2>
            <p>Are you sure you want to delete this exam?</p>
            <div className="flex justify-end mt-4">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="bg-gray-500 text-white p-2 rounded mr-2"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="bg-red-500 text-white p-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamCreate;
