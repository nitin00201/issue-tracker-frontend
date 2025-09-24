# Issue Tracker Frontend

This is the frontend application for the Issue Tracker built with Next.js 15 and TypeScript.

## Features

- View, search, filter, and sort issues
- Create new issues
- Edit existing issues
- View issue details
- Responsive design

## Requirements

- Node.js 18+
- npm or yarn
- Tailwind CSS v4

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `app/` - Next.js 15 App Router pages and layouts
- `app/components/` - Reusable React components
- `app/services/` - API service functions
- `app/globals.css` - Global styles with Tailwind CSS v4
- `tailwind.config.ts` - Tailwind CSS v4 configuration

## Components

- `IssueTable` - Displays issues in a table with filtering and sorting
- `IssueDetail` - Shows detailed view of a single issue
- `IssueForm` - Form for creating and editing issues

## API Integration

The frontend connects to the FastAPI backend at `http://localhost:8000`. Make sure the backend is running for full functionality.

## Styling

This project uses Tailwind CSS v4 for styling. The configuration can be found in `tailwind.config.ts` and custom styles are defined in `app/globals.css`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.