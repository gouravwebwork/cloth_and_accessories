import React, { useState, useEffect, useRef } from 'react'
import axios from "axios";
import { useNavigate } from 'react-router-dom';
function ProductUpload() {
    const navigate = useNavigate();
    const imageRef = useRef();

    const [product, setProduct] = useState({
        productName: "",
        productPrice: "",
        productCategory: "",
        productDescription: "",
        productStock: "",
        productImage: null

    });

    const handleTyping = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value,
        });
    };
    const handleImage = (e) => {
        setProduct({
            ...product,
            productImage: e.target.files[0],
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const productData = new FormData();
        productData.append("productName", product.productName);
        productData.append("productPrice", product.productPrice);
        productData.append("productCategory", product.productCategory);
        productData.append("productDescription", product.productDescription);
        productData.append("productStock", product.productStock);
        productData.append("productImage", product.productImage);



        try {
            const response = await axios.post("http://localhost:3000/api/product",
                productData,
                {
                    withCredentials: true
                }
            );

            if (response.status === 200) {
                alert("Product Add SuccessFully");
            }

            setProduct({
                productName: "",
                productPrice: "",
                productCategory: "",
                productDescription: "",
                productStock: "",
                productImage: null
            })
            imageRef.current.value = "";

        } catch (error) {
            if (error.response.status === 401) {
                alert(error.response.data.message);
                navigate("/login");
            }
            else if (error.response.status === 402) {
                alert(error.response.data.message);
            }
        }
    }


    return (
        <div className='h-screen w-screen bg-blue-500 flex justify-center items-center'>
            <div className='h-[70vh] w-[90vw] bg-blue-700 mt-20 px-10 rounded-xl shadow-2xl shadow-white/40'>
                <h1 className='text-3xl font-semibold text-yellow-300 my-6'>Add Products</h1>
                <form onSubmit={handleSubmit} className='grid grid-cols-3 gap-10'>
                    <input type="text"
                        onChange={handleTyping}
                        value={product.productName}
                        name="productName"
                        placeholder='Product Name'
                        className='border text-white placeholder:text-white py-2 pl-4 rounded-xl'
                    />
                    <input type="number"
                        onChange={handleTyping}
                        value={product.productPrice}
                        name='productPrice'
                        placeholder='Product Price'
                        className='border text-white placeholder:text-white py-2 pl-4 rounded-xl'
                    />
                    <select
                        onChange={handleTyping}
                        value={product.productCategory}
                        name="productCategory"
                        className="border text-white py-2 pl-4 rounded-xl bg-blue-700"
                    >
                        <option value="">Select Category</option>
                       <option value="Cloth">Cloths</option>
                        <option value="Accessories">Accessories</option>
                    </select>
                    <input type="text"
                        onChange={handleTyping}
                        value={product.productDescription}
                        name="productDescription"
                        placeholder='Product Description'
                        className='border text-white placeholder:text-white py-2 pl-4 rounded-xl'
                    />
                    <input type="number"
                        onChange={handleTyping}
                        value={product.productStock}
                        name="productStock"
                        placeholder='Product Stock'
                        className='border text-white placeholder:text-white py-2 pl-4 rounded-xl'
                    />
                    <input type="file"
                        ref={imageRef}
                        onChange={handleImage}
                        name='productImage'
                        placeholder='Product Image'
                        className='border text-white placeholder:text-white py-2 pl-4 rounded-xl'
                    />


                    <button className=' border w-50 py-2 rounded-full text-white text-xl bg-yellow-500'>Upload Product</button>
                </form>


            </div>
        </div>
    )
}

export default ProductUpload