import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
} from "react-router-dom";
import "./App.css";
import { ForgetPassword, Login, Sidebar, SignUp } from "./components";
import {
  LmsAdminPanel,
  CreateCourse,
  SubjectCreate,
  VIewCourse,
  ChapterCreate,
  CreateTeacher,
} from "./pages";
import { AuthProvider, useAuth } from "./components/Auth";
import CreateQuiz from "./pages/CreateQuiz";
import Quizs from "./pages/Quizs";
import Written from "./pages/written/Written";

import GroupVerb from "./pages/vocabolary/GroupVerb";
import ProductSetup from "./pages/ecommarce/ProductSetup";
import Order from "./pages/ecommarce/Order";
import Products from "./pages/ecommarce/Products";
import VocaboarySetup from "./pages/vocabolary/VocaboarySetup";
import Idioms from "./pages/vocabolary/Idioms";
import AppropriatePreposition from "./pages/vocabolary/AppropriatePreposition";
import DashBoard from "./pages/DashBoard";
import BlogPost from "./pages/blog/BlogPost";
import Blogs from "./pages/blog/Blogs";
import VocabTypeAndCategory from "./pages/vocabolary/VocabTypeAndCategory";
import SynonymsAntinoyms from "./pages/vocabolary/SynonymsAntinoyms";
import { Toaster } from "react-hot-toast";
import PreviewCourse from "./pages/PreviewCourse";
import QuestionPriorities from "./pages/QuestionPriorities";
import ExamCreate from "./pages/ExamCreate";
import UserProduct from "./pages/ecommarce/UserProduct";
import OneWordSubtituation from "./pages/vocabolary/OneWordSubtituation";
import Translation from "./pages/vocabolary/Translation";
import Spelling from "./pages/vocabolary/Spelling";
import Sections from "./pages/vocabolary/Sections";
import EbookSetup from "./pages/ecommarce/EbookSetup";
import E_Books from "./pages/ecommarce/E_Books";
import AdminAnswerReview from "./pages/written/AdminAnswerReview";
import UserLogo from "./pages/userlogo/UserLogo";
import Exams from "./pages/written/Exams";
import ExamQuestion from "./pages/written/ExamQuestion";

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forget-passwod" element={<ForgetPassword />} />
          <Route
            path="/deshborad"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <DashBoard />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/content/uplode"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <LmsAdminPanel />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/course/create"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <CreateCourse />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/subject/create"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <SubjectCreate />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/course/view"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <VIewCourse />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/chapter/create"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <ChapterCreate />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/teacher/create"
            element={
              <ProtectedRoute
                component={
                  <div className="flex ">
                    <Sidebar className="" />
                    <div className="flex items-center w-full">
                      <CreateTeacher />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/course/preview"
            element={
              <ProtectedRoute
                component={
                  <div className="flex ">
                    <Sidebar className="" />
                    <div className="flex items-center w-full">
                      <PreviewCourse />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/quiz/create"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <CreateQuiz />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/question/prioritie"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <QuestionPriorities />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/exam/cretate"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <ExamCreate />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/quiz/views"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <Quizs />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/exam/create"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <Written />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/exams"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <Exams />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/exams/question"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <ExamQuestion />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/adminasnwer"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <AdminAnswerReview />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/sections"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <Sections />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/vocab-type/category"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <VocabTypeAndCategory />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/synonyms/antinoyms"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <SynonymsAntinoyms />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/vocab/setup"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <VocaboarySetup />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/group/verb"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <GroupVerb />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/idioms"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <Idioms />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/one-word-sub"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <OneWordSubtituation />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/translation"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <Translation />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/spelling"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <Spelling />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/appropriate/preposition"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <AppropriatePreposition />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/product/setup/"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <ProductSetup />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/product/order"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <Order />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/user/order/:id"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <UserProduct />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/products"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <Products />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/e-book/setup"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <EbookSetup />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/book/e-books"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <E_Books />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/blog-create"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <BlogPost />
                    </div>
                  </div>
                }
              />
            }
          />
          <Route
            path="/blogs"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <Blogs />
                    </div>
                  </div>
                }
              />
            }
          />

          <Route
            path="/logo-update"
            element={
              <ProtectedRoute
                component={
                  <div className="flex">
                    <Sidebar />
                    <div className="flex items-center w-full">
                      <UserLogo />
                    </div>
                  </div>
                }
              />
            }
          />
        </Routes>
        <Toaster />
      </AuthProvider>
    </Router>
  );
}

const ProtectedRoute = ({ component }) => {
  const { isLoggedIn } = useAuth();

  return isLoggedIn ? component : <Navigate to="/" replace />;
};

export default App;
