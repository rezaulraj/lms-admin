import React from "react";
import { BiReset, BiSolidBookAdd } from "react-icons/bi";
import { FaTrashCan } from "react-icons/fa6";
import { MdEditSquare } from "react-icons/md";

const Sections = () => {
  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">Create Section</h1>

      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-6">
        <div className="grid grid-cols-1 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Section
            </label>
            <input
              type="text"
              //   onChange={(event) => setCategoryTitle(event.target.value)}
              //   value={categoryTitle}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
        </div>

        <div className="flex justify-center space-x-4">
          <button
            // onClick={addCategory}
            className="flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <BiSolidBookAdd className="mr-2" />
            Add
          </button>
          <button
            // onClick={updateCategory}
            className="flex items-center justify-center px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          >
            <MdEditSquare className="mr-2" />
            Edit
          </button>
          <button
            // onClick={resetCategory}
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
              <tr
                // key={cdata.idCategorys}
                // onClick={() => handelDataRetive(cdata)}
                //     className={`border-b hover:bg-gray-200 cursor-pointer ${
                //       cdata.idCategorys === idCategorys ? "bg-gray-200" : ""
                //     }`

                // }
              >
                <td className="px-4 py-2 text-sm text-gray-700">
                  {/* {index + 1} */}
                </td>
                <td className="px-4 py-2 text-sm text-gray-700">
                  {/* {cdata.name} */}
                </td>
                <td className="px-4 py-2 text-sm text-gray-700">
                  {/* {cdata.vocabType} */}
                </td>
                <td>
                  <button
                    // onClick={() => handleDelete(cdata.idCategorys)}
                    className="border bg-red-400 hover:bg-red-500  text-white px-2 py-1 rounded-md"
                  >
                    <FaTrashCan />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Sections;
