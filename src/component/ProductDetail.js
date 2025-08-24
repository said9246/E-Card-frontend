import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { items } from "./Data";

import Product from "./Product";
import {  toast } from "react-toastify";

const ProductDetail = ({ cart, setCart }) => {
  const { id } = useParams();

  const [product, setProduct] = useState({});
  const [relatedProduct, setrelatedProduct]=useState([]);

  const addToCart =()=>{

  }

  useEffect(() => {
    const filterProduct=items.filter((product)=>product.id==id)
    
    setProduct(filterProduct[0])

    const relatedProduct=items.filter((produt)=>produt.category===product.category)
    
    setrelatedProduct(relatedProduct)
    
  }, [id,product.category]);
  


  return (
    <>
    
      <div className="container con">
        <div className="img">

          <img src={product.imgSrc} alt="" />
         </div>
        <div className="text-center">
            <h1>{id}</h1>
          <h1 className="card-title">{product.title}</h1>
          <p className="card-text">{product.description}</p>
          <button className="btn btn-primary mx-3">{product.price} ₹</button>
          
          <button
            onClick={() =>
              addToCart(
                product.id,
                product.price,
                product.title,
                product.description,
                product.imgSrc
              )
            }
            className="btn btn-warning"
          >
            Add To Cart
          </button>



          
        </div>
      </div>


      <h1 className="text-center">Related Products</h1>
      <Product cart={cart} setCart={setCart} 
      items={relatedProduct}
       />
    </>
  );
};

export default ProductDetail;
