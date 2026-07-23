import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const SynonymsAntinoyms = () => {
  const [formData, setFormData] = useState({
    idVocabs: null,
    idSection: "",
    word: "",
    meaning: "",
    synonyms: "",
    antonyms: "",
    tricks: "",
    sentence: "",
    mcqQuestion: "",
    mcqOptions: ["", "", "", ""],
    mcqAnswer: null, // Initialize as null (or a number)
    mcqTricks: "",
    matchingOptions: ["", "", "", ""],
    matchingMeaningOptions: ["", "", "", ""],
    matchingAnswerOptions: [null, null, null, null], // Initialize as null (or numbers)
  });
  const [allSynAnt, setAllSynAnt] = useState([]);
  const [loading, setLoading] = useState(true);
  const [idWordBooks, setIdWordBooks] = useState(null);
  const [vocabs, setVocabs] = useState([]);
  const [words, setWords] = useState([]);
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
        "/wordBook/postWordBook",
        formData
      );
      const saveResponse = response.data;
      setWords([...words, saveResponse]);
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
      idWordBooks,
    };
    try {
      await axiosInstance.put("/wordBook/updateWordBook", payload);
      toast.success("update synonoms and antnoms upload");
      setLoading(false);
      setIdWordBooks(null);
    } catch (error) {
      toast.error("Someting is problem for uploading data");
      console.log("Error in post synonoms and aninoms upload", error);
      setLoading(false);
    } finally {
      setLoading(false);
      setIdWordBooks(null);
    }
  };
  const handleDataFiled = (word) => {
    setFormData({
      idVocabs: word.idVocabs,
      word: word.word,
      meaning: word.meaning,
      synonyms: word.synonyms,
      antonyms: word.antonyms,
      tricks: word.tricks,
      sentence: word.sentence,
      mcqQuestion: word.mcqQuestion,
      mcqOptions: word.mcqOptions,
      mcqAnswer: word.mcqAnswer,
      mcqTricks: word.mcqTricks,
      matchingOptions: word.matchingOptions,
      matchingMeaningOptions: word.matchingMeaningOptions,
      matchingAnswerOptions: word.matchingAnswerOptions,
    });
    setIdWordBooks(word.idWordBooks);
  };

  const handleReset = (e) => {
    e.stopPropagation();
    setFormData({
      idVocabs: null,
      word: "",
      meaning: "",
      synonyms: "",
      antonyms: "",
      tricks: "",
      sentence: "",
      mcqQuestion: "",
      mcqOptions: ["", "", "", ""],
      mcqAnswer: null, // Initialize as null (or a number)
      mcqTricks: "",
      matchingOptions: ["", "", "", ""],
      matchingMeaningOptions: ["", "", "", ""],
      matchingAnswerOptions: [null, null, null, null], // Initialize as null (or numbers)
    });
    setIdWordBooks(null);
  };

  const fetchVocabType = async () => {
    const response = await axiosInstance.get("/vocabs/getAll");
    setVocabs(response.data);
  };
  const fetchWords = async () => {
    try {
      const response = await axiosInstance.get("/wordBook/getAll");
      console.log("Fetched words:", response.data);
      setWords(response.data);
      setAllSynAnt(response.data);
    } catch (error) {
      console.error("Error fetching words:", error);
    }
  };

  useEffect(() => {
    fetchVocabType();
    fetchWords();
  }, []);

  // useEffect(() => {
  //   console.log("formData updated:", formData);
  // }, [formData]);
  // http://194.233.87.22:6969/api/wordBook/deleteWordBook
  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/wordBook/deleteWordBook?idWordBooks=${id}`);
      setWords(words.filter((word) => word.idWordBooks !== id));
      toast.success("Successfully deleted");
      setIsDialogOpen(false);
    } catch (error) {
      toast.error("Something problem in serversite");
      console.log("error in delete synonms and antnoms", error);
      setIsDialogOpen(false);
    }
  };
  const openDeleteDialog = (e, word) => {
    e.stopPropagation();
    setSelectedWord(word);
    setIsDialogOpen(true);
  };

  const handleSearchCategory = (type) => {
    if (!type) {
      setWords(allSynAnt);
      return;
    }

    const filtered = allSynAnt.filter(
      (item) => item?.Vocab?.Category?.vocabType === type
    );
    setWords(filtered);
  };
  return (
    <div className="w-full p-6 bg-gray-100 h-screen overflow-y-scroll space-y-4">
      <h1 className="text-3xl font-bold text-center mb-3">
        Synonyms & antonyms
      </h1>
      <form
        onSubmit={idWordBooks ? handleUpdate : handleSubmit}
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
        {/* Word */}

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Word
          </label>
          <input
            type="text"
            name="word"
            required
            value={formData.word}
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

        {/* Synonyms */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Synonyms
          </label>
          <input
            type="text"
            name="synonyms"
            required
            value={formData.synonyms}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>

        {/* Antonyms */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Antonyms
          </label>
          <input
            type="text"
            name="antonyms"
            required
            value={formData.antonyms}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>

        {/* Tricks */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Tricks
          </label>
          <input
            type="text"
            name="tricks"
            required
            value={formData.tricks}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
        </div>

        {/* Sentence */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Sentence
          </label>
          <input
            type="text"
            name="sentence"
            required
            value={formData.sentence}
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

        {/* MCQ Tricks */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            MCQ Tricks
          </label>
          <input
            type="text"
            name="mcqTricks"
            required
            value={formData.mcqTricks}
            onChange={handleInputChange}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          />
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
          {idWordBooks ? "Update Data" : "Save Data"}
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
              <th className="text-left p-2">Word</th>
              <th className="text-left p-2">Meaning</th>
              <th className="text-left p-2">Category</th>
              <th className="text-left p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {words.map((word, indx) => (
              <tr
                key={word.idWordBooks}
                onClick={() => handleDataFiled(word)}
                className="border-b hover:bg-gray-100"
              >
                <td className="p-2">{indx + 1}</td>
                <td className="p-2">{word.word}</td>
                <td className="p-2">{word.meaning}</td>
                <td className="p-2">
                  {word.Vocab?.Category?.name}-{word.Vocab?.Category?.vocabType}
                </td>
                <td className="p-2 text-yellow-600 hover:text-yellow-700 flex items-center gap-2">
                  <span className="cursor-pointer">edit</span>
                  <button
                    onClick={(e) => openDeleteDialog(e, word)}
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
              Are you sure you want to delete the word "{selectedWord?.word}"?
            </p>
            <div className="flex justify-end">
              <button
                onClick={() => setIsDialogOpen(false)}
                className="bg-gray-500 text-white p-2 rounded mr-2 hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(selectedWord.idWordBooks)}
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

export default SynonymsAntinoyms;
