import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface DatePickerComponentProps {
  startDate: Date | null;
  setStartDate: (date: Date | null) => void;
  endDate: Date | null;
  duration: number;
}

const DatePickerComponent: React.FC<DatePickerComponentProps> = ({ startDate, setStartDate, endDate }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-bold mb-2" htmlFor="startDate">
        Start Date
      </label>
      <DatePicker
        selected={startDate}
        onChange={(date) => setStartDate(date)}
        className="w-full px-3 py-2 border rounded"
        dateFormat="yyyy-MM-dd"
        minDate={new Date()}
      />
      {endDate && (
        <p className="text-sm text-gray-500 mt-1">End Date: {endDate.toLocaleDateString()}</p>
      )}
    </div>
  );
};

export default DatePickerComponent;
