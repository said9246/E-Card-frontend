import React from 'react';
import { Link } from 'react-router-dom';
// import 'react-toastify/dist/ReactToastify.css';
import { toast } from 'react-toastify';
const Product = ({items,cart , setCart}) => {

  const addToCart = (id,price,title,description,imgSrc) =>{
    const obj = {
      id,price,title,description,imgSrc
    }
    setCart([...cart, obj]);
    console.log("Cart element = ",cart)
    toast.success('Item added on cart')
  }

  return (
    <>
      <div className="container my-5 ">
        <div className="row ">
          {items.map((product) => (
            <div className=' col-lg-4 col-md-6 my-3 text-center '>

            <div className="card " style={{ width: '18rem' }} key={product.id} >

            <Link to={`/product/${product.id}`}
                     style={{
                        // display:'flex',
                        // justifyContent:'center',
                        // alignItems:'center'
                    }}>
              
              <img className="card-img-top" src={product.imgSrc} alt={product.name} />
              <div className="card-body">
                
              <h5 className="card-title">{product.title}</h5>
                      <p className="card-text">{product.description}</p>
                
                      <button className="btn btn-primary mx-3">
                        {product.price} ₹
                      </button>
                      <button
                      onClick={()=>addToCart(product.id,product.price,product.title,product.description,product.imgSrc)}
                       className="btn btn-warning"
                       >Add To Cart</button>
              </div>
            </Link>
            </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Product;
