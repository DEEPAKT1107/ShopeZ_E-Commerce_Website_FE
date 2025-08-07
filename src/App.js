import {BrowserRouter, Routes, Route} from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import Welcome from './pages/Welcome';
import Signin from './pages/Signin';
import Signup from './pages/Signup';
import Admin from './pages/Admin';
import Customer from './pages/Customer';
import AddProduct from './pages/AddProduct';
import UpdateProduct from './pages/UpdateProduct';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import PaymentSuccess from './pages/PaymentSuccess';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const username = localStorage.getItem("username");

  useEffect(() => {
    if (username) {
      fetch(`http://localhost:8080/viewCart?username=${username}`)
        .then(res => res.json())
        .then(data => {
          const uniqueItems = new Set(data.map(item => item.productId));
          setCartCount(uniqueItems.size);
        })
        .catch(err => console.error("Cart fetch failed:", err));
    }
  }, [username]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/sign_in_page" element={<Signin />} />
        <Route path="/sign_up_page" element={<Signup />} />
        <Route path="/admin_page" element={<Admin />} />
        <Route path="/customer_page" element={<Customer cartCount={cartCount} setCartCount={setCartCount} />} />
        <Route path="/addProduct" element={<AddProduct />} />
        <Route path="/updateProduct" element={<UpdateProduct />} />
        <Route path="/product/:id" element={<ProductDetails cartCount={cartCount} setCartCount={setCartCount} />} />
        <Route path="/view_cart" element={<Cart />} />
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
