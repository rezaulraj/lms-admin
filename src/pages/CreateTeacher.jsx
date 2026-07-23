import { useEffect, useState } from "react";
import { BiSolidBookAdd, BiReset } from "react-icons/bi";
import { MdEditSquare, MdDeleteForever } from "react-icons/md";
import { toast, Toaster } from "react-hot-toast";
import axios from "axios";

const CreateTeacher = () => {
  const [toastId, setToastId] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [idTeachers, setIdTeachers] = useState("");
  const [rows, setRows] = useState([]);

  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });

  const getAllTeachers = async () => {
    try {
      const getTeacherData = await axiosInstance.get(`/teachers/getAll`);
      const responseData = getTeacherData.data;
      setRows(responseData);
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    getAllTeachers();
  }, []);

  const handleSaveTeacher = async (event) => {
    if (event.detail > 1) return;

    if (!name || !email || !mobile || !address) {
      toast.error("All fields are required");
      return;
    }

    try {
      const response = await axiosInstance.post(`/teachers/postTeachers`, {
        name,
        email,
        mobile_no: mobile,
        address,
      });

      if (response.status === 200) {
        toast.dismiss(toastId);
        const successToastId = toast.success("Teacher saved successfully!", {
          duration: 1000,
        });
        setToastId(successToastId);
        setName("");
        setEmail("");
        setAddress("");
        setMobile("");
        getAllTeachers();
      }
    } catch (error) {
      toast.error("Server problem. Cannot insert teacher.");
    }
  };

  const handleUpdateTeacher = async (event) => {
    if (event.detail > 1) return;

    if (!name || !email || !mobile || !address) {
      toast.error("All fields are required");
      return;
    }

    try {
      const response = await axiosInstance.put(`/teachers/updateTeachers`, {
        idTeachers,
        name,
        email,
        mobile_no: mobile,
        address,
      });

      if (response.status === 200) {
        toast.dismiss(toastId);
        const successToastId = toast.success("Teacher Update successfully!", {
          duration: 1000,
        });
        setToastId(successToastId);
        setName("");
        setEmail("");
        setAddress("");
        setMobile("");
        getAllTeachers();
      }
    } catch (error) {
      toast.error("Server problem. Cannot Update teacher.");
    }
  };

  const handleDeleteTeacher = async (event) => {
    if (event.detail > 1) return;

    if (!idTeachers) {
      toast.error("Please Select a row");
      return;
    }

    try {
      const response = await axiosInstance.delete(
        `/teachers/deleteTeachers?idTeachers=${idTeachers}`
      );

      if (response.status === 200) {
        toast.dismiss(toastId);
        const successToastId = toast.success("Teacher delete successfully!", {
          duration: 1000,
        });
        setToastId(successToastId);
        setName("");
        setEmail("");
        setAddress("");
        setMobile("");
        getAllTeachers();
      }
    } catch (error) {
      toast.error("Server problem. Cannot delete teacher.");
    }
  };

  console.log("idTeachers", idTeachers);
  const handleReset = () => {
    setIdTeachers("");
    setName("");
    setEmail("");
    setAddress("");
    setMobile("");
  };

  const handleDataRetive = (teacher) => {
    setIdTeachers(teacher.idTeachers);
    setName(teacher.name);
    setEmail(teacher.email);
    setAddress(teacher.address);
    setMobile(teacher.mobile_no);
  };

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Teachers</h1>

      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-6">
        <Toaster />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Teacher Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Address
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Mobile
            </label>
            <input
              type="number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
        </div>

        <div className="flex justify-center space-x-4">
          <button
            onClick={handleSaveTeacher}
            className="flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <BiSolidBookAdd className="mr-2" />
            Add
          </button>
          <button
            onClick={handleUpdateTeacher}
            className="flex items-center justify-center px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          >
            <MdEditSquare className="mr-2" />
            Edit
          </button>
          <button
            onClick={handleDeleteTeacher}
            className="flex items-center justify-center px-4 py-2 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <MdDeleteForever className="mr-2" />
            Delete
          </button>
          <button
            onClick={handleReset}
            className="flex items-center justify-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            <BiReset className="mr-2" />
            Reset
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-8 bg-white rounded-lg shadow-xl p-6">
        <h2 className="text-xl font-semibold text-indigo-900 mb-4">
          Teacher List
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-indigo-50">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium text-indigo-900">
                  Index
                </th>
                <th className="px-4 py-2 text-left text-sm font-medium text-indigo-900">
                  Teacher Name
                </th>
                <th className="px-4 py-2 text-left text-sm font-medium text-indigo-900">
                  Email
                </th>
                <th className="px-4 py-2 text-left text-sm font-medium text-indigo-900">
                  Mobile
                </th>
                <th className="px-4 py-2 text-left text-sm font-medium text-indigo-900">
                  Address
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((teacher, index) => (
                <tr
                  key={teacher.idTeachers}
                  onClick={() => handleDataRetive(teacher)}
                  className="border-b"
                >
                  <td className="px-4 py-2 text-sm text-gray-700">
                    {index + 1}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-700">
                    {teacher.name}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-700">
                    {teacher.email}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-700">
                    {teacher.mobile_no}
                  </td>
                  <td className="px-4 py-2 text-sm text-gray-700">
                    {teacher.address}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CreateTeacher;
