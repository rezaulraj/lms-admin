import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  MdOutlineDashboard,
  MdAccountCircle,
  MdAnalytics,
  MdQuiz,
  MdLogout,
  MdOutlineNoteAdd,
  MdLibraryBooks,
  MdOutlineAddShoppingCart,
} from "react-icons/md";
import { GiTeacher } from "react-icons/gi";
import {
  TbDevicesQuestion,
  TbDeviceIpadQuestion,
  TbVocabulary,
} from "react-icons/tb";
import { SiLibreofficewriter } from "react-icons/si";
import { IoChatbubblesSharp } from "react-icons/io5";
import { BsChevronDown, BsFileEarmarkPlayFill, BsFiles } from "react-icons/bs";
import { ChevronFirst, ChevronLast } from "lucide-react";
import Logo from "../assets/mainlogo.png";
import { FaGraduationCap, FaBookOpen, FaBlogger } from "react-icons/fa";
import { BiSolidBookAdd } from "react-icons/bi";
import { ImOffice } from "react-icons/im";
import { TfiWrite } from "react-icons/tfi";
import { FaClipboardQuestion } from "react-icons/fa6";

const Menus = [
  { title: "Dashboard", src: "/deshborad", icon: <MdOutlineDashboard /> },
  {
    title: "Content",
    icon: <FaGraduationCap />,
    subMenus: [
      {
        title: "Content Uplode",
        icon: <BsFileEarmarkPlayFill />,
        src: "/content/uplode",
        cName: "sub-nav",
      },
      { title: "View Courses", icon: <FaBookOpen />, src: "/course/view" },
      {
        title: "Subject",
        src: "/subject/create",
        icon: <MdOutlineNoteAdd />,
      },
      {
        title: "Teacher",
        src: "/teacher/create",
        icon: <GiTeacher />,
      },
      {
        title: "Create Course",
        src: "/course/create",
        icon: <BiSolidBookAdd />,
      },
      {
        title: "Courses",
        src: "/course/preview",
        icon: <BiSolidBookAdd />,
      },
      {
        title: "Chapter",
        src: "/chapter/create",
        icon: <MdLibraryBooks />,
      },
    ],
    isOpen: false,
  },
  {
    title: "Ecommarce",
    icon: <MdOutlineAddShoppingCart />,
    subMenus: [
      {
        title: "Book Setup",
        src: "/product/setup",
        icon: <TbDevicesQuestion />,
      },
      {
        title: "E-Book Setup",
        src: "/e-book/setup",
        icon: <TbDevicesQuestion />,
      },
      {
        title: "E-Books",
        src: "/book/e-books",
        icon: <TbDeviceIpadQuestion />,
      },
      {
        title: "Books",
        src: "/products",
        icon: <TbDeviceIpadQuestion />,
      },
      {
        title: "Books Order",
        src: "/product/order",
        icon: <TbDeviceIpadQuestion />,
      },
      {
        title: "User Order",
        src: "/user/order/:id",
        icon: <TbDeviceIpadQuestion />,
      },
    ],
    isOpen: false,
  },
  {
    title: "Quiz",
    icon: <MdQuiz />,
    subMenus: [
      {
        title: "Create Quiz",
        src: "/quiz/create",
        icon: <TbDevicesQuestion />,
      },
      {
        title: "Proioritie Setup",
        src: "/question/prioritie",
        icon: <TbDevicesQuestion />,
      },
      {
        title: "Exam Setup",
        src: "/exam/cretate",
        icon: <TbDevicesQuestion />,
      },
      {
        title: "Quiz Question",
        src: "/quiz/views",
        icon: <TbDeviceIpadQuestion />,
      },
    ],
    isOpen: false,
  },
  {
    title: "Written",
    icon: <MdQuiz />,
    subMenus: [
      {
        title: "Create Exam",
        src: "/exam/create",
        icon: <SiLibreofficewriter />,
      },
      {
        title: "Exams",
        src: "/exams",
        icon: <TfiWrite />,
      },
      {
        title: "Create Question",
        src: "/exams/question",
        icon: <FaClipboardQuestion />,
      },

      {
        title: "Answer Feedback",
        src: "/adminasnwer",
        icon: <IoChatbubblesSharp />,
      },
    ],
    isOpen: false,
  },
  {
    title: "Vocab",
    icon: <TbVocabulary />,
    subMenus: [
      {
        title: "Section",
        src: "/sections",
        icon: <TbVocabulary />,
      },
      {
        title: "Vocab TCategory",
        src: "/vocab-type/category",
        icon: <TbVocabulary />,
      },
      {
        title: "Vocab Setup",
        src: "/vocab/setup",
        icon: <TbVocabulary />,
      },
      {
        title: "Add Syn-anti",
        src: "/synonyms/antinoyms",
        icon: <TbVocabulary />,
      },
      {
        title: "Group Verb",
        src: "/group/verb",
        icon: <TbVocabulary />,
      },
      {
        title: "Idioms Setup",
        src: "/idioms",
        icon: <TbVocabulary />,
      },
      {
        title: "App Preposition",
        src: "/appropriate/preposition",
        icon: <TbVocabulary />,
      },
      {
        title: "One Word Sub",
        src: "/one-word-sub",
        icon: <TbVocabulary />,
      },
      {
        title: "Translation",
        src: "/translation",
        icon: <TbVocabulary />,
      },
      {
        title: "Spelling",
        src: "/spelling",
        icon: <TbVocabulary />,
      },
    ],
    isOpen: false,
  },
  {
    title: "Blog",
    icon: <FaBlogger />,
    subMenus: [
      {
        title: "Upload blog",
        src: "/blog-create",
        icon: <TbVocabulary />,
      },
      {
        title: "Blogs",
        src: "/blogs",
        icon: <TbVocabulary />,
      },
    ],
  },
  { title: "User Logo", src: "/logo-update", icon: <ImOffice /> },
];

const App = () => {
  const [menuItems, setMenuItems] = useState(Menus);
  const [open, setOpen] = useState(true);
  const [activeIndex, setActiveIndex] = useState(null);
  const [activeSubIndex, setActiveSubIndex] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Update active states based on the current route
    const updateActiveStates = () => {
      const currentPath = location.pathname;

      // Check top-level menus
      const topLevelIndex = menuItems.findIndex(
        (menu) => menu.src === currentPath
      );
      if (topLevelIndex !== -1) {
        setActiveIndex(topLevelIndex);
        setActiveSubIndex(null);
        return;
      }

      // Check submenus
      menuItems.forEach((menu, index) => {
        if (menu.subMenus) {
          const subMenuIndex = menu.subMenus.findIndex(
            (subMenu) => subMenu.src === currentPath
          );
          if (subMenuIndex !== -1) {
            setActiveIndex(index);
            setActiveSubIndex(subMenuIndex);
            return;
          }
        }
      });
    };

    updateActiveStates();
  }, [location.pathname, menuItems]);

  const setSubMenuOpen = (index) => {
    setMenuItems((prevMenus) =>
      prevMenus.map((menu, i) => {
        if (i === index) {
          return { ...menu, isOpen: !menu.isOpen };
        }
        return menu;
      })
    );
  };

  const toggleSidebar = () => {
    setOpen(!open);
  };

  const handleClick = (index) => {
    setActiveSubIndex(index);
  };

  const logout = () => {
    localStorage.removeItem("x-access-token");
    localStorage.removeItem("role");
    localStorage.removeItem("username");
    navigate("/");
  };

  return (
    <div className="h-screen flex items-end justify-end shadow-md">
      <button
        className={`fixed z-90 top-1 ${
          open ? "left-44" : "left-14"
        } z-40 bg-lmsfontend-tersiary_color w-10 h-10 rounded-full drop-shadow-lg flex justify-center items-center text-white text-4xl hover:bg-teal-800 duration-300 transition-all`}
        onClick={toggleSidebar}
      >
        {open ? (
          <span className="text-white">
            <ChevronFirst className="text-white" />
          </span>
        ) : (
          <span className="text-white">
            <ChevronLast className="text-white" />
          </span>
        )}
      </button>

      <div
        className={`${
          open ? "w-48 px-2 " : "w-16 "
        } bg-teal-800 h-screen overflow-y-scroll relative duration-500`}
      >
        <div className="justify-center mt-3">
          <h1
            className={`text-white font-medium text-2xl text-center duration-200 ${
              !open && "invisible"
            }`}
          >
            <img src={Logo} alt="" className="w-32" />
          </h1>
        </div>
        <ul className="pt-6">
          {menuItems.map((menu, index) => (
            <React.Fragment key={index}>
              <li
                onClick={() => setSubMenuOpen(index)}
                className={`flex rounded-md p-2 cursor-pointer hover:bg-teal-400 text-white text-lg items-center gap-x-4 
                ${menu.gap ? "mt-9" : "mt-2"} ${
                  activeIndex === index && !menu.subMenus ? "bg-teal-600" : ""
                }`}
              >
                {menu.icon}
                <span className={`flex-1 ${!open && "hidden"} duration-200`}>
                  <Link to={menu.src}>{menu.title}</Link>
                </span>
                {menu.subMenus && (
                  <BsChevronDown
                    className={`${menu.isOpen && "rotate-180"} duration-200`}
                  />
                )}
              </li>
              {menu.subMenus && menu.isOpen && open && (
                <ul className="bg-gray-600 rounded-md">
                  {menu.subMenus.map((subMenuItem, subIdx) => (
                    <Link to={subMenuItem.src} key={subIdx}>
                      <li
                        onClick={() => handleClick(subIdx)}
                        className={`flex items-center gap-2 px-3 cursor-pointer text-center text-sm py-1 my-1 rounded-md hover:bg-blue-500 
                      ${
                        activeSubIndex === subIdx && activeIndex === index
                          ? "bg-blue-500 text-white"
                          : "text-gray-200"
                      }`}
                      >
                        <span>{subMenuItem.icon}</span>
                        <span>{subMenuItem.title}</span>
                      </li>
                    </Link>
                  ))}
                </ul>
              )}
            </React.Fragment>
          ))}
        </ul>
        <button
          onClick={logout}
          className="flex items-center justify-start px-2 text-white gap-4 text-lg hover:bg-lmsfontend-tersiary_color py-2 w-full rounded"
        >
          <MdLogout />
          <span className={`${!open && "hidden"}`}>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default App;
