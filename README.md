# Better Auth Next.js Integration

A modern, full-stack authentication solution built with Next.js 15, Better Auth, and MongoDB. This project demonstrates how to implement secure authentication with a clean, type-safe architecture.

## 🚀 Features

- **🔐 Secure Authentication** - Powered by Better Auth with multiple providers
- **⚡ Next.js 15** - Latest App Router with Turbopack for blazing fast development
- **🗄️ MongoDB Integration** - Prisma ORM with MongoDB for data persistence
- **🎨 Modern UI** - Beautiful components built with shadcn/ui and Tailwind CSS
- **📝 Form Validation** - React Hook Form with Zod schema validation
- **🔒 Type Safety** - Full TypeScript support throughout the application
- **♿ Accessibility** - WCAG compliant with proper ARIA attributes
- **📱 Responsive Design** - Mobile-first approach with modern UX patterns

## 🛠️ Tech Stack

### Core Framework

- **[Next.js 15](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - Latest React with concurrent features
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe development

### Authentication & Database

- **[Better Auth](https://auth.better-auth.com/)** - Modern authentication library
- **[MongoDB](https://www.mongodb.com/)** - NoSQL database
- **[Prisma](https://www.prisma.io/)** - Type-safe database ORM

### UI & Styling

- **[Tailwind CSS 4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[shadcn/ui](https://ui.shadcn.com/)** - Re-usable component library
- **[Lucide React](https://lucide.dev/)** - Beautiful icon library
- **[Class Variance Authority](https://cva.style/)** - Component variant management

### Form Handling & Validation

- **[React Hook Form](https://react-hook-form.com/)** - Performant form library
- **[Zod](https://zod.dev/)** - TypeScript-first schema validation
- **[@hookform/resolvers](https://github.com/react-hook-form/resolvers)** - Form validation resolvers

### Development Tools

- **[ESLint](https://eslint.org/)** - Code linting and formatting
- **[Prettier](https://prettier.io/)** - Code formatting
- **[Turbopack](https://turbo.build/pack)** - Fast bundler for development

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd better-auth-nextjs
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Configure your environment variables:

   ```env
   # Database
   DATABASE_URL="mongodb://localhost:27017/better-auth-demo"

   # Better Auth
   AUTH_SECRET="your-secret-key-here"
   AUTH_URL="http://localhost:1992"

   # OAuth Providers (optional)
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   ```

4. **Set up the database**

   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

Open [http://localhost:1992](http://localhost:1992) to view the application.

## 🏗️ Project Structure

```
better-auth-nextjs/
├── src/
│   ├── api/auth/[...all]/     # Better Auth API routes
│   ├── app/                   # Next.js App Router pages
│   ├── components/            # Reusable UI components
│   │   ├── ui/               # shadcn/ui components
│   │   └── login-form.tsx    # Authentication form
│   └── lib/                  # Utility functions
│       ├── auth.ts           # Better Auth configuration
│       ├── client.ts         # Prisma client
│       └── utils.ts          # Helper functions
├── prisma/
│   └── schema.prisma         # Database schema
└── public/                   # Static assets
```

## 🔧 Configuration

### Better Auth Setup

The authentication is configured in `src/lib/auth.ts` with support for:

- Email/password authentication
- OAuth providers (Google, GitHub, etc.)
- Session management
- User profile handling

### Database Schema

The Prisma schema (`prisma/schema.prisma`) includes:

- User model with authentication fields
- Session management
- Account linking for OAuth providers

## 🎯 Key Features Explained

### Form Validation

The login form uses React Hook Form with Zod validation for:

- Real-time validation feedback
- Type-safe form handling
- Accessible error messages
- Loading states and user feedback

### Component Architecture

Built with shadcn/ui components providing:

- Consistent design system
- Accessibility out of the box
- Customizable theming
- Responsive layouts

### Authentication Flow

1. User submits credentials via the login form
2. Better Auth validates and authenticates
3. Session is created and stored securely
4. User is redirected to protected routes

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy automatically

### Other Platforms

The application can be deployed to any platform that supports Next.js:

- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Better Auth](https://auth.better-auth.com/) for the excellent authentication library
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Vercel](https://vercel.com/) for the amazing Next.js framework
- [Prisma](https://www.prisma.io/) for the type-safe database toolkit

## 📞 Support

If you have any questions or need help:

- Open an issue on GitHub
- Check the [Better Auth documentation](https://auth.better-auth.com/)
- Review the [Next.js documentation](https://nextjs.org/docs)

---

Built with ❤️ using Next.js, Better Auth, and MongoDB
