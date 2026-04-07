import React, { useState } from "react";
import { assets } from "../../assets/assets";
import { toast } from "react-toastify";
import { addProduct } from "../../service/ProductService";

const AddProduct = () => {
  const [image, setImage] = useState(null);

  const [data, setData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",

  });

  // ================= INPUT CHANGE =================
  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      toast.error("Please select an image");
      return;
    }

    const loadingToast = toast.loading("Adding product...");

    try {
      await addProduct(
        {
          ...data,
          price: Number(data.price),
          rating: Number(data.rating), // ⭐ Send rating as number
        },
        image
      );

      toast.dismiss(loadingToast);
      toast.success("Product added successfully!");

      // Reset form
      setData({
        name: "",
        description: "",
        price: "",
        category: "",
        rating: "", // ⭐ Reset rating
      });
      setImage(null);
      document.getElementById("image").value = "";
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error("Error adding product");
      console.error(error);
    }
  };

  return (
    <div className="mx-3 mt-3">
      <div className="row">
        <div className="card col-md-6 shadow-sm p-0">
          <div className="card-body">
            <h3 className="mb-4">Add Product</h3>

            <form onSubmit={handleSubmit}>
              {/* ================= IMAGE ================= */}
              <div className="mb-3 text-center">
                <label htmlFor="image">
                  <img
                    src={image ? URL.createObjectURL(image) : assets.upload}
                    height={120}
                    alt="upload"
                    style={{ cursor: "pointer" }}
                  />
                </label>
                <input
                  type="file"
                  id="image"
                  hidden
                  accept="image/*"
                  onChange={(e) => setImage(e.target.files[0])}
                />
              </div>

              {/* ================= NAME ================= */}
              <input
                className="form-control mb-2"
                name="name"
                placeholder="Product Name"
                value={data.name}
                onChange={onChangeHandler}
                required
              />

              {/* ================= DESCRIPTION ================= */}
              <textarea
                className="form-control mb-2"
                name="description"
                placeholder="Description"
                rows="3"
                value={data.description}
                onChange={onChangeHandler}
                required
              />

              {/* ================= CATEGORY ================= */}
              <select
                className="form-control mb-2"
                name="category"
                value={data.category}
                onChange={onChangeHandler}
                required
              >
                <option value="">Select Category</option>
                <option value="Mobiles">Mobiles</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Home & Furniture">Home & Furniture</option>
                <option value="accessories">Accessories</option>
                <option value="beauty">Beauty</option>
                <option value="Grocery">Grocery</option>
                <option value="Books">Books</option>
                <option value="art supplies">Art Supplies</option>
                <option value="Toys & Games">Toys & Games</option>
                <option value="bath">Bath</option>
                <option value="baby products">Baby Products</option>
                <option value="bags">Bags</option>
                 <option value="watch">Watches</option>
                <option value="bakery">Bakery</option>
              </select>

              {/* ================= PRICE ================= */}
              <input
                type="number"
                className="form-control mb-2"
                name="price"
                placeholder="Price"
                value={data.price}
                onChange={onChangeHandler}
                required
              />

              {/* ================= RATING ================= */}
              {/* <input
                type="number"
                className="form-control mb-3"
                name="rating"
                placeholder="Rating (1-5)"
                min="1"
                max="5"
                step="0.1"
                value={data.rating}
                onChange={onChangeHandler}
                required
              /> */}

              <button className="btn btn-primary w-100">
                Save Product
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;