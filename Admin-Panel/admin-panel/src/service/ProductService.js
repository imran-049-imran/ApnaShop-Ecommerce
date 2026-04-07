import axios from "axios";
import { toast } from "react-toastify";

const API_URL = "http://localhost:8081/api/products";

export const addProduct = async(product, file) => {
    const formData = new FormData();

    formData.append(
        "product",
        new Blob([JSON.stringify(product)], { type: "application/json" })
    );

    if (file) {
        formData.append("file", file);
    }

    const res = await axios.post(API_URL, formData);
    return res.data;
};

export const getProductList = async() => {
    const res = await axios.get(API_URL);
    return res.data;
};

export const deleteProduct = async(id) => {
    await axios.delete(`${API_URL}/${id}`);
};