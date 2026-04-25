import Cart from "../../components/Cart/Cart"
import Nav from "../../components/Nav/Nav"
import RecommendedProducts from "../../components/RecommendedProducts/RecommendedProducts"
import ScrollToTop from "../../components/ScrollToTop/ScrollToTop"

import "./CartPage.css"

function CartPage() {
  return (
    <>
        <Nav/>
        <div id="cart-container">
            <Cart/>
            <RecommendedProducts/>
        </div>
        <ScrollToTop/>
    </>
  )
}

export default CartPage