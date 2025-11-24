'use client';
import { useState, useEffect } from 'react';
import Modal from '@/components/modal';
import TimeSheetForm from '@/components/timesheets/TimesheetForm';
import timeFunctions from '@/utils/timeFunctions';
import { useTimesheets } from '@/hooks/useTimesheets';
import { useRouter } from 'next/navigation';

export default function TimesheetsPage() {
  const [showModal, setShowModal] = useState(false);
  const [description, setDescription] = useState('');
  const [rate, setRate] = useState(0);
  const { timesheets, getTimeSheets, createTimesheet, deleteTimesheet } =
    useTimesheets();
  const router = useRouter();

  const createNewTimeSheet = async () => {

    try{
        await createTimesheet(description, rate);
        setShowModal(false);
        setDescription('');
        setRate(0);
        await getTimeSheets();
    } catch (error) {
        console.error('Failed to create new time sheet:', error);
    }
  };

  const shouldSubmit = description.trim() !== '' && rate > 0;

  useEffect(() => {
    getTimeSheets();
  }, [getTimeSheets]);

  return (
    <div className='container mt-5'>
      <div className='row mb-3'>
        <div className='col'>
          <h2>Time Sheets Index</h2>
        </div>
        <div className='col text-end'>
          <button
            className='btn btn-secondary'
            onClick={() => setShowModal(true)}
          >
            Create New Time Sheet
          </button>
          {/* logout */}
          <button
            className='btn btn-danger ms-2'
            onClick={() => {
              localStorage.removeItem('token');
              router.push('/login');
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <hr />
      <div className='row'>
        <table className='table table-bordered border-primary'>
          <thead>
            <tr>
              <th>ID</th>
              <th>Description</th>
              <th>Rate</th>
              <th>Total Cost</th>
              <th>Total Time</th>
              <th>Created At</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {timesheets && timesheets.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center">
                  No time sheets found.
                </td>
              </tr>
            )}
            {timesheets.map((timesheet) => (
              <tr
                key={timesheet.id}
                style={{ cursor: 'pointer' }}
                className='link-opacity-10'
              >
                <td onClick={() => router.push(`/timesheet/${timesheet.id}`)}>
                  {timesheet.id}
                </td>
                <td>{timesheet.description}</td>
                <td>{timesheet.rate}</td>
                <td>{timesheet.total_cost}</td>
                <td>{timesheet.total_time}</td>
                <td>{timeFunctions.formatDate(timesheet.created_at)}</td>
                <td className='text-center'>
                  <button
                    className='btn btn-primary btn-sm'
                    onClick={() => router.push(`/timesheet/${timesheet.id}`)}
                  >
                    View
                  </button>
                  <button
                    className='btn btn-danger btn-sm ms-2'
                    onClick={async () => deleteTimesheet(timesheet.id.toString())}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        title='New Time Sheet'
        action={() => createNewTimeSheet()}
        showModal={showModal}
        shouldSubmit={shouldSubmit}
      >
        <TimeSheetForm
          description={description}
          setDescription={setDescription}
          rate={rate}
          setRate={setRate}
        />
      </Modal>
    </div>
  );
}
