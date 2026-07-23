import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

const Translation = () => {
  const [formData, setFormData] = useState({
    idVocabs: null,
    translation: "",
    meaning: "",
    mcqQuestion: "",
    mcqOptions: ["", "", "", ""],
    mcqAnswer: null, // Initialize as null (or a number)
    matchingOptions: ["", "", "", ""],
    matchingMeaningOptions: ["", "", "", ""],
    matchingAnswerOptions: [null, null, null, null], // Initialize as null (or numbers)
  });
  const [allTranslations, setAllTranslations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [idTranslations, setIdTranslations] = useState(null);
  const [vocabs, setVocabs] = useState([]);
  const [translations, setTranslations] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedWord, setSelectedWord] = useState(null);
  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });
  // Handle input changes for text fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle input changes for array fields (mcqOptions, matchingOptions, etc.)
  const handleArrayInputChange = (name, index, value) => {
    const updatedArray = [...formData[name]];
    updatedArray[index] = value;
    setFormData({
      ...formData,
      [name]: updatedArray,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate mcqAnswer (must be a valid index for mcqOptions)
    if (
      formData.mcqAnswer === null ||
      formData.mcqAnswer < 0 ||
      formData.mcqAnswer >= formData.mcqOptions.length
    ) {
      alert("Please select a valid MCQ Answer");
      return;
    }

    // Validate matchingAnswerOptions (must correspond to matchingOptions)
    if (
      formData.matchingAnswerOptions.some(
        (answer) =>
          answer === null ||
          answer < 0 ||
          answer >= formData.matchingOptions.length
      )
    ) {
      alert("Invalid Matching Answer Options");
      return;
    }
    // http://194.233.87.22:6969/api/wordBook/postWordBook
    // Log or send the data to an API
    console.log("Form Data:", formData);
    try {
      const response = await axiosInstance.post(
        "/translations/postTranslations",
        formData
      );
      const saveResponse = response.data;
      setTranslations([...translations, saveResponse]);
      toast.success("new synonoms and antnoms upload");
      setLoading(false);
    } catch (error) {
      toast.error("Someting is problem for uploading data");
      console.log("Error in post synonoms and aninoms upload", error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };
  // http://194.233.87.22:6969/api/vocabs/updateVocabs

  const handleUpdate = async (e) => {
    e.preventDefault();

    // Validate mcqAnswer (must be a valid index for mcqOptions)
    if (
      formData.mcqAnswer === null ||
      formData.mcqAnswer < 0 ||
      formData.mcqAnswer >= formData.mcqOptions.length
    ) {
      alert("Please select a valid MCQ Answer");
      return;
    }

    // Validate matchingAnswerOptions (must correspond to matchingOptions)
    if (
      formData.matchingAnswerOptions.some(
        (answer) =>
          answer === null ||
          answer < 0 ||
          answer >= formData.matchingOptions.length
      )
    ) {
      alert("Invalid Matching Answer Options");
      return;
    }
    // Log or send the data to an API
    console.log("Form Data:", formData);
    const payload = {
      ...formData,
      idTranslations,
    };
    try {
      await axiosInstance.put("/translations/updateTranslationsByID", payload);
      toast.success("update synonoms and antnoms upload");
      fetchTranslations();
      setLoading(false);
    } catch (error) {
      toast.error("Someting is problem for uploading data");
      console.log("Error in post synonoms and aninoms upload", error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDataFiled = (translation) => {
    console.log("data in input for update", translation);

    setFormData({
      idVocabs: translation.idVocabs,
      translation: translation.translation,
      meaning: translation.meaning,
      mcqQuestion: translation.mcqQuestion,
      mcqOptions: translation.mcqOptions,
      mcqAnswer: translation.mcqAnswer,
      matchingOptions: translation.matchingOptions,
      matchingMeaningOptions: translation.matchingMeaningOptions,
      matchingAnswerOptions: translation.matchingAnswerOptions,
    });
    setIdTranslations(translation.idTranslations);
  };

  const handleReset = (e) => {
    e.stopPropagation();
    setFormData({
      idVocabs: null,
      translation: "",
      meaning: "",
      mcqQuestion: "",
      mcqOptions: ["", "", "", ""],
      mcqAnswer: null, // Initialize as null (or a number)
      matchingOptions: ["", "", "", ""],
      matchingMeaningOptions: ["", "", "", ""],
      matchingAnswerOptions: [null, null, null, null], // Initialize as null (or numbers)
    });
    setIdTranslations(null);
  };

  const fetchVocabType = async () => {
    const response = await axiosInstance.get("/vocabs/getAll");
    setVocabs(response.data);
  };
  const fetchTranslations = async () => {
    try {
      const response = await axiosInstance.get("/translations/getAll");
      console.log("Fetched Translations:", response.data);
      setTranslations(response.data);
      setAllTranslations(response.data);
    } catch (error) {
      console.error("Error fetching Translations:", error);
    }
  };

  useEffect(() => {
    fetchVocabType();
    fetchTranslations();
  }, []);

  // useEffect(() => {
  //   console.log("formData updated:", formData);
  // }, [formData]);
  // http://194.233.87.22:6969/api/wordBook/deleteWordBook
  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(
        `/translations/deleteTranslationsByID?idTranslations=${id}`
      );
      setTranslations(
        translations.filter((translation) => translation.idTranslations !== id)
      );
      toast.success("Successfully deleted");
      setIsDialogOpen(false);
    } catch (error) {
      toast.error("Something problem in serversite");
      console.log("error in delete synonms and antnoms");
      setIsDialogOpen(false);
    }
  };
  const openDeleteDialog = (e, translation) => {
    e.stopPropagation();
    setSelectedWord(translation);
    setIsDialogOpen(true);
  };

  const handleSearchCategory = (type) => {
    if (!type) {
      setTranslations(allTranslations);
      return;
    }

    const filtered = allTranslations.filter(
      (item) => item?.Vocab?.Category?.vocabType === type
    );
    setTranslations(filtered);
  };
  return (
    <div className="w-full p-6 bg-gray-100 h-screen overflow-y-scroll space-y-4">
      <h1 className="text-3xl font-bold text-center mb-3">Translation Setup</h1>
      <form
        onSubmit={idTranslations ? handleUpdate : handleSubmit}
        className="space-y-4 max-w-4xl mx-auto shadow-md bg-white p-4"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Vocab Type
          </label>

          <select
            name="idVocabs"
            required
            value={formData.idVocabs}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            id=""
          >
            <option value="">-------------Select vocab types----------</option>
            {vocabs.map((vocab) => (
              <option key={vocab.idVocabs} value={vocab.idVocabs}>
                {vocab.title} - {vocab?.Category?.name} -{" "}
                {vocab?.Category?.vocabType}
              </option>
            ))}
          </select>
        </div>
        {/* Word */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Section
          </label>

          <select
            name="idVocabs"
            required
            value={formData.idVocabs}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            id=""
          >
            <option>-------------Select scetion----------</option>
            <option value="word pack1">word pack1</option>
            <option value="word pack2">word pack2</option>
            <option value="word pack3">word pack3</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Translation
          </label>
          <input
            type="text"
            name="translation"
            required
            value={formData.translation}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>

        {/* Meaning */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Meaning
          </label>
          <input
            type="text"
            name="meaning"
            required
            value={formData.meaning}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>
        {/* MCQ Question */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            MCQ Question
          </label>
          <input
            type="text"
            name="mcqQuestion"
            required
            value={formData.mcqQuestion}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>

        {/* MCQ Options */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            MCQ Options (4 options)
          </label>
          {formData.mcqOptions.map((option, index) => (
            <input
              key={index}
              type="text"
              required
              value={option}
              onChange={(e) =>
                handleArrayInputChange("mcqOptions", index, e.target.value)
              }
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          ))}
        </div>

        {/* MCQ Answer */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            MCQ Answer (index)
          </label>
          <select
            name="mcqAnswer"
            required
            value={formData.mcqAnswer ?? ""}
            onChange={(e) => {
              const value =
                e.target.value === "" ? null : parseInt(e.target.value, 10);
              setFormData({ ...formData, mcqAnswer: value });
            }}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          >
            <option value="">-------------Select options----------</option>
            {formData.mcqOptions.map((_, index) => (
              <option key={index} value={index}>
                Option {index + 1}
              </option>
            ))}
          </select>
        </div>

        {/* Matching Options */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Matching Options (4 options)
          </label>
          {formData.matchingOptions.map((option, index) => (
            <input
              key={index}
              type="text"
              required
              placeholder={`Matching Option ${index + 1}`}
              value={option}
              onChange={(e) =>
                handleArrayInputChange("matchingOptions", index, e.target.value)
              }
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          ))}
        </div>

        {/* Matching Meaning Options */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Matching Meaning Options (4 options)
          </label>
          {formData.matchingMeaningOptions.map((option, index) => (
            <input
              key={index}
              type="text"
              required
              placeholder={`Meaning Option ${index + 1}`}
              value={option}
              onChange={(e) =>
                handleArrayInputChange(
                  "matchingMeaningOptions",
                  index,
                  e.target.value
                )
              }
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            />
          ))}
        </div>

        {/* Matching Answer Options */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Matching Answer Options (4 indices)
          </label>
          {formData.matchingAnswerOptions.map((answer, index) => (
            <select
              key={index}
              required
              value={answer ?? ""}
              onChange={(e) => {
                const value =
                  e.target.value === "" ? null : parseInt(e.target.value, 10);
                const updatedAnswers = [...formData.matchingAnswerOptions];
                updatedAnswers[index] = value;
                setFormData({
                  ...formData,
                  matchingAnswerOptions: updatedAnswers,
                });
              }}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">-----------select your option-------</option>
              {formData.matchingOptions.map((_, optionIndex) => (
                <option key={optionIndex} value={optionIndex}>
                  Option {optionIndex + 1}
                </option>
              ))}
            </select>
          ))}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          {idTranslations ? "Update Data" : "Upload Data"}
        </button>
        <button
          onClick={() => handleReset(event)}
          className="ml-4 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Reset
        </button>
      </form>

      {/* Word List Section */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold mb-4">Word List</h2>
          <span className="flex items-center gap-2">
            <label htmlFor="" className="font-bold">
              Word Pack
            </label>
            <select
              name=""
              id=""
              className="mt-1 block w-80 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option>--select word pack--</option>
              <option value="wordpack1">Word Pack 1</option>
              <option value="wordpack2">Word Pack 2</option>
              <option value="wordpack3">Word Pack 3</option>
            </select>
          </span>
          <span className="flex items-center gap-2">
            <label htmlFor="" className="font-bold">
              Category
            </label>
            <select
              onChange={(e) => handleSearchCategory(e.target.value)}
              className="mt-1 block w-80 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            >
              <option value="">All</option>
              <option value="Premium">Premium</option>
              <option value="Freemium">Freemium</option>
            </select>
          </span>
        </div>
        <table className="w-full border mt-2 max-h-[60vh] overflow-y-auto">
          <thead>
            <tr>
              <th className="text-left p-2">Items</th>
              <th className="text-left p-2">Translation</th>
              <th className="text-left p-2">Meaning</th>
              <th className="text-left p-2">Category</th>
              <th className="text-left p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {translations.map((translation, indx) => (
              <tr
                key={translation.idWordBooks}
                onClick={() => handleDataFiled(translation)}
                className="border-b hover:bg-gray-100 cursor-pointer"
              >
                <td className="p-2">{indx + 1}</td>
                <td className="p-2">{translation.translation}</td>
                <td className="p-2">{translation.meaning}</td>
                <td className="p-2">
                  {translation.Vocab?.Category?.name}-
                  {translation.Vocab?.Category?.vocabType}
                </td>
                <td className="p-2 text-yellow-600 hover:text-yellow-700 flex items-center gap-2">
                  <span className="cursor-pointer">edit</span>
                  <button
                    onClick={(e) => openDeleteDialog(e, translation)}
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
      {isDialogOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Confirm Delete</h2>
            <p className="mb-4">
              Are you sure you want to delete the word "
              {selectedWord?.translation}"?
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => setIsDialogOpen(false)}
                className="bg-gray-500 text-white p-2 rounded mr-2 hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(selectedWord.idTranslations)}
                className="bg-red-500 text-white p-2 rounded hover:bg-red-600"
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

export default Translation;
