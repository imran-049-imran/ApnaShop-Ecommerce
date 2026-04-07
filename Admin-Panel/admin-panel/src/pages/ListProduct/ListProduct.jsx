import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { deleteProduct, getProductList } from "../../service/ProductService";
import { FaTrashAlt } from "react-icons/fa";
import "./ListProduct.css";

const ListProduct = () => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const data = await getProductList();
      setList(data);
    } catch (error) {
      toast.error("Error while fetching products");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await deleteProduct(id);
      toast.success("Product deleted successfully");

      setList((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      toast.error("Failed to delete product");
      console.error(error);
    }
  };

  return (
    <div className="container mt-3">
      <h2>Product List</h2>

      <table className="table table-hover">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {list.map((item) => (
            <tr key={item.id} className="fade-row">
              <td>
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    height={50}
                    width={50}
                    className="product-img"
                  />
                ) : (
                  "No Image"
                )}
              </td>

              <td>{item.name}</td>
              <td>{item.category}</td>
              <td>₹{item.price}</td>

              <td>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(item.id)}
                >
                  <FaTrashAlt />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListProduct;