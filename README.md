# Tessera - Form Builder Application

A modern, drag-and-drop form builder built with Next.js, React, and Prisma.

## Features

- 🎨 Drag-and-drop form builder interface
- 📝 Multiple field types (Text, Number, Select, Date, Checkbox, Paragraph)
- 🔒 Authentication with Clerk
- 💾 PostgreSQL database with Prisma ORM
- 📊 Form submissions tracking
- 🎯 Form validation with Zod
- 🌙 Modern UI with Radix UI and Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Authentication**: Clerk
- **Database**: PostgreSQL (Neon/Vercel Postgres)
- **ORM**: Prisma
- **UI Components**: Radix UI
- **Styling**: Tailwind CSS
- **Form Handling**: React Hook Form
- **Validation**: Zod
- **Drag & Drop**: @dnd-kit

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database (or use Neon/Vercel Postgres)
- Clerk account for authentication

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Tessera
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Set up environment variables:
   - Copy `.env.example` to `.env`
   - Fill in your Clerk credentials from [Clerk Dashboard](https://dashboard.clerk.com)
   - Add your PostgreSQL database connection strings

4. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

5. Run the development server:
```bash
npm run dev
# or
pnpm dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Environment Variables

See `.env.example` for all required environment variables:

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` - Your Clerk publishable key
- `CLERK_SECRET_KEY` - Your Clerk secret key
- `POSTGRES_PRISMA_URL` - PostgreSQL connection string (with pooling)
- `POSTGRES_URL_NON_POOLING` - PostgreSQL direct connection string

## Project Structure

```
Tessera/
├── app/                    # Next.js app directory
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Dashboard pages
│   └── submit/            # Form submission pages
├── components/            # React components
│   ├── fields/           # Form field components
│   ├── ui/               # UI components (Radix UI)
│   └── hooks/            # Custom hooks
├── lib/                  # Utility functions
├── prisma/              # Prisma schema and migrations
└── public/              # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npx prisma studio` - Open Prisma Studio (database GUI)
- `npx prisma generate` - Generate Prisma Client
- `npx prisma db push` - Push schema changes to database

## Database Schema

The application uses two main models:

- **Form**: Stores form metadata, configuration, and statistics
- **FormSubmissions**: Stores form submission data

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.
