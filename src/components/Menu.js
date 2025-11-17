import React from 'react';
import Margherita from "../assets/Margherita Pizza.png";
import Cheeseburger from "../assets/Cheeseburger.png";
import Caesars from "../assets/Caesar Salad.png";
import Spaghettib from "../assets/Spaghetti Bolognese.png";


const MENU = [
  { id: 1, name: 'Margherita Pizza', price: 8.5, img: Margherita  },
  { id: 2, name: 'Cheeseburger', price: 7.0, img: Cheeseburger },
  { id: 3, name: 'Caesar Salad', price: 6.5, img: Caesars },
  { id: 4, name: 'Spaghetti Bolognese', price: 9.0, img: Spaghettib }
];

export default function Menu({ addToCart }){
  return (
    <div>
      <h2>Menu</h2>
      <div className="grid">
        {MENU.map(item => (
          <div className="card menu-item" key={item.id}>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>${item.price.toFixed(2)}</p>
            <button onClick={()=>addToCart(item)}>Add to cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
