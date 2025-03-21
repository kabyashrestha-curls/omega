import React, { useState, useEffect } from 'react';
import DatePickerComponent from './DatePickerComponent';
import GroupSizeComponent from './GroupSizeComponent';
import PorterSelectionComponent from './PorterSelectionComponent';
import PriceDisplayComponent from './PriceDisplayComponent';
import { useRouter } from 'next/navigation';

interface BookingComponentProps {
  price?: string;
  duration: number;
  title: string;
  isLoggedIn: boolean;
  slug: string;
}

const BookingComponent: React.FC<BookingComponentProps> = ({ price, duration, title, isLoggedIn, slug }) => {
  const [groupSize, setGroupSize] = useState<number>(1);
  const [includePorters, setIncludePorters] = useState<boolean>(false);
  const [numberOfPorters, setNumberOfPorters] = useState<number>(1);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();
  const guideFeePerDay = 2500;
  const guideAllowance = 2500;

  const calculateTotalTourPrice = () => (price ? parseFloat(price) * groupSize : 0);
  const calculateTotalDiscount = () => (groupSize > 1 ? (guideAllowance + guideFeePerDay) * duration * (groupSize - 1) : 0);
  const calculatePorterCost = () => (includePorters ? guideFeePerDay * numberOfPorters * duration : 0);
  const calculateTotalGroupCost = () => calculateTotalTourPrice() - calculateTotalDiscount() + calculatePorterCost();

  useEffect(() => {
    if (startDate) {
      const calculatedEndDate = new Date(startDate);
      calculatedEndDate.setDate(calculatedEndDate.getDate() + duration);
      setEndDate(calculatedEndDate);
    } else {
      setEndDate(null);
    }
  }, [startDate, duration]);

  const handleBookingClick = async () => {
    if (!startDate) {
      setErrorMessage('Please select a start date for your booking.');
      return;
    }

    // Adjust start date to UTC format
    const utcStartDate = new Date(startDate.getTime() - startDate.getTimezoneOffset() * 60000);
    const utcEndDate = endDate ? new Date(endDate.getTime() - endDate.getTimezoneOffset() * 60000) : null;

    if (isLoggedIn) {
      const bookingDetails = {
        tour_title: title,
        group_size: groupSize,
        porters_count: includePorters ? numberOfPorters : 0,
        start_date: utcStartDate.toISOString(),
        end_date: utcEndDate ? utcEndDate.toISOString() : null,
        total_price: calculateTotalGroupCost(),
        listing_slug: slug,
      };
  
      try {
        const token = localStorage.getItem('token'); 
        const response = await fetch('/api/bookings', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify(bookingDetails),
        });
  
        if (response.ok) {
          router.push('/dashboard/bookings');
        } else {
          console.error('Failed to create booking');
        }
      } catch (error) {
        console.error('Error submitting booking', error);
      }
    } else {
      router.push('/login');
    }
  };
  
  return (
    <div className="bg-stone-200 p-4 shadow-lg rounded-lg">
      <h3 className="text-xl font-semibold mb-4">Book {title}</h3>
      
      <DatePickerComponent
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        duration={duration}
      />
      <GroupSizeComponent groupSize={groupSize} setGroupSize={setGroupSize} maxGroupSize={7} />
      <PorterSelectionComponent
        includePorters={includePorters}
        setIncludePorters={setIncludePorters}
        numberOfPorters={numberOfPorters}
        setNumberOfPorters={setNumberOfPorters}
      />
      <PriceDisplayComponent totalCost={calculateTotalGroupCost()} discount={calculateTotalDiscount()} />

      {errorMessage && <p className="text-red-500 mt-2">{errorMessage}</p>}
      
      <button
        onClick={handleBookingClick}
        className="w-full bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded mt-4"
      >
        Proceed to Book
      </button>
    </div>
  );
};

export default BookingComponent;
