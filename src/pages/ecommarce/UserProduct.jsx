import React, { useEffect, useState } from "react";
import axios from "axios";
import { Toaster, toast } from "react-hot-toast";
import { useParams } from "react-router-dom";

const UserProduct = () => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams(); // Get the order ID from the URL

  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL, // Replace with your API base URL
  });

  // Fetch order details
  const getAllProduct = async () => {
    try {
      const response = await axiosInstance.get("/orders/getAll");
      const data = response.data;

      // Find the order with the matching ID
      const product = data.find((product) => product?.idOrders === Number(id));
      setOrder(product);
      console.log("Order:", product); // Log the order data for debugging
      setLoading(false);
    } catch (error) {
      console.log("Error fetching order:", error);
      toast.error("Failed to fetch order details.");
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllProduct();
  }, [id]); // Fetch data whenever the `id` changes

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600">No order found.</p>
      </div>
    );
  }

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-6">
      <Toaster />
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Order Details</h1>

        {/* User Information Section */}
        <div className="bg-white shadow-md rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Customer Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Name:</p>
              <p className="text-lg font-medium text-gray-900">{order.uname}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Shipping Address:</p>
              <p className="text-lg font-medium text-gray-900">
                {order.shppingAddress}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Phone:</p>
              <p className="text-lg font-medium text-gray-900">{order.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">City:</p>
              <p className="text-lg font-medium text-gray-900">{order.city}</p>
            </div>
          </div>
        </div>

        {/* Order Items Table */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <h2 className="text-xl font-semibold text-gray-800 p-6">
            Ordered Items
          </h2>
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quantity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {(Array.isArray(order?.Product)
                ? order.Product
                : [order?.Product]
              ).map((product) => (
                <tr
                  key={product.idOrders}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                        src={product?.image}
                        alt={product.title}
                        className="w-12 h-12 rounded-md object-cover"
                      />
                      <div className="ml-4">
                        <p className="text-sm font-medium text-gray-900">
                          {product.title}
                        </p>
                        <p className="text-sm text-gray-500">
                          BDT {product.downPrice}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    BDT {product.price}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {product?.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    BDT {Number(product.price) * Number(product.quantity)}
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

export default UserProduct;
