import React from "react";
import { use, useState } from "react";
import Bottle from "../Bottle/Bottle";
import "./Bottles.css";
const Bottles = ({ bottlesPromise }) => {
  const bottles = use(bottlesPromise);
  const [cart, setCart] = useState([]);
  const handleSetCart = (bottle) => {
    const newCart = [...cart, bottle];
    setCart(newCart);
  };
   const handleDelete = (indexToRemove) => {
    const newCart = cart.filter((num,index) => index !== indexToRemove);
    setCart(newCart);
  };
  return (
    <div>
      <h3>Bottles:{bottles.length}</h3>
      <h3>Cart:Bottle Selected {cart.length}</h3>
      <div className="added-cart">
        {cart.map((item, index) => (
          <div key={index} className="added-cart-item">
            <img src={item.img} alt={item.name} width={"80px"} />
            <p>{item.name}</p>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </div>
        ))}
      </div>
      <div className="bottles-container">
        {bottles.map((bottle) => (
          <Bottle
            key={bottle.id}
            bottle={bottle}
            handleSetCart={handleSetCart}
          ></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;
