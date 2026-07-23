import React, { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Toaster, toast } from "react-hot-toast";
import { FaPhotoVideo } from "react-icons/fa";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const ProductSetup = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [downPrice, setDownPrice] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [category, setCategory] = useState("normal");
  const [language, setLanguage] = useState("english");
  const [author, setAuthor] = useState("");
  const [page, setPage] = useState("");
  const [type, setType] = useState("");
  const [idProducts, setIdProducts] = useState(null);
  const [idImages, setIdImages] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();
  const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
  });

  // Handle image upload and preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const getAllProduct = async () => {
    try {
      const response = await axiosInstance.get("/products/getAll");
      const data = response.data;
      const product = data.find(
        (product) => product?.idProducts === Number(id)
      );
      console.log("products", product);

      if (product) {
        setTitle(product.title);
        setDescription(product.description);
        setPrice(product.price);
        setDownPrice(product.downPrice);
        setCategory(product.category);
        setLanguage(product.language);
        setAuthor(product.author);
        setPage(product.page);
        setType(product.type);
        setIdProducts(product.idProducts);
        setIdImages(product.idImages);
        setImagePreview(product.Image?.image_url); // Set image preview if an image exists
      }
      // console.log(product);
    } catch (error) {
      console.log("Error in get all products");
    }
  };

  useEffect(() => {
    getAllProduct();
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!title || !description || !price || !image) {
        toast.error("Please fill all required fields.");
        return;
      }
      const productData = {
        title,
        description,
        price,
        downPrice,
        image,
        category,
        language,
        author,
        page,
        type,
      };
      await axiosInstance.post("/products/postProducts", { productData });

      // console.log("Product Data:", productData);
      toast.success("Product saved successfully!");
    } catch (error) {
      console.log("Error from new product add");
    }
  };

  const handleUpadate = async () => {
    const productData = {
      title,
      description,
      price,
      downPrice,
      image,
      category,
      language,
      author,
      page,
      type,
      idProducts,
      idImages,
    };
    await axiosInstance.put("/products/updateProductsByID", { productData });
    toast.success("Product update successfully!");
  };

  const rediractToProducts = () => {
    navigate("/products");
  };

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8 relative">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Product Setup
        </h1>
        <div className="absolute right-2 top-2">
          <button
            onClick={rediractToProducts}
            className="bg-blue-600 text-white shadow-md px-2 py-2 rounded-md font-semibold"
          >
            Products
          </button>
        </div>
        <Toaster />

        {/* Product Name */}
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Product Name
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter product name"
            required
          />
        </div>

        {/* Product Description */}
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Product Description
          </label>
          <ReactQuill
            theme="snow"
            value={description}
            onChange={setDescription}
            placeholder="Write product description..."
            className="bg-white rounded-lg"
          />
        </div>

        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Price
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter price"
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Discount Price
          </label>
          <input
            type="number"
            value={downPrice}
            onChange={(e) => setDownPrice(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter discount price"
          />
        </div>

        {/* Image Upload and Preview */}
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Product Image
          </label>
          <div className="flex items-center gap-4">
            <label
              htmlFor="image"
              className="flex items-center justify-center w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500"
            >
              <FaPhotoVideo className="text-3xl text-gray-400" />
              <input
                type="file"
                id="image"
                name="image"
                onChange={handleImageChange}
                className="hidden"
                required
              />
            </label>
            {imagePreview && (
              <div className="w-24 h-24 rounded-lg overflow-hidden">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="normal">Normal Book</option>
            <option value="pdf">PDF Book</option>
          </select>
        </div>
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Language
          </label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="english">English</option>
            <option value="bangla">Bangla</option>
            <option value="bangla">English + Bangla</option>
          </select>
        </div>
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Author
          </label>
          <select
            value={category}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="normal">Shampad</option>
            <option value="pdf">Roky</option>
          </select>
        </div>
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Number of page
          </label>
          <input
            type="number"
            value={page}
            onChange={(e) => setPage(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter discount price"
          />
        </div>

        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            For whom
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="ssc">Ssc</option>
            <option value="hss">Hsc</option>
            <option value="ielts">Ielts</option>
            <option value="everyone">Everyone</option>
            <option value="gre">GRE</option>
            <option value="gmat">GMAT</option>
          </select>
        </div>

        {/* Save Button */}
        <div className="flex justify-center mt-8">
          {id ? (
            <button
              onClick={handleUpadate}
              className="bg-blue-600 text-white w-full px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
            >
              Update Product
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="bg-blue-600 text-white w-full px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
            >
              Save Product
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductSetup;
