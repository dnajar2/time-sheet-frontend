export interface TimesheetType {
  id: number;
  description: string;
  rate: number;
  total_cost: string;
  total_time: number;
  created_at: string;
  line_items?: TimesheetLineItemType[];
}

export interface TimesheetLineItemType {
  id: string;
  time_sheet_id: string;
  date: string;
  minutes: number;
  created_at: string;
  updated_at: string;
}