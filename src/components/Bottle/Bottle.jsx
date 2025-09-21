import React from "react";
import "./Bottle.css";

const Bottle = ({ bottle ,handleSetCart}) => {
  const { img, name, price, seller } = bottle;
  const handleBuyNow =(bottle)=>{
    handleSetCart(bottle)
  }
  return (
    <div className="bottle-card">
      <div>
        <img src={img} alt="" width={"350px"} />
      </div>
      <div>
        <p>Name:{name}</p>
        <p>Price:${price}</p>
        <p>Brand:{seller}</p>
      </div>
      <div className="btn-container">
        <button className="btn" onClick={()=>{handleBuyNow(bottle)}}>Buy Now</button>
      </div>
    </div>
  );
};

export default Bottle;
