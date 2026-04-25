// import { useState, useEffect } from 'react';
// import axios from 'axios';
// import "./Products.css"
// import { Link } from 'react-router-dom';


// function Products() {
//     const [products, setProducts] = useState([]);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         axios.get('http://127.0.0.1:8000/api/products/')
//         .then(response => {
//             setProducts(response.data);
//             setLoading(false);
//         })
//         .catch(error => {
//             console.error('Error fetching products:', error);
//             setLoading(false);
//         });
//     }, []);

//     return (
//         <div className="container my-5"> 
//             <h2 className="text-center mb-4">Products</h2>
//             <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-2">
//                 {loading ? (
//                     <div className="col">
//                         <div className="card h-100 shadow">
//                             <p className="text-center">Loading...</p>
//                         </div>
//                     </div>
//                 ) : products.length === 0 ? (
//                     <div className="col">
//                         <div className="card h-100 shadow">
//                             <p className="text-center">No products available.</p>
//                         </div>
//                     </div>
//                 ) : (
//                     products.map(product => (
//                         <div key={product.id} className="col">
//                             <div id='product-card' className="card shadow product-card my-2 p-2">
//                                 <img
//                                     src={product.image || 'https://via.placeholder.com/150'}
//                                     className="card-img-top mx-auto "
//                                     alt={product.title}
//                                     style={{ height: '200px', objectFit: 'contain' }}
//                                 />
//                                 <div className="card-body">
//                                     <h5 className="card-title tag">{product.title}</h5>
//                                     <p className="card-text m-2" id='description'>{product.description || product.title}</p>
//                                     <hr />
//                                     <div className="d-flex justify-content-between align-items-center"> 
//                                         <p className="m-0"><b className='tag'>Price: </b><b> ${product.price}</b></p>
//                                         <Link to="/cart">
//                                             <button className="btn">
//                                                 <i className="fa-solid fa-cart-shopping d-xl-none "></i>
//                                                 <span className='d-none d-xl-inline'>Add to Cart</span>
//                                             </button>
//                                         </Link>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     ))
//                 )}
//             </div>
//         </div>
//     )
// }

// export default Products;
    
// Example products
import { useState } from "react";
import "./Products.css"
import { Link } from 'react-router-dom';
import ScrollToTop from "../ScrollToTop/ScrollToTop";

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
    {
        id: 6,
        title: "Product 6",
        description: "Description for Product 2",
        price: 19.99,
        image: "https://via.placeholder.com/150",
        isNew: true
    },
    {
        id: 7,
        title: "Product 7",
        description: "Description for Product 3",
        price: 29.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 8,
        title: "Product 8",
        description: "Description for Product 4",
        price: 15.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 9,
        title: "Product 9",
        description: "Description for Product 1",
        price: 10.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 10,
        title: "Product 10",
        description: "Description for Product 2",
        price: 19.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 11,
        title: "Product 11",
        description: "Description for Product 3",
        price: 29.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 12,
        title: "Product 12",
        description: "Description for Product 4",
        price: 15.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 13,
        title: "Product 13",
        description: "Description for Product 1",
        price: 10.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 14,
        title: "Product 14",
        description: "Description for Product 2",
        price: 19.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 15,
        title: "Product 15",
        description: "Description for Product 3",
        price: 29.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 16,
        title: "Product 16",
        description: "Description for Product 4",
        price: 15.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 17,
        title: "Product 17",
        description: "Description for Product 1",
        price: 10.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 18,
        title: "Product 18",
        description: "Description for Product 2",
        price: 19.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },  
    {
        id: 19,
        title: "Product 19",
        description: "Description for Product 3",
        price: 29.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 20,
        title: "Product 20",
        description: "Description for Product 4",
        price: 15.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 21,
        title: "Product 21",
        description: "Description for Product 1",
        price: 10.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 22,
        title: "Product 22",
        description: "Description for Product 2",
        price: 19.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 23,
        title: "Product 23",
        description: "Description for Product 3",
        price: 29.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 24,
        title: "Product 24",
        description: "Description for Product 4",
        price: 15.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 25,
        title: "Product 25",
        description: "Description for Product 1",
        price: 10.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 26,
        title: "Product 26",
        description: "Description for Product 2",
        price: 19.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 27,
        title: "Product 27",
        description: "Description for Product 3",
        price: 29.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 28,
        title: "Product 28",
        description: "Description for Product 4",
        price: 15.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 29,
        title: "Product 29",
        description: "Description for Product 1",
        price: 10.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 30,
        title: "Product 30",
        description: "Description for Product 2",
        price: 19.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 31,
        title: "Product 31",
        description: "Description for Product 3",
        price: 29.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 32,
        title: "Product 32",
        description: "Description for Product 4",
        price: 15.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 33,
        title: "Product 33",
        description: "Description for Product 33",
        price: 10.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 34,
        title: "Product 34",
        description: "Description for Product 34",
        price: 19.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 35,
        title: "Product 35",
        description: "Description for Product 35",
        price: 29.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 36,
        title: "Product 36",
        description: "Description for Product 36",
        price: 15.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 37,
        title: "Product 37",
        description: "Description for Product 37",
        price: 10.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 38,
        title: "Product 38",
        description: "Description for Product 38",
        price: 19.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 39,
        title: "Product 39",
        description: "Description for Product 39",
        price: 29.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 40,
        title: "Product 40",
        description: "Description for Product 40",
        price: 15.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 41,
        title: "Product 41",
        description: "Description for Product 41",
        price: 10.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 42,
        title: "Product 42",
        description: "Description for Product 42",
        price: 19.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 43,
        title: "Product 43",
        description: "Description for Product 43",
        price: 29.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    },
    {
        id: 44,
        title: "Product 44",
        description: "Description for Product 44",
        price: 15.99,
        image: "https://via.placeholder.com/150",
        isNew: false
    }
    
];
    
function Products() {
    const [products] = useState(exampleProducts);
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 8;

    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = products.slice(indexOfFirstProduct, indexOfLastProduct);

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'auto' }); 
    };

    const totalPages = Math.ceil(products.length / productsPerPage);
    const pagesPerBlock = 4;
    const totalBlocks = Math.ceil(totalPages / pagesPerBlock);
    const currentBlock = Math.ceil(currentPage / pagesPerBlock);

    const startPage = (currentBlock - 1) * pagesPerBlock + 1;
    const endPage = Math.min(startPage + pagesPerBlock - 1, totalPages);

    return (
        <div className="container my-5">
            <h2 id="heading-product" className="text-center mb-4">Products</h2>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-2">
                {currentProducts.map(product => (
                    <div key={product.id} className="col">
                        <div id='product-card' className="card shadow product-card my-2 p-2">
                            <img
                                src={product.image || 'https://via.placeholder.com/150'}
                                className="card-img-top mx-auto "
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
                                            <i className="fa-solid fa-cart-shopping d-xl-none "></i>
                                            <span className='d-none d-xl-inline'>Add to Cart</span>
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {/* Pagination */}
            <div className="d-flex justify-content-center mt-4">
                <ul className="pagination">
                    <li className={`page-item ${currentBlock === 1 ? 'disabled' : ''}`}>
                        <button className="page-link" onClick={() => paginate((currentBlock - 1) * pagesPerBlock)}>&laquo;</button>
                    </li>
                    {Array.from({ length: endPage - startPage + 1 }).map((_, index) => (
                        <li key={startPage + index} className={`page-item ${currentPage === startPage + index ? 'active' : ''}`}>
                            <button className="page-link" onClick={() => paginate(startPage + index)}>{startPage + index}</button>
                        </li>
                    ))}
                    <li className={`page-item ${currentBlock === totalBlocks ? 'disabled' : ''}`}>
                        <button className="page-link" onClick={() => paginate((currentBlock * pagesPerBlock) + 1)}>&raquo;</button>
                    </li>
                </ul>
            </div>
            <ScrollToTop/>
        </div>
    );
}

export default Products;