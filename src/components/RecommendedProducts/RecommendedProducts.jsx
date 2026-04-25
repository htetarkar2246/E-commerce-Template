import { useState } from "react";
import { Link } from "react-router-dom";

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
      isNew: false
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
      isNew: false
  },
]

function RecommendedProducts() {

  const [products] = useState(exampleProducts);
  const itemsPerSlideDesktop = 4;
  const itemsPerSlideMobile = 2;
  const totalSlides = Math.ceil(products.length / itemsPerSlideDesktop);

  return (
      <section>
          <div className="container my-5">
              <h2 id="heading" className="text-center mb-4">Recommended Products</h2>
              <div id="featuredProductsCarousel" className="carousel slide" data-bs-ride="carousel">
                  <div className="carousel-inner">
                  {[...Array(totalSlides)].map((_, index) => (
                    <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                        <div className="row justify-content-start gx-2">
                            {products.slice(index * (window.innerWidth < 576 ? itemsPerSlideMobile : itemsPerSlideDesktop), (index + 1) * (window.innerWidth < 576 ? itemsPerSlideMobile : itemsPerSlideDesktop)).map(product => (
                                <div key={product.id} className={`col-lg-3 col-md-6 col-sm-6 ${index === 0 ? 'col-xs-6' : 'col-xs-12'}`}>
                                    <div className="card product-card my-2 p-2 shadow-sm">
                                        <img
                                            src={product.image || 'https://via.placeholder.com/150'}
                                            className="card-img-top mx-auto"
                                            alt={product.title}
                                            style={{ height: '200px', objectFit: 'contain' }}
                                        />
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between ">
                                                <h5 className="card-title tag">{product.title}</h5>
                                                {product.isNew && <div className="badge">New</div>}
                                            </div>
                                            <p className="card-text m-2" id='description'>{product.description || product.title}</p>
                                            <hr />
                                            <div className="d-flex justify-content-between align-items-center">
                                                <p className="m-0"><b className='tag'>Price: </b><b> ${product.price}</b></p>
                                                <Link to="/cart">
                                                    <button className="btn">
                                                        <i className="fa-solid fa-cart-shopping d-xl-none"></i>
                                                        <span className='d-none d-xl-inline'>Add to Cart</span>
                                                    </button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                  </div>
                  <button className="carousel-control-prev" type="button" data-bs-target="#featuredProductsCarousel" data-bs-slide="prev">
                      <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                      <span className="visually-hidden">Previous</span>
                  </button>
                  <button className="carousel-control-next" type="button" data-bs-target="#featuredProductsCarousel" data-bs-slide="next">
                      <span className="carousel-control-next-icon" aria-hidden="true"></span>
                      <span className="visually-hidden">Next</span>
                  </button>
              </div>
          </div>
      </section>
  );
}

export default RecommendedProducts;