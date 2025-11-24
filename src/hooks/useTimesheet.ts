import { useState, useEffect, useCallback } from 'react';
import { timesheetsAPI } from '@/lib/api';
import { TimesheetType } from '@/types/timesheet';

export const useTimesheet = (timesheetId: string) => {
  const [timesheet, setTimesheet] = useState<TimesheetType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTimesheet = useCallback(async () => {
    try {
      const res = await timesheetsAPI.getOne(timesheetId);
      setTimesheet(res.data);
      setError('');
    } catch (err) {
      setError(`An unexpected error occurred: ${err instanceof Error ? err.message : JSON.stringify(err)}`);
    } finally {
      setLoading(false);
    }
  }, [timesheetId]);

  const createLineItem = async (date: string, minutes: number) => {
    if (!date || minutes <= 0) {
      setError('Please provide a valid date and positive minutes.');
      return;
    }
    try {
      await timesheetsAPI.createLineItem(timesheetId, date, minutes);
      // Refresh data
      await fetchTimesheet();
      setError('');
    } catch (err) {
      setError(`Failed to add line item: ${err instanceof Error ? err.message : JSON.stringify(err)}`);
    }
  };

  useEffect(() => {
    fetchTimesheet();
  }, [fetchTimesheet]);

  return { timesheet, loading, error, createLineItem };
};
