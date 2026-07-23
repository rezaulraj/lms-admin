import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  FaDownload,
  FaEye,
  FaSearch,
  FaFilter,
  FaUser,
  FaFilePdf,
  FaClock,
  FaEnvelope,
  FaStar,
  FaPaperclip,
  FaTimes,
  FaCheck,
  FaArrowLeft,
  FaArrowRight,
  FaPrint,
  FaShare,
  FaExclamationCircle,
  FaBook,
  FaQuestionCircle,
  FaListAlt,
  FaChartBar,
  FaGraduationCap,
  FaThumbsUp,
  FaExpand,
  FaCompress,
  FaInfoCircle,
  FaComment,
  FaHistory,
} from "react-icons/fa";

const AdminAnswerReview = () => {
  const axiosInstance = axios.create({
    baseURL:
      import.meta.env.VITE_BASE_URL ||
      "https://backendoflms.crowningenglish.com:6969/api",
  });

  const [examSubmissionData, setExamSubmissionData] = useState([]);
  const [questionData, setQuestionData] = useState([]);
  const [feedbackDataList, setFeedbackDataList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userName, setUserName] = useState("");
  const [examName, setExamname] = useState("");
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showExistingFeedbackModal, setShowExistingFeedbackModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterExam, setFilterExam] = useState("all");
  const [feedbackData, setFeedbackData] = useState({
    idExamSubmissions: "",
    idExams: "",
    idUsers: "",
    feedback_text: "",
    rating: 5,
    answerImages: null,
    idAnswerImages: "",
  });
  const [fullScreenPdf, setFullScreenPdf] = useState(false);
  const [existingFeedback, setExistingFeedback] = useState(null);

  const fetchExamSubmitData = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/examSubmissions/getAll`);
      const responseData = response.data;
      setExamSubmissionData(responseData);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching exam data:", error);
    }
  };

  const fetchAllQuestions = async () => {
    try {
      const response = await axiosInstance.get(`/examQuestions/getAll`);
      setQuestionData(response.data);
    } catch (error) {
      console.error("Error fetching questions:", error);
    }
  };

  const fetchAllFeedback = async () => {
    try {
      const response = await axiosInstance.get(`/examFeedBacks/getAll`);
      setFeedbackDataList(response.data);
    } catch (error) {
      console.error("Error fetching feedback data:", error);
    }
  };

  useEffect(() => {
    fetchExamSubmitData();
    fetchAllQuestions();
    fetchAllFeedback();
  }, []);

  // Get questions for a specific exam
  const getQuestionsForExam = (examId) => {
    return questionData.filter((question) => question.idExams === examId);
  };

  // Calculate total marks for an exam
  const getTotalExamMarks = (examId) => {
    const questions = getQuestionsForExam(examId);
    return questions.reduce(
      (total, question) => total + (parseInt(question.mark) || 0),
      0
    );
  };

  // Check if feedback already exists for a submission
  const getExistingFeedback = (submissionId) => {
    return feedbackDataList.find(
      (feedback) => feedback.idExamSubmissions === submissionId
    );
  };

  // Get preview URL for Google Drive
  const getPreviewUrl = (driveUrl) => {
    if (!driveUrl) return null;

    const match =
      driveUrl.match(/[&?]id=([^&]+)/) || driveUrl.match(/\/d\/([^\/]+)/);
    if (match && match[1]) {
      return `https://drive.google.com/file/d/${match[1]}/preview`;
    }

    return driveUrl;
  };

  // Get direct download URL for Google Drive
  const getDownloadUrl = (driveUrl) => {
    if (!driveUrl) return null;

    const match =
      driveUrl.match(/[&?]id=([^&]+)/) || driveUrl.match(/\/d\/([^\/]+)/);
    if (match && match[1]) {
      return `https://drive.google.com/uc?export=download&id=${match[1]}`;
    }

    return driveUrl;
  };

  // Check if URL is from Google Drive
  const isGoogleDriveUrl = (url) => {
    return url && url.includes("drive.google.com");
  };

  // Filter submissions based on search and filter
  const filteredSubmissions = examSubmissionData.filter((submission) => {
    const matchesSearch =
      submission.user.username
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      submission.user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      submission.Exams?.examName
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesExam =
      filterExam === "all" || submission.idExams.toString() === filterExam;

    return matchesSearch && matchesExam;
  });

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Download PDF
  const downloadPDF = (submission) => {
    if (submission.AnswerImage?.answer_url) {
      const downloadUrl = isGoogleDriveUrl(submission.AnswerImage.answer_url)
        ? getDownloadUrl(submission.AnswerImage.answer_url)
        : submission.AnswerImage.answer_url;

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `submission_${submission.idExamSubmissions}_${submission.user.username}.pdf`;
      link.target = "_blank";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // View PDF in new tab
  const viewPDF = (submission) => {
    if (submission.AnswerImage?.answer_url) {
      const previewUrl = isGoogleDriveUrl(submission.AnswerImage.answer_url)
        ? getPreviewUrl(submission.AnswerImage.answer_url)
        : submission.AnswerImage.answer_url;
      window.open(previewUrl, "_blank");
    }
  };

  // Handle feedback submission
  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append(
        "idExamSubmissions",
        parseInt(feedbackData.idExamSubmissions)
      );
      formData.append("idExams", parseInt(feedbackData.idExams));
      formData.append("idUsers", parseInt(feedbackData.idUsers));
      formData.append("feedbackText", feedbackData.feedback_text);
      formData.append("fileName", `${userName}_${examName}`);
      formData.append("idAnswerImages", parseInt(feedbackData.idAnswerImages));
      formData.append("rating", feedbackData.rating.toString());
      formData.append("created_at", new Date().toISOString());
      
      if (feedbackData.answerImages) {
        formData.append("answerImages", feedbackData.answerImages);
      }

      const response = await axiosInstance.post(
        "/examFeedBacks/postExamFeedBacksFromAnyPage",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.status === 200) {
        alert("Feedback submitted successfully!");
        setShowFeedbackModal(false);
        setFeedbackData({
          idExamSubmissions: "",
          idExams: "",
          idUsers: "",
          feedback_text: "",
          rating: 5,
          answerImages: null,
          idAnswerImages: "",
        });
        // Refresh feedback data
        fetchAllFeedback();
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
      alert("Error submitting feedback. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Open feedback modal
  const openFeedbackModal = (submission) => {
    const existingFeedback = getExistingFeedback(submission.idExamSubmissions);
    
    if (existingFeedback) {
      setExistingFeedback(existingFeedback);
      setShowExistingFeedbackModal(true);
    } else {
      setFeedbackData({
        idExamSubmissions: submission.idExamSubmissions,
        idExams: submission.idExams,
        idUsers: submission.idUsers,
        idAnswerImages: submission.idAnswerImages,
        feedback_text: "",
        rating: 5,
        answerImages: null,
      });
      setUserName(submission.user.username);
      setExamname(submission.Exams.examName);
      setShowFeedbackModal(true);
    }
  };

  // Handle file upload for feedback PDF
  const handleFeedbackFileUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type === "application/pdf") {
      setFeedbackData({
        ...feedbackData,
        answerImages: file,
      });
    } else {
      alert("Please upload a PDF file only.");
    }
  };

  // Get unique exams for filter
  const uniqueExams = [
    ...new Set(examSubmissionData.map((sub) => sub.idExams)),
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Student Answer Submissions
              </h1>
              <p className="text-gray-600">
                Review student submissions with PDF preview, questions, and marks
              </p>
            </div>
            <div className="flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-lg">
              <FaUser className="text-blue-500" />
              <span className="text-blue-700 font-semibold">
                {filteredSubmissions.length} Submissions
              </span>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search by student, email, or exam..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Exam Filter */}
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaFilter className="text-gray-400" />
              </div>
              <select
                value={filterExam}
                onChange={(e) => setFilterExam(e.target.value)}
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
              >
                <option value="all">All Exams</option>
                {uniqueExams.map((examId) => {
                  const exam = examSubmissionData.find(
                    (sub) => sub.idExams === examId
                  )?.Exams;
                  return exam ? (
                    <option key={examId} value={examId}>
                      {exam.examName}
                    </option>
                  ) : null;
                })}
              </select>
            </div>

            {/* Stats */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-4 text-white">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm opacity-90">Total Submissions</p>
                  <p className="text-2xl font-bold">
                    {examSubmissionData.length}
                  </p>
                </div>
                <FaFilePdf className="text-3xl opacity-80" />
              </div>
            </div>
          </div>
        </div>

        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        )}

        {/* Submissions Grid - 4 cards per row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSubmissions.map((submission) => {
            const questions = getQuestionsForExam(submission.idExams);
            const totalMarks = getTotalExamMarks(submission.idExams);
            const existingFeedback = getExistingFeedback(submission.idExamSubmissions);

            return (
              <div
                key={submission.idExamSubmissions}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200"
              >
                {/* Header */}
                <div className={`rounded-t-2xl p-4 text-white ${
                  existingFeedback 
                    ? "bg-gradient-to-r from-green-500 to-emerald-600" 
                    : "bg-gradient-to-r from-blue-500 to-indigo-600"
                }`}>
                  <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <h3
                        className="font-bold text-lg truncate"
                        title={submission.user.username}
                      >
                        {submission.user.username}
                      </h3>
                      <p
                        className="text-blue-100 text-sm truncate"
                        title={submission.user.email}
                      >
                        {submission.user.email}
                      </p>
                    </div>
                    <div className="flex flex-col items-end space-y-1">
                      <div className="bg-white bg-opacity-20 rounded-full p-2 flex-shrink-0">
                        <FaUser className="text-white text-sm" />
                      </div>
                      {existingFeedback && (
                        <div className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                          <FaCheck className="text-xs" />
                          <span>Feedback Given</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="space-y-3">
                    {/* Exam Info */}
                    <div className="flex items-start justify-between">
                      <span className="text-sm font-medium text-gray-500">
                        Exam:
                      </span>
                      <span
                        className="text-sm font-semibold text-gray-800 text-right ml-2 flex-1 truncate"
                        title={submission.Exams?.examName}
                      >
                        {submission.Exams?.examName}
                      </span>
                    </div>

                    {/* Questions Count */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">
                        Questions:
                      </span>
                      <div className="flex items-center space-x-1 text-gray-600">
                        <FaQuestionCircle className="text-sm" />
                        <span className="text-xs font-semibold">
                          {questions.length}
                        </span>
                      </div>
                    </div>

                    {/* Total Marks */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">
                        Total Marks:
                      </span>
                      <div className="flex items-center space-x-1 text-green-600">
                        <FaChartBar className="text-sm" />
                        <span className="text-xs font-semibold">
                          {totalMarks}
                        </span>
                      </div>
                    </div>

                    {/* Submission Time */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">
                        Submitted:
                      </span>
                      <div className="flex items-center space-x-1 text-gray-600">
                        <FaClock className="text-sm" />
                        <span className="text-xs">
                          {formatDate(submission.submittedAt)}
                        </span>
                      </div>
                    </div>

                    {/* PDF Status */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-500">
                        Answer PDF:
                      </span>
                      <div
                        className={`flex items-center space-x-1 ${
                          submission.AnswerImage?.answer_url
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {submission.AnswerImage?.answer_url ? (
                          <>
                            <FaCheck className="text-sm" />
                            <span className="text-xs">Available</span>
                          </>
                        ) : (
                          <>
                            <FaTimes className="text-sm" />
                            <span className="text-xs">Missing</span>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Feedback Status */}
                    {existingFeedback && (
                      <div className="flex items-center justify-between bg-green-50 p-2 rounded-lg">
                        <span className="text-sm font-medium text-green-700">
                          Feedback Status:
                        </span>
                        <div className="flex items-center space-x-1 text-green-700">
                          <FaStar className="text-sm" />
                          <span className="text-xs font-semibold">
                            Rated {existingFeedback.rating}/5
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        setSelectedSubmission({
                          ...submission,
                          questions,
                          totalMarks,
                        });
                        setShowSubmissionModal(true);
                      }}
                      className="flex items-center justify-center space-x-1 bg-blue-500 hover:bg-blue-600 text-white py-2 px-2 rounded-lg transition-colors duration-200 text-xs"
                    >
                      <FaEye className="text-xs" />
                      <span>View Details</span>
                    </button>

                    <button
                      onClick={() => openFeedbackModal(submission)}
                      className={`flex items-center justify-center space-x-1 py-2 px-2 rounded-lg transition-colors duration-200 text-xs ${
                        existingFeedback
                          ? "bg-yellow-500 hover:bg-yellow-600 text-white"
                          : "bg-green-500 hover:bg-green-600 text-white"
                      }`}
                    >
                      <FaStar className="text-xs" />
                      <span>{existingFeedback ? "View Feedback" : "Feedback"}</span>
                    </button>

                    {submission.AnswerImage?.answer_url && (
                      <>
                        <button
                          onClick={() => viewPDF(submission)}
                          className="flex items-center justify-center space-x-1 bg-purple-500 hover:bg-purple-600 text-white py-2 px-2 rounded-lg transition-colors duration-200 text-xs"
                        >
                          <FaFilePdf className="text-xs" />
                          <span>Open PDF</span>
                        </button>

                        <button
                          onClick={() => downloadPDF(submission)}
                          className="flex items-center justify-center space-x-1 bg-orange-500 hover:bg-orange-600 text-white py-2 px-2 rounded-lg transition-colors duration-200 text-xs"
                        >
                          <FaDownload className="text-xs" />
                          <span>Download</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {!loading && filteredSubmissions.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">
              <FaExclamationCircle className="text-gray-400 text-4xl mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                No Submissions Found
              </h3>
              <p className="text-gray-500">
                {searchTerm || filterExam !== "all"
                  ? "Try adjusting your search or filter criteria."
                  : "No exam submissions have been made yet."}
              </p>
            </div>
          </div>
        )}

        {/* Enhanced Submission Detail Modal */}
        {showSubmissionModal && selectedSubmission && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div
              className={`bg-white rounded-2xl shadow-2xl w-full ${
                fullScreenPdf ? "max-w-full h-full" : "max-w-6xl max-h-[95vh]"
              } overflow-hidden transition-all duration-300`}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 text-white">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-1">
                      {selectedSubmission.user.username}'s Submission
                    </h2>
                    <p className="text-blue-100 text-sm">
                      {selectedSubmission.Exams?.examName} •{" "}
                      {formatDate(selectedSubmission.submittedAt)}
                    </p>
                    <p className="text-blue-100 text-sm mt-1">
                      {selectedSubmission.Exams?.description}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => setFullScreenPdf(!fullScreenPdf)}
                      className="text-white hover:text-gray-200 transition-colors duration-200 p-2"
                      title={
                        fullScreenPdf ? "Exit Fullscreen" : "Enter Fullscreen"
                      }
                    >
                      {fullScreenPdf ? (
                        <FaCompress size={20} />
                      ) : (
                        <FaExpand size={20} />
                      )}
                    </button>
                    <button
                      onClick={() => {
                        setShowSubmissionModal(false);
                        setFullScreenPdf(false);
                      }}
                      className="text-white hover:text-gray-200 transition-colors duration-200 ml-2"
                    >
                      <FaTimes size={24} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto h-full">
                <div
                  className={`grid gap-6 ${
                    fullScreenPdf ? "grid-cols-1" : "grid-cols-1 xl:grid-cols-2"
                  } h-full`}
                >
                  {/* Left Column - Questions (Hidden in fullscreen) */}
                  {!fullScreenPdf && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-gray-800 text-lg flex items-center">
                          <FaListAlt className="mr-2 text-blue-500" />
                          Exam Questions ({selectedSubmission.questions.length})
                        </h3>
                        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          Total: {selectedSubmission.totalMarks} marks
                        </div>
                      </div>

                      <div className="space-y-3 max-h-96 overflow-y-auto">
                        {selectedSubmission.questions.map((question, index) => (
                          <div
                            key={question.idExamQuestions}
                            className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-blue-300 transition-colors duration-200"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <span className="font-semibold text-gray-700 text-sm flex-1">
                                Q{index + 1}. {question.questions}
                              </span>
                              <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full ml-2 flex-shrink-0">
                                {question.mark} marks
                              </span>
                            </div>

                            {question.topic && (
                              <p className="text-xs text-gray-600 mb-1">
                                <strong>Topic:</strong> {question.topic}
                              </p>
                            )}

                            {question.text && (
                              <p className="text-xs text-gray-700 bg-blue-50 p-2 rounded">
                                {question.text}
                              </p>
                            )}

                            {question.attatchment &&
                              question.attatchment.length > 0 && (
                                <div className="mt-2">
                                  <p className="text-xs text-gray-500 font-semibold">
                                    Attachments:
                                  </p>
                                  <div className="flex flex-wrap gap-1 mt-1">
                                    {question.attatchment.map((att, idx) => (
                                      <span
                                        key={idx}
                                        className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded"
                                      >
                                        Attachment {idx + 1}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}
                          </div>
                        ))}
                      </div>

                      {/* Student Information */}
                      <div className="bg-gray-50 rounded-xl p-4 mt-4">
                        <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                          <FaUser className="mr-2 text-green-500" />
                          Student Information
                        </h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Name:</span>
                            <span className="font-medium">
                              {selectedSubmission.user.username}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Email:</span>
                            <span className="font-medium">
                              {selectedSubmission.user.email}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">
                              Submission ID:
                            </span>
                            <span className="font-medium">
                              {selectedSubmission.idExamSubmissions}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Right Column - PDF Preview */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-800 text-lg flex items-center">
                        <FaFilePdf className="mr-2 text-red-500" />
                        Answer PDF Preview
                      </h3>
                      {selectedSubmission.AnswerImage?.answer_url && (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => downloadPDF(selectedSubmission)}
                            className="flex items-center space-x-1 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs"
                          >
                            <FaDownload className="text-xs" />
                            <span>Download</span>
                          </button>
                          <button
                            onClick={() => viewPDF(selectedSubmission)}
                            className="flex items-center space-x-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs"
                          >
                            <FaEye className="text-xs" />
                            <span>Open Full</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {selectedSubmission.AnswerImage?.answer_url ? (
                      <div className="bg-gray-100 rounded-lg p-4 border-2 border-dashed border-gray-300 h-full">
                        <div className="bg-white rounded border shadow-sm h-full flex flex-col">
                          <iframe
                            src={getPreviewUrl(
                              selectedSubmission.AnswerImage.answer_url
                            )}
                            className="w-full flex-1 rounded"
                            title="PDF Preview"
                            loading="lazy"
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-2 text-center">
                          PDF loaded from:{" "}
                          {selectedSubmission.AnswerImage.answer_url}
                        </p>
                      </div>
                    ) : (
                      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 text-center">
                        <FaExclamationCircle className="text-yellow-500 text-3xl mx-auto mb-3" />
                        <h4 className="font-semibold text-yellow-800 mb-1">
                          No PDF Available
                        </h4>
                        <p className="text-yellow-600 text-sm">
                          The answer PDF is not available for this submission.
                        </p>
                      </div>
                    )}

                    {/* Exam Details */}
                    {!fullScreenPdf && (
                      <div className="bg-gray-50 rounded-xl p-4">
                        <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                          <FaBook className="mr-2 text-purple-500" />
                          Exam Details
                        </h3>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Exam Name:</span>
                            <span className="font-medium">
                              {selectedSubmission.Exams?.examName}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Duration:</span>
                            <span className="font-medium">
                              {selectedSubmission.Exams?.duration} minutes
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Total Marks:</span>
                            <span className="font-medium text-green-600">
                              {selectedSubmission.totalMarks}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">
                              Available From:
                            </span>
                            <span className="font-medium">
                              {selectedSubmission.Exams?.available_from}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              {!fullScreenPdf && (
                <div className="border-t border-gray-200 p-6 bg-gray-50">
                  <div className="flex flex-wrap gap-3 justify-between items-center">
                    <div className="text-sm text-gray-600">
                      Submission ID: {selectedSubmission.idExamSubmissions} •
                      Student: {selectedSubmission.user.username} • Questions:{" "}
                      {selectedSubmission.questions.length} • Total Marks:{" "}
                      {selectedSubmission.totalMarks}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => {
                          setShowSubmissionModal(false);
                          setFullScreenPdf(false);
                        }}
                        className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
                      >
                        Close
                      </button>
                      {selectedSubmission.AnswerImage?.answer_url && (
                        <>
                          <button
                            onClick={() => viewPDF(selectedSubmission)}
                            className="flex items-center space-x-2 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                          >
                            <FaFilePdf />
                            <span>Open PDF</span>
                          </button>
                          <button
                            onClick={() => downloadPDF(selectedSubmission)}
                            className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                          >
                            <FaDownload />
                            <span>Download</span>
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => {
                          setShowSubmissionModal(false);
                          setFullScreenPdf(false);
                          openFeedbackModal(selectedSubmission);
                        }}
                        className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                      >
                        <FaStar />
                        <span>Provide Feedback</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Feedback Modal */}
        {showFeedbackModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 text-white rounded-t-2xl">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Provide Feedback</h2>
                  <button
                    onClick={() => setShowFeedbackModal(false)}
                    className="text-white hover:text-gray-200 transition-colors duration-200"
                  >
                    <FaTimes size={24} />
                  </button>
                </div>
                <p className="text-green-100 text-sm mt-1">
                  For: {userName} - {examName}
                </p>
                <div className="flex items-center space-x-2 mt-2 text-green-100 text-xs">
                  <FaInfoCircle />
                  <span>Fields marked with * are required</span>
                </div>
              </div>

              <form onSubmit={handleFeedbackSubmit} className="p-6">
                <div className="space-y-4">
                  {/* Hidden fields for required data */}
                  <input
                    type="hidden"
                    name="idExamSubmissions"
                    value={feedbackData.idExamSubmissions}
                  />
                  <input
                    type="hidden"
                    name="idExams"
                    value={feedbackData.idExams}
                  />
                  <input
                    type="hidden"
                    name="idUsers"
                    value={feedbackData.idUsers}
                  />
                  <input
                    type="hidden"
                    name="idAnswerImages"
                    value={feedbackData.idAnswerImages}
                  />

                  {/* Rating - Required */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rating <span className="text-red-500">*</span>
                    </label>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() =>
                            setFeedbackData({ ...feedbackData, rating: star })
                          }
                          className="text-2xl focus:outline-none transition-transform duration-200 hover:scale-110"
                        >
                          <FaStar
                            className={
                              star <= feedbackData.rating
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }
                          />
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {feedbackData.rating === 1 && "Poor"}
                      {feedbackData.rating === 2 && "Fair"}
                      {feedbackData.rating === 3 && "Good"}
                      {feedbackData.rating === 4 && "Very Good"}
                      {feedbackData.rating === 5 && "Excellent"}
                    </p>
                  </div>

                  {/* Feedback Text - Required */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Feedback Comments <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={feedbackData.feedback_text}
                      onChange={(e) =>
                        setFeedbackData({
                          ...feedbackData,
                          feedback_text: e.target.value,
                        })
                      }
                      rows="4"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Provide detailed feedback for the student..."
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      This field is required. Please provide constructive feedback for the student.
                    </p>
                  </div>

                  {/* PDF Upload - Optional */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Upload Feedback PDF (Optional)
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-green-400 transition-colors duration-200">
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={handleFeedbackFileUpload}
                        className="hidden"
                        id="feedback-pdf"
                      />
                      <label
                        htmlFor="feedback-pdf"
                        className="cursor-pointer flex flex-col items-center space-y-2"
                      >
                        <FaPaperclip className="text-gray-400 text-xl" />
                        <span className="text-sm text-gray-600">
                          {feedbackData.answerImages
                            ? `Selected: ${feedbackData.answerImages.name}`
                            : "Click to upload PDF feedback"}
                        </span>
                        <span className="text-xs text-gray-500">
                          PDF files only (Optional)
                        </span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowFeedbackModal(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading || !feedbackData.feedback_text.trim()}
                    className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 disabled:bg-green-300 text-white px-6 py-2 rounded-lg transition-colors duration-200"
                  >
                    {loading ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    ) : (
                      <FaCheck />
                    )}
                    <span>{loading ? "Submitting..." : "Submit Feedback"}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Existing Feedback Modal */}
        {showExistingFeedbackModal && existingFeedback && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl">
              <div className="bg-gradient-to-r from-yellow-500 to-amber-600 p-6 text-white rounded-t-2xl">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Existing Feedback</h2>
                  <button
                    onClick={() => setShowExistingFeedbackModal(false)}
                    className="text-white hover:text-gray-200 transition-colors duration-200"
                  >
                    <FaTimes size={24} />
                  </button>
                </div>
                <p className="text-yellow-100 text-sm mt-1">
                  Feedback already provided for this submission
                </p>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  {/* Rating */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rating
                    </label>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                          key={star}
                          className={
                            star <= existingFeedback.rating
                              ? "text-yellow-400 text-2xl"
                              : "text-gray-300 text-2xl"
                          }
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {existingFeedback.rating === 1 && "Poor"}
                      {existingFeedback.rating === 2 && "Fair"}
                      {existingFeedback.rating === 3 && "Good"}
                      {existingFeedback.rating === 4 && "Very Good"}
                      {existingFeedback.rating === 5 && "Excellent"}
                    </p>
                  </div>

                  {/* Feedback Text */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Feedback Comments
                    </label>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <p className="text-gray-700 whitespace-pre-wrap">
                        {existingFeedback.feedbackText || "No comments provided"}
                      </p>
                    </div>
                  </div>

                  {/* Submission Details */}
                  <div className="bg-gray-50 rounded-xl p-4">
                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center">
                      <FaHistory className="mr-2 text-blue-500" />
                      Feedback Details
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Feedback ID:</span>
                        <span className="font-medium">{existingFeedback.idExamFeedBacks}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Submission ID:</span>
                        <span className="font-medium">{existingFeedback.idExamSubmissions}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Created:</span>
                        <span className="font-medium">
                          {existingFeedback.created_at ? formatDate(existingFeedback.created_at) : "N/A"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* PDF Attachment */}
                  {existingFeedback.answerImages && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Attached Feedback PDF
                      </label>
                      <div className="flex items-center space-x-2 bg-blue-50 p-3 rounded-lg">
                        <FaFilePdf className="text-red-500" />
                        <span className="text-sm text-gray-700 flex-1">
                          Feedback document attached
                        </span>
                        <button
                          onClick={() => {
                            // Add download functionality for feedback PDF
                            const link = document.createElement('a');
                            link.href = existingFeedback.answerImages;
                            link.download = `feedback_${existingFeedback.idExamFeedBacks}.pdf`;
                            link.target = '_blank';
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                          }}
                          className="flex items-center space-x-1 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs"
                        >
                          <FaDownload className="text-xs" />
                          <span>Download</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setShowExistingFeedbackModal(false)}
                    className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setShowExistingFeedbackModal(false);
                      // Option to edit feedback could be added here
                    }}
                    className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                  >
                    <FaComment />
                    <span>View Submission</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminAnswerReview;