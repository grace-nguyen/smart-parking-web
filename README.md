# Smart Parking System - Frontend

A modern, high-performance parking management dashboard built with **Next.js 15**, **Redux Toolkit**, and **Tailwind CSS**. This project serves as the interface for the Smart Parking API, enabling seamless vehicle tracking and fee calculation.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **State Management**: Redux Toolkit (RTK)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **API Client**: Axios with Interceptors
- **Form Handling**: React 19 Actions (useActionState)

## ✨ Key Features

- **Modern Authentication**: Secure login flow using JWT stored in local storage, managed via Redux.
- **Dynamic Dashboard**: (In Progress) Real-time overview of parking occupancy.
- **Advanced Fee Logic**: Automated fee calculation based on entry time and vehicle type.
- **Responsive Design**: Fully optimized for Desktop, Tablet, and Mobile devices.
- **Type Safety**: End-to-end type safety with TypeScript to minimize runtime errors.

## 🛠️ Architecture Highlights

- **Client Boundaries**: Strategically placed `'use client'` directives to optimize Server/Client component balance in Next.js 15.
- **Global State**: Centralized store using Redux Provider Pattern for consistent data across the application.
- **API Interceptors**: Global Axios configuration to automatically attach Bearer tokens to outgoing requests.
- **Modern Form Handling**: Utilizing React 19 `useActionState` for cleaner, non-blocking form submissions.

## 🏁 Getting Started

### Prerequisites

- Node.js 18.17 or later
- Smart Parking Backend API (.NET 8) running locally

### Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/grace-nguyen/smart-parking-web.git](https://github.com/grace-nguyen/smart-parking-web.git)

2. Install dependencies:
    ```bash
    npm install

3. Set up environment variables:
    Create a `.env.local` file in the root directory:
    NEXT_PUBLIC_API_URL=http://localhost:5201/api

4. Run the development server:
    ```bash
    npm run dev