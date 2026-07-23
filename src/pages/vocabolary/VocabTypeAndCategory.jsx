import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { BiReset, BiSolidBookAdd } from "react-icons/bi";
import { FaTrashCan } from "react-icons/fa6";
import { MdEditSquare } from "react-icons/md";

const VocabTypeAndCategory = () => {
  const [categories, setCategories] = useState([]);
  const [categoryTitle, setCategoryTitle] = useState("");
  const [vocabType, setVocabType] = useState("");
  const [idCategorys, setIdCategorys] = useState("");
  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });
  const addCategory = async () => {
    try {
      if (!categoryTitle || !vocabType) {
        toast.error("category name or vocab Type not empty");
      }

      const trimCategoryName = categoryTitle.trim().replace(/\s+/g, " ");
      const trimVocabType = vocabType.trim().replace(/\s+/g, " ");

      if (trimCategoryName && trimVocabType) {
        const response = await axiosInstance.post("/categorys/postCategorys", {
          name: trimCategoryName.toLowerCase(),
          vocabType: trimVocabType,
        });
        if (response.status === 200) {
          toast.success("new category added");
          setCategories((prevCategories) => [...prevCategories, response.data]);
        } else {
          toast.error("Some thing went to worng");
        }

        setCategoryTitle("");
        setVocabType("");
      }
    } catch (error) {
      console.log("Error in category post", error);
    }
  };

  const updateCategory = async () => {
    try {
      if (!idCategorys) {
        toast.error("Category not found");
        return;
      }

      // Trim whitespace from inputs
      const trimmedCategoryTitle = categoryTitle.trim().replace(/\s+/g, " ");
      const trimmedVocabType = vocabType.trim().replace(/\s+/g, " ");

      if (trimmedCategoryTitle && trimmedVocabType) {
        const response = await axiosInstance.put(
          `/categorys/updateCategorys?idCategorys=${idCategorys}&name=${trimmedCategoryTitle}&vocabType=${trimmedVocabType}`
        );

        if (response.status === 200) {
          toast.success("Category updated");
          setCategories((prevCategories) => {
            const updatedCategories = prevCategories.map((category) =>
              category.idCategorys === idCategorys
                ? {
                    ...category,
                    name: trimmedCategoryTitle,
                    vocabType: trimmedVocabType,
                  }
                : category
            );
            return updatedCategories;
          });
        } else {
          toast.error("Sorry, something went wrong");
        }
      }

      // Reset form fields
      setIdCategorys("");
      setCategoryTitle("");
      setVocabType("");
    } catch (error) {
      console.log("Error in category update", error);
    }
  };

  const handleDelete = async (idCategorys) => {
    try {
      if (!idCategorys) {
        toast.error("select a row");
      }
      const response = await axiosInstance.delete(
        `/categorys/deleteCategoriesByID?idCategorys=${idCategorys}`
      );

      if (response) {
        toast.success("row delete success");
        setCategories((prevCategories) =>
          prevCategories.filter(
            (category) => category.idCategorys !== idCategorys
          )
        );
      }
      setCategoryTitle("");
      setVocabType("");
      setIdCategorys("");
    } catch (error) {
      console.log("Error in delete category", error);
    }
  };

  const getAllCategory = async () => {
    try {
      const response = await axiosInstance.get("/categorys/getAll");
      setCategories(response.data);
    } catch (error) {
      console.log("Error in getAllCategory", error);
    }
  };

  useEffect(() => {
    getAllCategory();
  }, []);

  const handelDataRetive = (category) => {
    if (!category) {
      console.error("Category is undefined");
      return;
    }
    setIdCategorys(category.idCategorys);
    setVocabType(category.vocabType);
    setCategoryTitle(category.name);
  };
  const resetCategory = () => {
    setIdCategorys("");
    setCategoryTitle("");
    setVocabType("");
  };

  // console.log(categories);

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Create Categorys</h1>

      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-6">
        <div className="grid grid-cols-1 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Category Title
            </label>
            <input
              type="text"
              onChange={(event) => setCategoryTitle(event.target.value)}
              value={categoryTitle}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Vocab Type
            </label>

            <select
              name=""
              id="vocab-type"
              value={vocabType}
              onChange={(event) => setVocabType(event.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            >
              <option>---option select---</option>
              <option value="Freemium">Freemium</option>
              <option value="Premium">Premium</option>
            </select>
          </div>
        </div>

        <div className="flex justify-center space-x-4">
          <button
            onClick={addCategory}
            className="flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <BiSolidBookAdd className="mr-2" />
            Add
          </button>
          <button
            onClick={updateCategory}
            className="flex items-center justify-center px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          >
            <MdEditSquare className="mr-2" />
            Edit
          </button>
          <button
            onClick={resetCategory}
            className="flex items-center justify-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500"
          >
            <BiReset className="mr-2" />
            Reset
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-8 bg-white rounded-lg shadow-xl p-6">
        <h2 className="text-xl font-semibold text-indigo-900 mb-4">
          Chapater List
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-indigo-50">
              <tr>
                <th className="px-4 py-2 text-left text-sm font-medium text-indigo-900">
                  ID
                </th>
                <th className="px-4 py-2 text-left text-sm font-medium text-indigo-900">
                  Course Name
                </th>
                <th className="px-4 py-2 text-left text-sm font-medium text-indigo-900">
                  Chapter Name
                </th>
                <th className="px-4 py-2 text-left text-sm font-medium text-indigo-900">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {categories &&
                categories.map((cdata, index) => (
                  <tr
                    key={cdata.idCategorys}
                    onClick={() => handelDataRetive(cdata)}
                    className={`border-b hover:bg-gray-200 cursor-pointer ${
                      cdata.idCategorys === idCategorys ? "bg-gray-200" : ""
                    }`}
                  >
                    <td className="px-4 py-2 text-sm text-gray-700">
                      {index + 1}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-700">
                      {cdata.name}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-700">
                      {cdata.vocabType}
                    </td>
                    <td >
                      <button
                        onClick={() => handleDelete(cdata.idCategorys)}
                        className="border bg-red-400 hover:bg-red-500  text-white px-2 py-1 rounded-md"
                      >
                        <FaTrashCan />
                      </button>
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

export default VocabTypeAndCategory;
