import React from 'react';
import { TimesheetLineItemType } from '@/types/timesheet';

interface TimeEntriesTableProps {
  lineItems: TimesheetLineItemType[];
}

const TimeEntriesTable: React.FC<TimeEntriesTableProps> = ({ lineItems }) => {
  return (
    <div className='mt-4'>
      <h3>Time Entries</h3>
      <table className='table table-bordered border-primary'>
        <thead>
          <tr>
            <th>ID</th>
            <th>Date</th>
            <th>Minutes</th>
          </tr>
        </thead>
        <tbody>
          {lineItems.length === 0 ? (
            <tr>
              <td colSpan={3} className='text-center'>
                No time entries found.
              </td>
            </tr>
          ) : (
            lineItems.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.date}</td>
                <td>{item.minutes}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TimeEntriesTable;
