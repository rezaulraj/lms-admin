import axios from "axios";
import { Loader } from "lucide-react";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const VocabularySetup = () => {
  const [vocabularies, setVocabularies] = useState([]);
  const [formData, setFormData] = useState({
    idCategorys: null,
    title: "",
    image: null,
    types: "",
    forWhom: "",
    numberOfWords: "",
  });
  const [editId, setEditId] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [updateDialog, setUpdateDialog] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [selectedVocab, setSelectedVocab] = useState(null);
  const [loading, setLoading] = useState(false);
  const [categorys, setCategorys] = useState([]);

  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result }); // Set base64 string
        setImagePreview(reader.result); // Set image preview
      };
      reader.readAsDataURL(file); // Convert file to base64
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (
        !formData.idCategorys ||
        !formData.title ||
        !formData.types ||
        !formData.forWhom ||
        !formData.numberOfWords
      ) {
        toast.error("Something is missing");
        return;
      }

      const payload = {
        idCategorys: formData.idCategorys,
        title: formData.title,
        types: formData.types,
        forWhom: formData.forWhom,
        numberOfWords: formData.numberOfWords,
        image: formData.image, // If the image is a base64 string or URL
      };

      // Include idVocabs in the payload for updates
      if (editId) {
        payload.idVocabs = editId;
      }

      const url = editId ? `/vocabs/updateVocabs` : "/vocabs/postVocabs";
      const method = editId ? "put" : "post";

      setLoading(true);
      const response = await axiosInstance({
        url,
        method,
        data: payload, // Send JSON payload
        headers: {
          "Content-Type": "application/json", // Set content type to JSON
        },
      });

      if (editId) {
        setVocabularies(
          vocabularies.map((vocab) =>
            vocab.idVocabs === editId
              ? { ...formData, idVocabs: editId }
              : vocab
          )
        );
        setEditId(null);
      } else {
        setVocabularies([
          ...vocabularies,
          { ...formData, idVocabs: response.data.idVocabs },
        ]);
      }

      setFormData({
        idCategorys: null,
        title: "",
        types: "",
        forWhom: "",
        numberOfWords: "",
        image: null,
      });
      setImagePreview(null);
      toast.success(editId ? "Vocabulary updated" : "Vocabulary added");
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (vocab) => {
    setFormData({
      idVocabs: vocab.idVocabs,
      idCategorys: vocab.idCategorys,
      title: vocab.title,
      types: vocab.types,
      forWhom: vocab.forWhom,
      numberOfWords: vocab.numberOfWords,
      image: vocab.image, // Ensure this matches the API response
    });
    setEditId(vocab.idVocabs);
    setImagePreview(vocab.image ? vocab.image : null);
  };

  const handleDelete = async (id) => {
    try {
      setLoading(true);
      await axiosInstance.delete(`/vocabs/deleteVocabs?idVocabs=${id}`);
      setVocabularies(vocabularies.filter((vocab) => vocab.idVocabs !== id)); // Use idVocabs
      setSelectedVocab(null);
      toast.success("Vocabulary deleted successfully");
    } catch (error) {
      console.error("Error:", error);
      toast.error("An error occurred while deleting the vocabulary.");
    } finally {
      setLoading(false);
    }
  };

  const deleteConfirmationDialog = (id) => {
    setSelectedVocab(id);
    setDeleteDialog(true);
  };

  const updateConfirmationDialog = (vocab) => {
    setSelectedVocab(vocab); // Pass the entire vocab object
    setUpdateDialog(true);
  };

  const getAllCategory = async () => {
    try {
      const response = await axiosInstance.get("/categorys/getAll");
      setCategorys(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast.error("Failed to fetch categories.");
    }
  };

  const fetchVocabSetupdata = async () => {
    try {
      const response = await axiosInstance.get("/vocabs/getAll");
      const categoryData = response.data;
      setVocabularies(categoryData);
    } catch (error) {
      console.log("Error in getAll Category api for VocabSetup page", error);
    }
  };

  useEffect(() => {
    getAllCategory();
    fetchVocabSetupdata();
  }, []);

  console.log("vocab", formData);
  console.log("editId", editId);

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">
        Vocabulary Manager
      </h1>
      <div className="max-w-4xl mx-auto">
        {/* Form Section */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-lg shadow-md mb-8"
        >
          <h2 className="text-xl font-semibold mb-4">Add/Edit Vocabulary</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Form fields */}
            <div>
              <label className="block text-sm font-medium mb-1">Category</label>
              <select
                name="idCategorys"
                value={formData.idCategorys}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              >
                <option value="">Select Category</option>
                {categorys &&
                  categorys.map((category) => (
                    <option
                      key={category.idCategorys}
                      value={category.idCategorys}
                    >
                      {category.name} - {category.vocabType}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Image</label>
              <input
                type="file"
                name="image"
                onChange={handleImageChange}
                className="w-full p-2 border rounded"
              />
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="mt-2 w-20 h-20 object-cover rounded"
                />
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Type</label>
              <select
                name="types"
                value={formData.types}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              >
                <option value="">Select Label</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Who Takes
              </label>
              <input
                type="text"
                name="forWhom"
                value={formData.forWhom}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Number of Words
              </label>
              <input
                type="number"
                name="numberOfWords"
                value={formData.numberOfWords}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="mt-4 w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 flex items-center justify-center"
            disabled={loading}
          >
            {loading ? (
              <Loader className="size-8 animate-spin" />
            ) : editId ? (
              "Update"
            ) : (
              "Save"
            )}
          </button>
        </form>

        {/* Vocabulary List Section */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Vocabulary List</h2>
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left p-2">Title</th>
                <th className="text-left p-2">Category</th>

                <th className="text-left p-2">Label</th>
                <th className="text-left p-2">Who Takes</th>
                <th className="text-left p-2">Number of Words</th>
                <th className="text-left p-2">Category</th>
                <th className="text-left p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vocabularies.map((vocab) => (
                <tr
                  key={vocab.idVocabs}
                  className="border-b hover:bg-gray-100 cursor-pointer"
                >
                  <td className="p-2">{vocab.title}</td>
                  <td className="p-2">{vocab.idCategorys}</td>
                  <td className="p-2">{vocab.types}</td>

                  <td className="p-2">{vocab.forWhom}</td>
                  <td className="p-2">{vocab.numberOfWords}</td>
                  <td className="p-2">
                    {vocab.Category?.name}-{vocab.Category?.vocabType}
                  </td>

                  <td className="p-2">
                    <button
                      onClick={() => updateConfirmationDialog(vocab)} // Pass the entire vocab object
                      className="text-yellow-600 hover:text-yellow-700 mr-2"
                      disabled={loading}
                    >
                      Update
                    </button>
                    <button
                      onClick={() => deleteConfirmationDialog(vocab.idVocabs)} // Use idVocabs
                      className="text-red-500 hover:text-red-600"
                      disabled={loading}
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

      {/* Update Confirmation Dialog */}
      {updateDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Confirm Update</h2>
            <p className="mb-4">
              Are you sure you want to update this vocabulary?
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => setUpdateDialog(false)}
                className="bg-gray-500 text-white p-2 rounded mr-2 hover:bg-gray-600"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  handleEdit(selectedVocab);
                  setUpdateDialog(false);
                }}
                className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                disabled={loading}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Confirm Delete</h2>
            <p className="mb-4">
              Are you sure you want to delete this vocabulary?
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => setDeleteDialog(false)}
                className="bg-gray-500 text-white p-2 rounded mr-2 hover:bg-gray-600"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  handleDelete(selectedVocab);
                  setDeleteDialog(false);
                }}
                className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
                disabled={loading}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VocabularySetup;
