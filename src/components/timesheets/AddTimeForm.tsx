import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface AddTimeFormProps {
  onSubmit: (date: string, minutes: number) => Promise<void>;
}

const AddTimeForm: React.FC<AddTimeFormProps> = ({ onSubmit }) => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [minutes, setMinutes] = useState<string>('0');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDate) {
      const dateString = selectedDate.toISOString().split('T')[0];
      await onSubmit(dateString, Number(minutes));
      // Clear form after submission attempt
      setSelectedDate(null);
      setMinutes('0');
    }
  };

  return (
    <div className='col'>
      <h2>Add Time</h2>
      <form onSubmit={handleSubmit}>
        <div className='mb-3'>
          <label className='form-label'>Date</label><br />
          <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            dateFormat="yyyy-MM-dd"
            className="form-control"
            placeholderText="Select a date"
            required
          />
        </div>
        <div className='mb-3'>
          <label className='form-label'>Minutes</label>
          <input
            type='number'
            className='form-control'
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            onFocus={() => setMinutes(minutes === '0' ? '' : minutes)}
            onBlur={() => setMinutes(minutes === '' ? '0' : minutes)}
            min="1"
            required
          />
        </div>
        <button
          type='submit'
          className='btn btn-primary'
          disabled={!selectedDate || minutes === '0' || minutes === ''}
        >
          Add Time Entry
        </button>
      </form>
    </div>
  );
};

export default AddTimeForm;
