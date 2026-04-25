import { useState } from 'react';
import "./ContactForm.css"

function ContactForm() {
    const [isSent, setIsSent] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();
        setTimeout(() => {
            setIsSent(true);
        }, 1000);
    };

    return (
        <section id="contact" className="contact">
            <div className="container" data-aos="fade-up">
                <div className="section-header">
                    <h2>Contact</h2>
                    <p>Nulla dolorum nulla nesciunt rerum facere sed ut inventore quam porro nihil id ratione ea sunt quis dolorem dolore earum</p>
                </div>
                <div className="row gx-lg-0 gy-4">
                    <div className="col-lg-4">
                        <div className="info-container d-flex flex-column align-items-left justify-content-center">
                            <div className="info-item">
                                <i className="fa-solid fa-location-crosshairs"></i>
                                <div className="my-2">
                                    <h4>Location:</h4>
                                    <p>A108 Adam Street, New York, NY 535022</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <i className="fa-solid fa-envelope"></i>
                                <div className="my-2">
                                    <h4>Email:</h4>
                                    <p>info@example.com</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <i className="fa-solid fa-phone"></i>
                                <div className="my-2">
                                    <h4>Call:</h4>
                                    <p>+1 5589 55488 55</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <i className="fa-solid fa-clock"></i>
                                <div className="my-2">
                                    <h4>Open Hours:</h4>
                                    <p>Mon-Sat: 11AM - 23PM</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-8">
                        <form onSubmit={handleSubmit} role="form" className="php-email-form">
                            <div className="row">
                                <div className="col-md-6 form-group">
                                    <input type="text" name="name" className="form-control" id="name" placeholder="Your Name" required />
                                </div>
                                <div className="col-md-6 form-group mt-3 mt-md-0">
                                    <input type="email" className="form-control" name="email" id="email" placeholder="Your Email" required />
                                </div>
                            </div>
                            <div className="form-group mt-3">
                                <input type="text" className="form-control" name="subject" id="subject" placeholder="Subject" required />
                            </div>
                            <div className="form-group mt-3">
                                <textarea className="form-control" name="message" rows="7" placeholder="Message" required></textarea>
                            </div>
                            {isSent && (
                                <div className="my-3">
                                    <div className="sent-message text-center">Your message has been sent. Thank you for contact us!</div>
                                </div>
                            )}{!isSent && (
                                <div className="text-center"><button type="submit" className="btn send-btn m-3">Send Message</button></div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ContactForm;
