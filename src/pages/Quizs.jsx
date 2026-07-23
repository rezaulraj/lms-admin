import axios from "axios";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

const Quizs = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [idQuestionsPriorities, setIdQuestionsPriorities] = useState(null);
  const [idExams, setIdExams] = useState(null);
  const [idSubject, setIdSubject] = useState(null);
  const [idQuizes, setIdQuizes] = useState(null);
  const [questions, setQuestions] = useState({
    question: "",
    options: ["", "", "", ""],
    answer: null,
    explanation: "",
  });
  const [editIndex, setEditIndex] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [questionsPriorities, setQuestionsPriorities] = useState([]);
  const [quizes, setQuizes] = useState([]);
  const [exams, setExams] = useState([]);
  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });

  useEffect(() => {
    fetchQuestion();
  }, []);

  const fetchQuestion = async () => {
    try {
      const response = await axiosInstance.get("/question/getAll");
      setQuizzes(response.data);
    } catch (error) {
      console.error("Error fetching quizzes:", error);
    }
  };

  const handleQuestionChange = (index, field, value) => {
    const updatedQuestions = { ...questions };
    if (field === "options") {
      updatedQuestions.options[index] = value;
    } else {
      updatedQuestions[field] = value;
    }
    setQuestions(updatedQuestions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const quizData = {
      idQuestions: editIndex,
      question: questions.question,
      options: questions.options,
      answer: questions.answer,
      explanation: questions.explanation,
      idQuestionsPriorities,
      idExams,
      idQuizes,
      idSubjects: idSubject,
    };

    try {
      if (editIndex !== null) {
        await axiosInstance.put(`/question/updateQuestionByID`, quizData);
        toast.success("update successfull");
      } else {
        await axiosInstance.post("/question/postQuestion", quizData);
        toast.success("New Quiz Created");
      }
      fetchQuizzes();
      resetForm();
    } catch (error) {
      console.error("Error submitting quiz:", error);
    }
  };

  const handleEdit = (question) => {
    setQuestions({
      question: question.question,
      options: question.options,
      answer: question.answer,
      explanation: question.explanation,
    });
    setIdQuestionsPriorities(question.idQuestionsPriorities);
    setIdExams(question.idExams);
    setIdSubject(question.idSubjects);
    setIdQuizes(question.idQuizes)
    setEditIndex(question.idQuestions);
  };

  const handleDelete = async (idQuestions) => {
    try {
      await axiosInstance.delete(
        `/question/deleteQuestionByID?idQuestions=${idQuestions}`
      );
      fetchQuizzes();
      setShowDeleteModal(false);
    } catch (error) {
      console.error("Error deleting quiz:", error);
    }
  };

  const resetForm = () => {
    setQuestions({
      question: "",
      options: ["", "", "", ""],
      answer: null,
      explanation: "",
    });
    setIdQuestionsPriorities(null);
    setIdExams(null);
    setIdSubject(null);
    setIdQuizes(null)
    setEditIndex(null);
  };

  const handleGetAllSubject = async () => {
    try {
      const getSubjects = await axiosInstance.get(`/subjects/getAll`);
      const responseData = getSubjects.data;
      setSubjects(responseData);
    } catch (error) {
      console.error("getSubjects Data", error.message);
    }
  };
  const handleGetAllExams = async () => {
    try {
      const getSubjects = await axiosInstance.get(`/exams/getAll`);
      const responseData = getSubjects.data;
      setExams(responseData);
    } catch (error) {
      console.error("getSubjects Data", error.message);
    }
  };
  const handleGetAllQuestionPriroties = async () => {
    try {
      const getSubjects = await axiosInstance.get(`/questionPriorities/getAll`);
      const responseData = getSubjects.data;
      setQuestionsPriorities(responseData);
    } catch (error) {
      console.error("getSubjects Data", error.message);
    }
  };

  const fetchQuizzes = async () => {
    try {
      const response = await axiosInstance.get(`/quiz/getAll`);
      setQuizes(response.data);
    } catch (error) {
      console.error("Error fetching quizzes:", error);
    }
  };

  useEffect(() => {
    handleGetAllSubject();
    handleGetAllExams();
    handleGetAllQuestionPriroties();
    fetchQuizzes();
  }, []);
  console.log(questions);

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">MCQ Setup</h1>
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Choose Quiz
            </label>
            <select
              value={idQuizes}
              onChange={(e) => setIdQuizes(e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
              required
            >
              <option>----- Select Option -----</option>
              {quizes &&
                quizes.map((quiz) => (
                  <option key={quiz.idQuizes} value={quiz.idQuizes}>
                    {quiz.quiz}
                  </option>
                ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Question
            </label>
            <input
              type="text"
              value={questions.question}
              onChange={(e) =>
                handleQuestionChange(null, "question", e.target.value)
              }
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
              required
            />
          </div>
          {questions.options.map((option, index) => (
            <div key={index}>
              <label className="block text-sm font-medium text-gray-700">
                Option {index + 1}
              </label>
              <input
                type="text"
                value={option}
                onChange={(e) =>
                  handleQuestionChange(index, "options", e.target.value)
                }
                className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
                required
              />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Correct Answer
            </label>
            <select
              value={questions.answer}
              onChange={(e) =>
                handleQuestionChange(null, "answer", e.target.value)
              }
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
              required
            >
              <option value="">Select Correct Answer</option>
              {questions.options.map((_, index) => (
                <option key={index} value={index}>
                  Option {index + 1}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Explanation
            </label>
            <textarea
              value={questions.explanation}
              onChange={(e) =>
                handleQuestionChange(null, "explanation", e.target.value)
              }
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
              required
            />
          </div>
          <div className="flex space-x-4">
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              {editIndex !== null ? "Update Quiz" : "Post Quiz"}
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
      <div className="max-w-6xl mx-auto mt-8">
        <h2 className="text-2xl font-bold mb-4">Quizzes List</h2>
        <table className="min-w-full bg-white border border-gray-300">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Quiz Title</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {quizzes.map((quiz) => (
              <tr key={quiz.idQuestions} className="hover:bg-gray-50">
                <td className="py-2 px-4 border-b">{quiz.question}</td>
                <td className="py-2 px-4 border-b space-x-2">
                  <button
                    onClick={() => handleEdit(quiz)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      setDeleteIndex(quiz.idQuestions);
                      setShowDeleteModal(true);
                    }}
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
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4">Confirm Delete</h2>
            <p>Are you sure you want to delete this question?</p>
            <div className="flex space-x-4 mt-4">
              <button
                onClick={() => handleDelete(deleteIndex)}
                className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Quizs;
