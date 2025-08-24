import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <>

    <div className="Header sticky-top">
      <div className="nav-bar">

        <Link to={"/"} className="logo">CartLogo</Link>

        <form action="" className='search-ba'>
          
          <input type="text" name="" id=""  />
          
        </form>

        <Link to={"/cart"}  className="cart">cart</Link>
      </div>





      <div className="nav-bar-wraper">
        
        <div className="items">Filter by {"->"}</div>
        <div className="items">No Filter</div>
        <div className="items">Mobiles</div>
        <div className="items">Laptops</div>
        <div className="items">Tablets</div>
        <div className="items">{">="}29999</div>
        <div className="items">{">="}49999</div>
        <div className="items">{">="}69999</div>
        <div className="items">{">="}89999</div>
      </div>

    </div>
    
    
    </>
  )
}

export default Header