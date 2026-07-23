import axios from "axios";
import React, { useState, useEffect } from "react";
import {
  FiEdit,
  FiTrash2,
  FiPlus,
  FiSearch,
  FiX,
  FiBook,
  FiFile,
  FiDownload,
  FiEye,
  FiList,
  FiUsers,
  FiClock,
  FiBarChart2,
} from "react-icons/fi";

const ExamQuestions = () => {
  const [examQuestions, setExamQuestions] = useState([]);
  const [exams, setExams] = useState([]);
  const [filteredExams, setFilteredExams] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [examLoading, setExamLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [questionsModal, setQuestionsModal] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [selectedExam, setSelectedExam] = useState(null);
  const [examQuestionsList, setExamQuestionsList] = useState([]);
  const [formData, setFormData] = useState({
    idExamQuestions: null,
    questions: "",
    idExams: "",
    number: "",
    topic: "",
    text: "",
    mark: "",
    attatchment: [],
  });

  const [newAttachment, setNewAttachment] = useState({ name: "", url: "" });

  const axiosInstance = axios.create({
    baseURL:
      import.meta.env.VITE_BASE_URL ||
      "https://backendoflms.crowningenglish.com:6969/api",
  });

  const fetchExamQuestions = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get("/examQuestions/getAll");
      setExamQuestions(response.data);
      setLoading(false);
    } catch (error) {
      setError("Failed to fetch exam questions: " + error.message);
      setLoading(false);
      setTimeout(() => setError(""), 5000);
    }
  };

  const fetchExams = async () => {
    try {
      setExamLoading(true);
      const response = await axiosInstance.get("/exams/getAll");
      setExams(response.data);
      setFilteredExams(response.data);
      setExamLoading(false);
    } catch (error) {
      console.error("Failed to fetch exams: " + error.message);
      setExamLoading(false);
    }
  };

  useEffect(() => {
    fetchExamQuestions();
    fetchExams();
  }, []);

  useEffect(() => {
    const filtered = exams.filter(
      (exam) =>
        exam.examName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exam.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exam.examCode?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredExams(filtered);
  }, [searchTerm, exams]);

  // Get questions count for each exam
  const getQuestionsCount = (examId) => {
    return examQuestions.filter((question) => question.idExams === examId)
      .length;
  };

  // Get total marks for each exam
  const getTotalMarks = (examId) => {
    const questions = examQuestions.filter(
      (question) => question.idExams === examId
    );
    return questions.reduce(
      (total, question) => total + (parseFloat(question.mark) || 0),
      0
    );
  };

  // Get exam duration in readable format
  const getDuration = (minutes) => {
    if (!minutes) return "N/A";
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleAddAttachment = () => {
    if (newAttachment.name && newAttachment.url) {
      setFormData({
        ...formData,
        attatchment: [...formData.attatchment, newAttachment],
      });
      setNewAttachment({ name: "", url: "" });
    }
  };

  const handleRemoveAttachment = (index) => {
    setFormData({
      ...formData,
      attatchment: formData.attatchment.filter((_, i) => i !== index),
    });
  };

  const resetForm = () => {
    setFormData({
      idExamQuestions: null,
      questions: "",
      idExams: "",
      number: "",
      topic: "",
      text: "",
      mark: "",
      attatchment: [],
    });
    setNewAttachment({ name: "", url: "" });
    setIsEditing(false);
    setError("");
    setSuccess("");
  };

  const createExamQuestion = async (e) => {
    e.preventDefault();
    try {
      const submissionData = {
        ...formData,
        idExams: parseInt(formData.idExams),
        number: parseInt(formData.number),
      };

      await axiosInstance.post(
        "/examQuestions/postExamQuestions",
        submissionData
      );
      setSuccess("Exam question created successfully!");
      setShowModal(false);
      resetForm();
      fetchExamQuestions();
      setTimeout(() => setSuccess(""), 5000);
    } catch (error) {
      setError("Failed to create exam question: " + error.message);
      setTimeout(() => setError(""), 5000);
    }
  };

  const updateExamQuestion = async (e) => {
    e.preventDefault();
    try {
      const submissionData = {
        ...formData,
        idExams: parseInt(formData.idExams),
        number: parseInt(formData.number),
      };

      await axiosInstance.put(
        `/examQuestions/updateExamQuestionsByID`,
        submissionData
      );
      setSuccess("Exam question updated successfully!");
      setShowModal(false);
      resetForm();
      fetchExamQuestions();
      setTimeout(() => setSuccess(""), 5000);
    } catch (error) {
      setError("Failed to update exam question: " + error.message);
      setTimeout(() => setError(""), 5000);
    }
  };

  const deleteExamQuestion = async (id) => {
    if (window.confirm("Are you sure you want to delete this exam question?")) {
      try {
        await axiosInstance.delete(
          `/examQuestions/deleteExamQuestionsByID?idExamQuestions=${id}`
        );
        setSuccess("Exam question deleted successfully!");
        fetchExamQuestions();
        setTimeout(() => setSuccess(""), 5000);
      } catch (error) {
        setError("Failed to delete exam question: " + error.message);
        setTimeout(() => setError(""), 5000);
      }
    }
  };

  const editQuestion = (question) => {
    setFormData({
      idExamQuestions: question.idExamQuestions,
      questions: question.questions || "",
      idExams: question.idExams || "",
      number: question.number || "",
      topic: question.topic || "",
      text: question.text || "",
      mark: question.mark || "",
      attatchment: question.attatchment || [],
    });
    setIsEditing(true);
    setShowModal(true);
  };

  const viewQuestion = (question) => {
    setSelectedQuestion(question);
    setViewModal(true);
  };

  const viewExamQuestions = (exam) => {
    setSelectedExam(exam);
    const questions = examQuestions.filter((q) => q.idExams === exam.idExams);
    setExamQuestionsList(questions);
    setQuestionsModal(true);
  };

  const getExamName = (idExams) => {
    if (!idExams) return "N/A";
    const exam = exams.find((e) => e.idExams === idExams);
    return exam ? exam.examName : "Unknown Exam";
  };

  const downloadAttachment = (url, name) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getExamStatus = (exam) => {
    const now = new Date();
    const startTime = new Date(exam.startTime);
    const endTime = new Date(exam.endTime);

    if (now < startTime) return "upcoming";
    if (now > endTime) return "completed";
    return "active";
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "upcoming":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
  console.log("examQuestions", examQuestions);
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <div className="flex items-center">
          <div className="bg-indigo-100 p-3 rounded-full mr-4">
            <FiBook className="text-indigo-600 text-2xl" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-indigo-700">
              Exam Management
            </h1>
            <p className="text-gray-500">Manage exams and their questions</p>
          </div>
        </div>
        <div className="flex items-center space-x-4 mt-4 md:mt-0">
          <div className="relative">
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search exams..."
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center shadow-md hover:shadow-lg transition-all"
          >
            <FiPlus className="mr-2" /> Add Question
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError("")} className="text-red-700">
            <FiX />
          </button>
        </div>
      )}

      {success && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 flex justify-between items-center">
          <span>{success}</span>
          <button onClick={() => setSuccess("")} className="text-green-700">
            <FiX />
          </button>
        </div>
      )}

      {/* Exams Bundle Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden mb-8">
        {examLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
          </div>
        ) : filteredExams.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            {searchTerm ? "No exams match your search." : "No exams available."}
            <div className="mt-4">
              <button
                onClick={() => setShowModal(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center mx-auto"
              >
                <FiPlus className="mr-2" /> Create New Question
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Exam Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Code
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Duration
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Questions
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Marks
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredExams.map((exam) => {
                  const questionsCount = getQuestionsCount(exam.idExams);
                  const totalMarks = getTotalMarks(exam.idExams);
                  const status = getExamStatus(exam);

                  return (
                    <tr
                      key={exam.idExams}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                            <FiBook className="text-indigo-600" />
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {exam.examName}
                            </div>
                            <div className="text-sm text-gray-500 max-w-xs truncate">
                              {exam.description}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500 font-mono">
                          {exam.examCode || "N/A"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-500">
                          <FiClock className="mr-1" />
                          {getDuration(exam.duration)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-500">
                          <FiList className="mr-1" />
                          {questionsCount} questions
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-500">
                          <FiBarChart2 className="mr-1" />
                          {totalMarks} marks
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                            status
                          )}`}
                        >
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => viewExamQuestions(exam)}
                            className="text-indigo-600 hover:text-indigo-900 bg-indigo-50 p-2 rounded-md transition-colors"
                            title="View questions"
                          >
                            <FiEye />
                          </button>
                          <button
                            onClick={() => setShowModal(true)}
                            className="text-green-600 hover:text-green-900 bg-green-50 p-2 rounded-md transition-colors"
                            title="Add question"
                          >
                            <FiPlus />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Questions Modal */}
      {questionsModal && selectedExam && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center p-4 z-50">
          <div className="relative bg-white rounded-lg shadow-xl max-w-4xl w-full mx-auto p-6 max-h-screen overflow-y-auto">
            <button
              onClick={() => setQuestionsModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <FiX className="text-xl" />
            </button>

            <div className="flex items-center mb-6">
              <div className="bg-indigo-100 p-3 rounded-full mr-4">
                <FiBook className="text-indigo-600 text-2xl" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {selectedExam.examName} - Questions
                </h2>
                <p className="text-gray-500">
                  {examQuestionsList.length} questions •{" "}
                  {getTotalMarks(selectedExam.idExams)} total marks
                </p>
              </div>
            </div>

            {examQuestionsList.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <FiBook className="mx-auto text-4xl text-gray-300 mb-4" />
                <p className="text-lg mb-4">
                  No questions available for this exam.
                </p>
                <button
                  onClick={() => {
                    setQuestionsModal(false);
                    setShowModal(true);
                  }}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center mx-auto"
                >
                  <FiPlus className="mr-2" /> Add First Question
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {examQuestionsList.map((question, index) => (
                  <div
                    key={question.idExamQuestions}
                    className="border rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center">
                        <span className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full mr-3">
                          Q{question.number}
                        </span>
                        <span className="bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full">
                          {question.mark} marks
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => viewQuestion(question)}
                          className="text-blue-600 hover:text-blue-800 p-1"
                          title="View question"
                        >
                          <FiEye />
                        </button>
                        <button
                          onClick={() => editQuestion(question)}
                          className="text-indigo-600 hover:text-indigo-800 p-1"
                          title="Edit question"
                        >
                          <FiEdit />
                        </button>
                        <button
                          onClick={() =>
                            deleteExamQuestion(question.idExamQuestions)
                          }
                          className="text-red-600 hover:text-red-800 p-1"
                          title="Delete question"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </div>

                    <div className="mb-3">
                      <h3 className="text-lg font-medium text-gray-900 mb-2">
                        {question.questions}
                      </h3>
                      {question.topic && (
                        <p className="text-sm text-gray-600 mb-1">
                          <strong>Topic:</strong> {question.topic}
                        </p>
                      )}
                      {question.text && (
                        <p className="text-sm text-gray-600">{question.text}</p>
                      )}
                    </div>

                    {question.attatchment &&
                      question.attatchment.length > 0 && (
                        <div className="border-t pt-3">
                          <h4 className="text-sm font-medium text-gray-700 mb-2">
                            Attachments:
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {question.attatchment.map((attachment, idx) => (
                              <button
                                key={idx}
                                onClick={() =>
                                  downloadAttachment(
                                    attachment.url,
                                    attachment.name
                                  )
                                }
                                className="flex items-center text-sm text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1 rounded-md transition-colors"
                              >
                                <FiFile className="mr-1" />
                                {attachment.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex justify-between">
              <button
                onClick={() => setQuestionsModal(false)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setQuestionsModal(false);
                  setShowModal(true);
                }}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors"
              >
                <FiPlus className="mr-2 inline" />
                Add New Question
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Question Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center p-4 z-50">
          <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full mx-auto p-6 max-h-screen overflow-y-auto">
            <button
              onClick={() => {
                setShowModal(false);
                resetForm();
              }}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <FiX className="text-xl" />
            </button>

            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {isEditing ? "Edit Exam Question" : "Add New Exam Question"}
            </h2>

            <form
              onSubmit={isEditing ? updateExamQuestion : createExamQuestion}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="idExams"
                  >
                    Exam *
                  </label>
                  <select
                    id="idExams"
                    name="idExams"
                    value={formData.idExams}
                    onChange={handleInputChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  >
                    <option value="">Select an Exam</option>
                    {exams.map((exam) => (
                      <option key={exam.idExams} value={exam.idExams}>
                        {exam.examName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    className="block text-gray-700 text-sm font-bold mb-2"
                    htmlFor="number"
                  >
                    Question Number *
                  </label>
                  <input
                    type="number"
                    id="number"
                    name="number"
                    value={formData.number}
                    onChange={handleInputChange}
                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                    min="1"
                    placeholder="Enter question number"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="questions"
                >
                  Question *
                </label>
                <textarea
                  id="questions"
                  name="questions"
                  value={formData.questions}
                  onChange={handleInputChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  rows="3"
                  required
                  placeholder="Enter the question"
                />
              </div>

              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="topic"
                >
                  Topic
                </label>
                <input
                  type="text"
                  id="topic"
                  name="topic"
                  value={formData.topic}
                  onChange={handleInputChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  maxLength="1000"
                  placeholder="Enter topic"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.topic.length}/1000 characters
                </p>
              </div>

              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="text"
                >
                  Additional Text
                </label>
                <textarea
                  id="text"
                  name="text"
                  value={formData.text}
                  onChange={handleInputChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  rows="2"
                  maxLength="2000"
                  placeholder="Enter additional text"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.text.length}/2000 characters
                </p>
              </div>

              <div className="mb-4">
                <label
                  className="block text-gray-700 text-sm font-bold mb-2"
                  htmlFor="mark"
                >
                  Marks *
                </label>
                <input
                  type="text"
                  id="mark"
                  name="mark"
                  value={formData.mark}
                  onChange={handleInputChange}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                  placeholder="Enter marks (e.g., 10 or 5.5)"
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Attachments
                </label>

                <div className="space-y-2 mb-4">
                  <input
                    type="text"
                    value={newAttachment.name}
                    onChange={(e) =>
                      setNewAttachment((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    placeholder="Attachment name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <input
                    type="url"
                    value={newAttachment.url}
                    onChange={(e) =>
                      setNewAttachment((prev) => ({
                        ...prev,
                        url: e.target.value,
                      }))
                    }
                    placeholder="Attachment URL"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={handleAddAttachment}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
                  >
                    Add Attachment
                  </button>
                </div>

                {formData.attatchment.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-gray-700">
                      Current Attachments:
                    </h4>
                    {formData.attatchment.map((attachment, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-md border"
                      >
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-800">
                            {attachment.name}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            {attachment.url}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveAttachment(index)}
                          className="ml-2 p-1 text-red-500 hover:text-red-700 focus:outline-none transition-colors"
                        >
                          <FiX className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors"
                >
                  {isEditing ? "Update Question" : "Create Question"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Question Modal */}
      {viewModal && selectedQuestion && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex items-center justify-center p-4 z-50">
          <div className="relative bg-white rounded-lg shadow-xl max-w-2xl w-full mx-auto p-6">
            <button
              onClick={() => setViewModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <FiX className="text-xl" />
            </button>

            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Question Details
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500">ID</h3>
                <p className="text-lg font-medium text-gray-900">
                  {selectedQuestion.idExamQuestions}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-500">Exam</h3>
                <p className="text-lg font-medium text-gray-900">
                  {getExamName(selectedQuestion.idExams)}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-500">
                  Question Number
                </h3>
                <p className="text-lg font-medium text-gray-900">
                  {selectedQuestion.number}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-500">Question</h3>
                <p className="text-lg font-medium text-gray-900">
                  {selectedQuestion.questions}
                </p>
              </div>

              {selectedQuestion.topic && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Topic</h3>
                  <p className="text-lg text-gray-900">
                    {selectedQuestion.topic}
                  </p>
                </div>
              )}

              {selectedQuestion.text && (
                <div>
                  <h3 className="text-sm font-medium text-gray-500">
                    Additional Text
                  </h3>
                  <p className="text-lg text-gray-900">
                    {selectedQuestion.text}
                  </p>
                </div>
              )}

              <div>
                <h3 className="text-sm font-medium text-gray-500">Marks</h3>
                <p className="text-lg font-medium text-gray-900">
                  {selectedQuestion.mark}
                </p>
              </div>

              {selectedQuestion.attatchment &&
                selectedQuestion.attatchment.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 mb-2">
                      Attachments
                    </h3>
                    <div className="space-y-2">
                      {selectedQuestion.attatchment.map((attachment, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-md border"
                        >
                          <div className="flex items-center">
                            <FiFile className="text-gray-400 mr-2" />
                            <span className="text-sm font-medium text-gray-800">
                              {attachment.name}
                            </span>
                          </div>
                          <button
                            onClick={() =>
                              downloadAttachment(
                                attachment.url,
                                attachment.name
                              )
                            }
                            className="text-indigo-600 hover:text-indigo-800 p-1"
                            title="Download attachment"
                          >
                            <FiDownload className="w-5 h-5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setViewModal(false)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamQuestions;
