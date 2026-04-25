import { useState, useEffect } from 'react';
import "./SpecialOffers.css" ;

function SpecialOffers() {
  // Sample promotion data
  const promotion = {
    title: 'Limited Time Offer!',
    discount: 20,
    endDate: '2024-03-19T23:59:59', // Example end date (YYYY-MM-DDTHH:MM:SS)
  };

  // State to store remaining time
  const [timeRemaining, setTimeRemaining] = useState(calculateTimeRemaining());

  // Calculate time remaining until the end date of the promotion
  function calculateTimeRemaining() {
    const now = new Date().getTime();
    const end = new Date(promotion.endDate).getTime();
    const timeRemaining = end - now;
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
    return { days, hours, minutes, seconds };
  }

  // Update remaining time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(calculateTimeRemaining());
    }, 1000);

    // Clear the interval when the component unmounts
    return () => clearInterval(timer);
  });

  // Render countdown time or discount is finish
  const renderCountdown = () => {
    if (timeRemaining.days >= 0) {
      return (
        <div className="countdown">
          <p>Offer ends in:</p>
          <div>{timeRemaining.days}d {timeRemaining.hours}h {timeRemaining.minutes}m {timeRemaining.seconds}s</div>
        </div>
      );
    } else {
      return (
        <div className="countdown">
          <div>Discount is finished.</div>
        </div>
      );
    }
  };

  return (
    <div className="special-offers">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <h2 className="offer-title">{promotion.title}</h2>
            <p className="offer-discount text-danger">{promotion.discount}% OFF!</p>
            {renderCountdown()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SpecialOffers;
