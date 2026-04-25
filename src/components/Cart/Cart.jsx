import "./Cart.css"
import { useState } from "react";

const exampleProducts = [
  {
      id: 1,
      title: "Product 1",
      description: "Description for Product 1",
      price: 10.99,
      image: "https://via.placeholder.com/150",
      isNew: true
  },
  {
      id: 2,
      title: "Product 2",
      description: "Description for Product 2",
      price: 19.99,
      image: "https://via.placeholder.com/150",
      isNew: true
  },
  {
      id: 3,
      title: "Product 3",
      description: "Description for Product 3",
      price: 29.99,
      image: "https://via.placeholder.com/150",
      isNew: true
  },
  {
      id: 4,
      title: "Product 4",
      description: "Description for Product 4",
      price: 15.99,
      image: "https://via.placeholder.com/150",
      isNew: true
  },
  {
      id: 5,
      title: "Product 5",
      description: "Description for Product 1",
      price: 10.99,
      image: "https://via.placeholder.com/150",
      isNew: true
  },
]



function Cart() {
  const [cartItems, setCartItems] = useState(exampleProducts);

  // Function to remove an item from the cart
  const removeFromCart = (itemId) => {
      setCartItems(cartItems.filter(item => item.id !== itemId));
  };

  // Function to update the quantity of an item in the cart
  const updateQuantity = (itemId, newQuantity) => {
      setCartItems(cartItems.map(item => {
          if (item.id === itemId) {
              return { ...item, quantity: newQuantity };
          }
          return item;
      }));
  };

  return (
    <section className="bg-light my-5">
      <div className="container shadow-0">
        <div className="row">
          <div className="col-lg-9">
            <div className="card border shadow-0 mb-3">
              <div className="m-4">
                <h4 className="card-title mb-4">Your shopping cart</h4>
                {cartItems.map((item, index) => (
                  <div key={index} className="cart-item">
                    <div className="row gy-3 mb-4">
                      <div className="col-lg-4">
                        <img
                          src={item.image}
                          className="border rounded cart-item-image"
                          alt={item.title}
                        />
                      </div>
                      <div className="col-lg-8">
                        <div className="cart-item-details">
                          <h5 className="cart-item-title tag">{item.title}</h5>
                          <p className="cart-item-description">{item.description}</p>
                          <p className="cart-item-price tag">${item.price.toFixed(2)}</p>
                          <div className="cart-item-controls">
                            <input
                              type="number"
                              className="form-control cart-item-quantity"
                              value={item.quantity || 1}
                              onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                            />
                            <button className="btn btn-remove" onClick={() => removeFromCart(item.id)}>
                              <i className="fa-solid fa-trash"></i> Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-top pt-5 mx-5 mb-5">
                <p><i className="fas fa-truck text-muted fa-lg"></i> Free Delivery within 1-2 weeks</p>
                <p className="text-muted">
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-3">
            <div className="card shadow-0 border">
              <div className="card-body">
                <div className="d-flex justify-content-between">
                  <p className="mb-2">Total price:</p>
                  <p className="mb-2">$329.00</p>
                </div>
                <div className="d-flex justify-content-between">
                  <p className="mb-2 text-discount">Discount:</p>
                  <p className="mb-2 text-discount">-$60.00</p>
                </div>
                <div className="d-flex justify-content-between">
                  <p className="mb-2">Tax:</p>
                  <p className="mb-2">$14.00</p>
                </div>
                <hr />
                <div className="d-flex justify-content-between">
                  <p className="mb-2">Total price:</p>
                  <p className="mb-2 fw-bold">$283.00</p>
                </div>
                <div className="mt-3">
                  <a href="#" className="btn btn-purchase w-100 shadow-0 mb-2"> Make Purchase </a>
                  <a href="#" className="btn btn-back w-100 shadow-0 mt-2"> Back to shop </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cart;