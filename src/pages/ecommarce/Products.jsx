import axios from "axios";
import React, { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { useNavigate } from "react-router-dom"; // Import useNavigate

const Products = () => {
  const [products, setProducts] = useState([]);
  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });

  const navigate = useNavigate(); // Initialize useNavigate

  const getAllProduct = async () => {
    try {
      const response = await axiosInstance.get("/products/getAll");
      const data = response.data;
      setProducts(data);
    } catch (error) {
      console.log("Error in get all products");
    }
  };

  useEffect(() => {
    getAllProduct();
  }, []);

  const redirectToEditPage = (id) => {
    navigate(`/product/setup/${id}`); // Use navigate to redirect
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(
        `/products/deleteProductsByID?idProducts=${id}`
      );
    } catch (error) {
      console.log("Error in Product delete data");
    }
  };

  const rediractToCreateProduct = async () => {
    navigate("/product/setup");
  };

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            All Products
          </h1>
          <button
            onClick={rediractToCreateProduct} // Redirect to add product page
            className="bg-blue-600 text-white px-3 py-2 shadow-lg rounded-md"
          >
            Add Product
          </button>
        </div>
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Image
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Author
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Page
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {products &&
                products.map((blog) => (
                  <tr
                    key={blog.idProducts}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <img
                        src={blog?.Image?.image_url}
                        alt={blog.name}
                        className="w-12 h-12 rounded-md object-cover"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {blog.title}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {blog.author}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {blog.page}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {blog.price}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => redirectToEditPage(blog.idProducts)} // Pass a callback function
                        className="text-blue-600 hover:text-blue-900 mr-4"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(blog.idProducts)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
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

export default Products;
