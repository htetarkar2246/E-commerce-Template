import './FAQsection.css';

function FAQsection() {
    const faqData = [
        {
            question: "What payment methods do you accept?",
            answer: "We accept various payment methods including credit/debit cards, PayPal, and bank transfers. You can choose the most convenient option for you during checkout."
        },
        {
            question: "How long does shipping take?",
            answer: "Shipping times vary depending on your location and the shipping method chosen. Generally, orders are processed within 1-3 business days and shipping can take between 3-10 business days, although expedited shipping options are available for faster delivery."
        },
        {
            question: "Can I return or exchange an item?",
            answer: "Yes, we have a hassle-free return and exchange policy. If you're not satisfied with your purchase, you can return it within 30 days for a full refund or exchange. Please refer to our Returns & Exchanges page for more information."
        },
        {
            question: "Are your products authentic?",
            answer: "Absolutely! We source our products directly from authorized distributors and manufacturers to ensure authenticity. Each product undergoes rigorous quality checks to meet our standards before being shipped to you."
        },
        {
            question: "How can I track my order?",
            answer: "Once your order has been shipped, you will receive a tracking number via email. You can use this tracking number to monitor the status of your delivery through our website or the courier's tracking portal."
        },
    ];

    return (
        <section id="faq" className="faq">
            <div className="container">
                <div className="row gy-4">
                    <div className="col-lg-4">
                        <div className="content px-xl-5">
                            <h3>Frequently Asked <strong className="tag">Questions</strong></h3>
                            <p>
                                If you have any questions, please check below to see if we have answered them already. If not, feel free to contact us for assistance.
                            </p>
                        </div>
                    </div>
                    <div className="col-lg-8">
                        <div className="accordion accordion-flush" id="faqlist">
                            {faqData.map((item, index) => (
                                <div className="accordion-item" key={index}>
                                    <h2 className="accordion-header" id={`faq-heading-${index}`}>
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#faq-content-${index}`} aria-expanded="false" aria-controls={`faq-content-${index}`}>
                                            {item.question}
                                        </button>
                                    </h2>
                                    <div id={`faq-content-${index}`} className="accordion-collapse collapse" aria-labelledby={`faq-heading-${index}`} data-bs-parent="#faqlist">
                                        <div className="accordion-body">
                                            {item.answer}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default FAQsection;
