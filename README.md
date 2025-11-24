# Timesheet Frontend App

A web application for managing timesheets, built with Next.js. This app allows users to create timesheets, add time entries, and track total costs and hours worked.
NOTE: Full CRUD was not implemented. This project is an example only.

## Features

- **Create Timesheets**: Enter a description and hourly rate to create a new timesheet
- **Add Time Entries**: Log time worked by selecting a date and entering minutes
- **View Totals**: Automatically calculate total cost (rate × hours) and total time for each timesheet
- **Timesheet Management**: View, edit, and delete timesheets from a central index
- **Authentication**: Secure login and logout functionality

## Tech Stack

- **Framework**: Next.js with TypeScript
- **UI**: Bootstrap for styling
- **API**: Custom API for backend communication
- **State Management**: React hooks
- **Date Handling**: React DatePicker for time entry dates

## Getting Started

First, rename the `.env.example` file to `.env.local` and update the API URL, then run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
