import Nav from "../../components/Nav/Nav";
import Products from "../../components/Products/Products";
import "./ProductsPage.css"
import Footer from "../../components/Footer/Footer"

function ProductsPage() {

  return (
    <>
      <Nav />
      <div id="products-container">
        <Products/>
        <Footer/>
      </div>
    </>
  );
}

export default ProductsPage;
