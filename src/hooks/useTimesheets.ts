import { useCallback, useState } from 'react';
import { timesheetsAPI } from '@/lib/api';
import { TimesheetType } from '@/types/timesheet';

export function useTimesheets() {
  const [timesheets, setTimesheets] = useState<TimesheetType[]>([]);

  const getTimeSheets = useCallback(async () => {
    const res = await timesheetsAPI.getAll();
    setTimesheets(res.data);
  }, []);

  const createTimesheet = async (description: string, rate: number) => {
    await timesheetsAPI.create(description, rate);
    await getTimeSheets();
  };

  const deleteTimesheet = async (id: string) => {
    await timesheetsAPI.delete(id);
    await getTimeSheets();
  };

  return { timesheets, getTimeSheets, createTimesheet, deleteTimesheet };
}
