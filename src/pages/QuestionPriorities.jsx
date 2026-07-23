import { useState, useEffect } from "react";
import axios from "axios";
import { BiReset, BiSolidBookAdd } from "react-icons/bi";
import { MdDeleteForever, MdEditSquare } from "react-icons/md";
import toast from "react-hot-toast";

const QuestionPriorities = () => {
  const [data, setData] = useState([]);
  const [priority, setPriority] = useState("");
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
      const response = await axiosInstance.get("/questionPriorities/getAll");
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
      await axiosInstance.post(
        "/questionPriorities/postQuestionPrioritiesBook",
        { priority }
      );
      toast.success("Add new Priority");
      setPriority("");
      fetchData();
    } catch (error) {
      console.error("Error posting data:", error);
    }
  };

  // Handle PUT (Update)
  const handleUpdate = async () => {
    try {
      await axiosInstance.put(
        "/questionPriorities/updateQuestionPrioritiesByID",
        {
          idQuestionsPriorities: editId,
          priority,
        }
      );
      toast.success("Updated success");
      setIsEditModalOpen(false);
      setPriority("");
      fetchData();
    } catch (error) {
      console.error("Error updating data:", error);
    }
  };

  // Handle DELETE
  const handleDelete = async () => {
    try {
      await axiosInstance.delete(
        `/questionPriorities/deleteQuestionPrioritiesByID?idQuestionsPriorities
=${deleteId}`
      );
      toast.success("deleted success");
      setIsDeleteModalOpen(false);
      fetchData();
    } catch (error) {
      console.error("Error deleting data:", error);
    }
  };

  // Open Edit Modal
  const openEditModal = (item) => {
    setEditId(item.idQuestionsPriorities);
    setPriority(item.priority);
    setIsEditModalOpen(true);
  };

  // Open Delete Modal
  const openDeleteModal = (id) => {
    setDeleteId(id);
    setIsDeleteModalOpen(true);
  };

  const handleReset = async () => {
    setPriority("");
    setEditId("");
  };

  console.log(deleteId);

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-6">
      <h1 className="text-3xl text-center font-bold text-gray-800 mb-4">
        Priority Setup
      </h1>
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-6 ">
        <div className="flex flex-col items-center justify-center">
          <span className="text-xl font-semibold text-gray-700 mb-2">
            Priority Name
          </span>
          <input
            type="text"
            onChange={(event) => setPriority(event.target.value)}
            value={priority}
            className="w-full max-w-md h-10 p-2 rounded-md border border-gray-300 bg-white text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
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
              <th className="py-2 px-4">Priority</th>
              <th className="py-2 px-4">Actions</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {data.map((item) => (
              <tr
                key={item.idQuestionsPriorities}
                className={`cursor-pointer ${
                  editId === item.idQuestionsPriorities
                    ? "bg-blue-100"
                    : "hover:bg-gray-100"
                }`}
              >
                <td className="py-2 px-4 border">
                  {item.idQuestionsPriorities}
                </td>
                <td className="py-2 px-4 border">{item.priority}</td>
                <td className="py-2 px-4 border flex items-center justify-center">
                  <button
                    onClick={() => openEditModal(item)}
                    className="bg-yellow-500 text-white p-1 rounded mr-2  flex items-center"
                  >
                    <MdEditSquare className="mr-2" />
                    Edit
                  </button>
                  <button
                    onClick={() => openDeleteModal(item.idQuestionsPriorities)}
                    className="bg-red-500 text-white p-1 rounded flex items-center"
                  >
                    <MdDeleteForever className="mr-2" />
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
            <h2 className="text-xl font-bold mb-4">Edit Priority</h2>
            <input
              type="text"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="border p-2 mb-4 w-full"
            />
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
            <p>Are you sure you want to delete this priority?</p>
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

export default QuestionPriorities;
