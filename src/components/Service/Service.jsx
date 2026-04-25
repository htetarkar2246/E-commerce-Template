import "./Service.css";

function Service() {
  return (
    <section className="py-5">
      <div className="container">
        <div className="row gx-4 align-items-center justify-content-between">
          <div className="col-md-5 order-2 order-md-1">
            <div className="mt-5 mt-md-0">
              <span className="tag-text">Reliable</span>
              <h2 className="display-7 fw-bold">Delivery</h2>
              <p className="lead paragraph-scroll"> 
                Our delivery service is committed to providing fast, reliable, and convenient delivery options for all our customers. Whether you are ordering groceries, electronics, or any other items, we strive to ensure your packages arrive safely and on time. With our efficient logistics network and dedicated team, we guarantee prompt delivery to your doorstep. Experience the convenience of hassle-free shopping with our reliable delivery service today! Whether you are ordering groceries, electronics, or any other items, we strive to ensure your packages arrive safely and on time. With our efficient logistics network and dedicated team, we guarantee prompt delivery to your doorstep. Experience the convenience of hassle-free shopping with our reliable delivery service today!
              </p>
            </div>
          </div>
          <div className="col-md-6 offset-md-1 order-1 order-md-2">
            <div className="row gx-2 gx-lg-3">
              <div className="col-6">
                <div className="mb-2 image-container">
                  <img className="img-fluid rounded-3" src="/delivery.avif" alt="delivery-img" />
                </div>
              </div>
              <div className="col-6">
                <div className="mb-2 image-container">
                  <img className="img-fluid rounded-3" src="/delivery2.png" alt="delivery2-img" />
                </div>
              </div>
              <div className="col-6">
                <div className="mb-2 image-container">
                  <img className="img-fluid rounded-3" src="/delivery3.webp" alt="delivery3-img" />
                </div>
              </div>
              <div className="col-6">
                <div className="mb-2 image-container">
                  <img className="img-fluid rounded-3" src="/delivery4.jpg" alt="delivery4-img" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Service;
