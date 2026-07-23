import React, { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Toaster, toast } from "react-hot-toast";
import { FaPhotoVideo, FaFilePdf, FaTimes } from "react-icons/fa";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EbookSetup = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [downPrice, setDownPrice] = useState("");
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfPreview, setPdfPreview] = useState(null);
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

  // Handle multiple image uploads and previews
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    if (files.length + images.length > 5) {
      toast.error("You can upload maximum 5 images");
      return;
    }

    const newImages = [...images];
    const newPreviews = [...imagePreviews];

    files.forEach((file) => {
      if (file.type.startsWith("image/")) {
        newImages.push(file);
        newPreviews.push(URL.createObjectURL(file));
      }
    });

    setImages(newImages);
    setImagePreviews(newPreviews);
  };

  // Handle PDF upload and preview
  const handlePdfChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      setPdfFile(file);
      setPdfPreview(URL.createObjectURL(file));
    } else {
      toast.error("Please upload a valid PDF file");
    }
  };

  // Remove an image from the selection
  const removeImage = (index) => {
    const newImages = [...images];
    const newPreviews = [...imagePreviews];

    newImages.splice(index, 1);
    newPreviews.splice(index, 1);

    setImages(newImages);
    setImagePreviews(newPreviews);
  };

  // Remove PDF file
  const removePdf = () => {
    setPdfFile(null);
    setPdfPreview(null);
  };

  const getAllProduct = async () => {
    try {
      const response = await axiosInstance.get("/products/getAll");
      const data = response.data;
      const product = data.find(
        (product) => product?.idProducts === Number(id)
      );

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

        // Handle existing images and PDF
        if (product.Images && product.Images.length > 0) {
          const previews = product.Images.map((img) => img.image_url);
          setImagePreviews(previews);
        }

        if (product.Pdf) {
          setPdfPreview(product.Pdf.file_url);
        }
      }
    } catch (error) {
      console.log("Error in get all products");
    }
  };

  useEffect(() => {
    if (id) {
      getAllProduct();
    }
  }, [id]);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!title || !description || !price || images.length === 0) {
        toast.error("Please fill all required fields.");
        return;
      }

      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("downPrice", downPrice);
      formData.append("category", category);
      formData.append("language", language);
      formData.append("author", author);
      formData.append("page", page);
      formData.append("type", type);

      // Append all images
      images.forEach((image, index) => {
        formData.append(`images`, image);
      });

      // Append PDF if exists
      if (pdfFile) {
        formData.append("pdf", pdfFile);
      }

      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      };

      await axiosInstance.post("/products/postProducts", formData, config);
      toast.success("Product saved successfully!");
      navigate("/");
    } catch (error) {
      console.log("Error from new product add", error);
      toast.error("Error saving product");
    }
  };

  const handleUpdate = async () => {
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("downPrice", downPrice);
      formData.append("category", category);
      formData.append("language", language);
      formData.append("author", author);
      formData.append("page", page);
      formData.append("type", type);
      formData.append("idProducts", idProducts);
      formData.append("idImages", idImages);

      // Append new images
      images.forEach((image, index) => {
        formData.append(`images`, image);
      });

      // Append PDF if exists
      if (pdfFile) {
        formData.append("pdf", pdfFile);
      }

      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      };

      await axiosInstance.put("/products/updateProductsByID", formData, config);
      toast.success("Product updated successfully!");
      navigate("/");
    } catch (error) {
      console.log("Error updating product", error);
      toast.error("Error updating product");
    }
  };

  const redirectToProducts = () => {
    navigate("/");
  };

  return (
    <div className="w-full h-screen overflow-y-scroll bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8 relative">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          E-Book Setup
        </h1>
        <div className="absolute right-2 top-2">
          <button
            onClick={redirectToProducts}
            className="bg-blue-600 text-white shadow-md px-2 py-2 rounded-md font-semibold"
          >
            E-Books
          </button>
        </div>
        <Toaster />

        {/* Product Name */}
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            E-Book Name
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
            E-Book Description
          </label>
          <ReactQuill
            theme="snow"
            value={description}
            onChange={setDescription}
            placeholder="Write product description..."
            className="bg-white rounded-lg"
          />
        </div>

        {/* Price Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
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
          <div>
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
        </div>

        {/* Multiple Image Upload and Preview */}
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            Product Images (Max 5)
          </label>
          <div className="flex flex-wrap gap-4 mb-4">
            {/* Image upload button */}
            <label
              htmlFor="images"
              className="flex items-center justify-center w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500"
            >
              <FaPhotoVideo className="text-3xl text-gray-400" />
              <input
                type="file"
                id="images"
                name="images"
                onChange={handleImageChange}
                className="hidden"
                multiple
                accept="image/*"
              />
            </label>

            {/* Image previews */}
            {imagePreviews.map((preview, index) => (
              <div
                key={index}
                className="relative w-24 h-24 rounded-lg overflow-hidden group"
              >
                <img
                  src={preview}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <FaTimes className="text-xs" />
                </button>
              </div>
            ))}
          </div>
          {imagePreviews.length === 0 && (
            <p className="text-sm text-gray-500">No images selected</p>
          )}
        </div>

        {/* PDF Upload Section */}
        <div className="mb-6">
          <label className="block text-lg font-semibold text-gray-700 mb-2">
            E-Book PDF File
          </label>
          <div className="flex items-center gap-4">
            <label
              htmlFor="pdf"
              className="flex items-center justify-center w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500"
            >
              <FaFilePdf className="text-3xl text-gray-400" />
              <input
                type="file"
                id="pdf"
                name="pdf"
                onChange={handlePdfChange}
                className="hidden"
                accept="application/pdf"
              />
            </label>

            {pdfPreview && (
              <div className="relative flex items-center gap-2 p-3 border border-gray-200 rounded-lg">
                <FaFilePdf className="text-3xl text-red-500" />
                <div>
                  <p className="font-medium">PDF File</p>
                  <p className="text-sm text-gray-500">Ready to upload</p>
                </div>
                <button
                  onClick={removePdf}
                  className="absolute top-1 right-1 text-gray-500 hover:text-red-500"
                >
                  <FaTimes />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Additional Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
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
          <div>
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
              <option value="both">English + Bangla</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">
              Author
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter author name"
            />
          </div>
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-2">
              Number of pages
            </label>
            <input
              type="number"
              value={page}
              onChange={(e) => setPage(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter page count"
            />
          </div>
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
            <option value="ssc">SSC</option>
            <option value="hsc">HSC</option>
            <option value="ielts">IELTS</option>
            <option value="everyone">Everyone</option>
            <option value="gre">GRE</option>
            <option value="gmat">GMAT</option>
          </select>
        </div>

        {/* Save/Update Button */}
        <div className="flex justify-center mt-8">
          {id ? (
            <button
              onClick={handleUpdate}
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

export default EbookSetup;
