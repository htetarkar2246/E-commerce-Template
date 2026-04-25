import "./Footer.css";

function Footer() {
  return (
    <footer className="text-center text-white" style={{ backgroundColor: '#45526e' }}>
      <div className="container p-4">
        <div className="row">
          <div className="col-lg-6">
            <section className="mb-4">
              <h6 className="text-uppercase font-weight-bold">Company</h6>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid,
                magnam, sequi corporis sunt impedit asperiores veniam ea consequatur
                neque.
              </p>
            </section>
          </div>
          <div className="col-lg-3">
            <section className="mb-4">
              <h6 className="text-uppercase font-weight-bold">Contact</h6>
              <p><i className="fas fa-envelope me-3"></i> info@example.com</p>
              <p><i className="fas fa-phone me-3"></i> +959 34567890</p>
            </section>
          </div>
          <div className="col-lg-3">
            <section>
              <h6 className="text-uppercase font-weight-bold">Find Us On</h6>
              <a href="/" className="btn btn-outline-light btn-floating m-1"><i className="fa-brands fa-facebook"></i></a>
              <a href="/" className="btn btn-outline-light btn-floating m-1"><i className="fa-brands fa-instagram"></i></a>
              <a href="/" className="btn btn-outline-light btn-floating m-1"><i className="fa-brands fa-twitter"></i></a>
              <a href="/" className="btn btn-outline-light btn-floating m-1"><i className="fa-brands fa-linkedin"></i></a>
            </section>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
