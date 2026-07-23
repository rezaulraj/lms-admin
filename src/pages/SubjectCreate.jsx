import { useEffect, useState } from "react";
import { BiSolidBookAdd, BiReset } from "react-icons/bi";
import { MdEditSquare, MdDeleteForever } from "react-icons/md";
import { toast, Toaster } from "react-hot-toast";
import axios from "axios";

const SubjectCreate = () => {
  const [toastId, setToastId] = useState(null);
  const [name, setName] = useState("");
  const [idSubjects, setIdSubjects] = useState("");
  const [rows, setRows] = useState([]);
  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });

  // ==================== Get Subject ================================
  const handleGetAllSubject = async () => {
    try {
      const getSubjects = await axiosInstance.get(`/subjects/getAll`);
      const responseData = getSubjects.data;
      setRows(responseData);
    } catch (error) {
      console.error("getSubjects Data", error.message);
    }
  };

  useEffect(() => {
    handleGetAllSubject();
  }, []);

  // ===================== Subject Create ============================
  const handleSubjectCreate = async (event) => {
    if (event.detail > 1) return;
    if (!name) {
      toast.error("Can't leave empty field");
      return;
    }

    try {
      const response = await axiosInstance.post(`/subjects/postSubjects`, {
        name: name,
      });
      if (response.status === 200) {
        toast.dismiss(toastId);
        const successToastId = toast.success("Subject saved successfully!", {
          duration: 1000,
        });
        setToastId(successToastId);
        setName("");
        handleGetAllSubject();
      }
    } catch (error) {
      toast.error("Sorry😢 Server Problem Can't Insert Subject 😢");
    }
  };

  // ======================Update Subject============================
  const handleUpdateSubject = async (event) => {
    if (event.detail > 1) return;
    if (!idSubjects) {
      toast.error("Please Select Any Row");
      return;
    }

    try {
      const response = await axiosInstance.put(`/subjects/updateSubjects`, {
        idSubjects: idSubjects,
        name: name,
      });
      if (response.status === 200) {
        toast.dismiss(toastId);
        const successToastId = toast.success("Subject Updated Successfully!", {
          duration: 1000,
        });
        setToastId(successToastId);
        setIdSubjects("");
        setName("");
        handleGetAllSubject();
      }
    } catch (error) {
      toast.error("Sorry😢 Server Problem Can't Updated Subject 😢");
    }
  };

  // ==================== Delete Subject ======================
  const handleDeleteSubject = async (event) => {
    if (event.detail > 1) return;
    if (!idSubjects) {
      toast.error("Please Select Any Row");
      return;
    }

    try {
      const response = await axiosInstance.delete(
        `/subjects/deleteSubjects?idSubjects=${idSubjects}`
      );
      if (response.status === 200) {
        toast.dismiss(toastId);
        const successToastId = toast.success("Subject Delete Successfully!", {
          duration: 1000,
        });
        setToastId(successToastId);
        setIdSubjects("");
        setName("");
        handleGetAllSubject();
      }
    } catch (error) {
      toast.error("Sorry😢 Server Problem Can't Delete Subject 😢");
    }
  };

  const handleTableDataSelected = (item) => {
    setIdSubjects(item.idSubjects);
    setName(item.name);
  };

  const handleResetData = () => {
    setIdSubjects("");
    setName("");
  };

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-6">
      <h1 className="text-3xl text-center font-bold text-gray-800 mb-4">
        Create Subject
      </h1>
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-6 ">
        <div className="flex flex-col items-center justify-center">
          <span className="text-xl font-semibold text-gray-700 mb-2">
            Subject Name
          </span>
          <input
            type="text"
            onChange={(event) => setName(event.target.value)}
            value={name}
            className="w-full max-w-md h-10 p-2 rounded-md border border-gray-300 bg-white text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <div className="flex space-x-4 items-center justify-center mt-6">
          <button
            onClick={handleSubjectCreate}
            className="flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <BiSolidBookAdd className="mr-2" />
            Add
          </button>
          <button
            onClick={handleUpdateSubject}
            className="flex items-center justify-center px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          >
            <MdEditSquare className="mr-2" />
            Edit
          </button>
          <button
            onClick={handleDeleteSubject}
            className="flex items-center justify-center px-4 py-2 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <MdDeleteForever className="mr-2" />
            Delete
          </button>
          <button
            onClick={handleResetData}
            className="flex items-center justify-center px-4 py-2 bg-gray-500 text-white rounded-lg shadow-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            <BiReset className="mr-2" />
            Reset
          </button>
        </div>
      </div>
      <div className="max-w-4xl mx-auto mt-8 bg-white rounded-lg shadow-xl p-6">
        <table className="w-full border-collapse">
          <thead className="bg-gray-200 sticky top-0">
            <tr className="font-bold divide-x">
              <th className="p-3">ID</th>
              <th className="p-3">Subject Name</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {rows.length > 0 ? (
              rows.map((item, index) => (
                <tr
                  key={index}
                  onClick={() => handleTableDataSelected(item)}
                  className={`cursor-pointer ${
                    idSubjects === item.idSubjects
                      ? "bg-blue-100"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <td className="p-3 border">{item.idSubjects}</td>
                  <td className="p-3 border">{item.name}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="2" className="p-3 text-gray-500">
                  No subjects found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Toaster />
    </div>
  );
};

export default SubjectCreate;
