# PixelMart — Frontend

A modern digital marketplace built with Next.js, TypeScript, and Tailwind CSS. PixelMart provides a seamless shopping experience with secure authentication, product discovery, shopping cart, checkout, and personalized dashboards.

## Overview

PixelMart is a full-stack digital marketplace where buyers can explore and purchase digital products, sellers can manage their products, and administrators can manage marketplace activities.

The frontend focuses on responsive design, user experience, reusable components, and smooth interactions.

## Features

### Authentication
- Email and password authentication
- Google OAuth authentication
- Protected routes
- Role-based dashboard access
- User profile management

### Shopping Experience
- Browse approved digital products
- Product search, filtering, and sorting
- Product details
- Shopping cart management
- Direct product purchase
- Secure checkout
- Order history

### Buyer Dashboard
- Manage profile information
- View purchases and orders
- Manage shopping cart
- Review purchased products

### Seller Dashboard
- Seller profile management
- Product management
- Product submission and approval status
- Order-related information

### Admin Dashboard
- Dashboard overview
- User management
- Category management
- Seller application management
- Product approval and rejection
- Marketplace management

### Additional Features
- AI-powered shopping assistant
- Responsive navigation
- Dark and light theme
- Reusable UI components
- Toast notifications
- Form validation
- Animated and interactive interfaces

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| shadcn/ui | UI components |
| Lucide React | Icons |
| React Hook Form | Form management |
| Zod | Schema validation |
| TanStack Query | Server state management |
| Better Auth | Authentication |
| Sonner | Notifications |
| Stripe | Payment integration |

## Project Structure

```text
pixelmart-client/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   │   ├── layout/
│   │   ├── shared/
│   │   └── ui/
│   ├── features/
│   │   ├── auth/
│   │   └── ...
│   ├── hooks/
│   ├── lib/
│   ├── services/
│   └── types/
├── .env.local
├── next.config.ts
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Amdad09/pixelmart-client.git
cd pixelmart-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

For production, configure the deployed backend URL in your hosting provider's environment variables.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Backend Integration

The frontend communicates with the PixelMart Express API.

Backend repository:

[PixelMart Server](https://github.com/Amdad09/pixelmart-server)

The frontend uses credential-enabled API requests for authenticated operations.

## Deployment

Frontend deployment: Vercel

Configure `NEXT_PUBLIC_API_URL` with your deployed backend URL before building the production application.

## Developer

**Amdad**

- GitHub: [Amdad09](https://github.com/Amdad09)
- LinkedIn: [Connect on LinkedIn](https://www.linkedin.com/me/Amdadul09)

## License

This project is developed for educational and portfolio purposes.