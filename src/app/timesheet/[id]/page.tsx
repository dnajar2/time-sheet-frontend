'use client';

import { useParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import { useTimesheet } from '@/hooks/useTimesheet';
import AddTimeForm from '@/components/timesheets/AddTimeForm';
import TimeEntriesTable from '@/components/timesheets/TimeEntriesTable';

export default function TimesheetPage() {
  const params = useParams();
  const timesheetId = params.id as string;
  const router = useRouter();
  const { timesheet, loading, error, createLineItem } = useTimesheet(timesheetId);

  if (loading) return <div>Loading...</div>;

  return (
    <div className='container mt-3'>
      <div className='d-flex justify-content-between align-items-center mb-3'>
        <h1>Timesheet #{timesheetId}</h1>

        <button
          className='btn btn-primary mb-3'
          onClick={() => router.push('/timesheets')}
        >
          Back to Timesheets
        </button>
      </div>
      <hr />
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <div className='row'>
        <div className='col'>
          <h3>Details: {timesheet?.description}</h3>
          <h4>Rate: {timesheet?.rate}</h4>
          <h4>Total Cost: {timesheet?.total_cost}</h4>
          <h4>Total Time: {timesheet?.total_time}</h4>
        </div>
        <AddTimeForm onSubmit={createLineItem} />
      </div>
      {timesheet?.line_items && <TimeEntriesTable lineItems={timesheet.line_items} />}
    </div>
  );
}
