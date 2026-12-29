# Edwin's Portfolio

Welcome to my personal portfolio! This is a modern, responsive, and interactive web application built to showcase my projects, skills, and experience as a developer.

## 🚀 Technologies Used

This project is built with a modern tech stack focusing on performance, accessibility, and great user experience:

- **Framework:** [Next.js](https://nextjs.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **UI Components:** [Radix UI](https://www.radix-ui.com/)
- **Icons:** [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/)
- **Sliders/Carousels:** [Swiper](https://swiperjs.com/)
- **Emails:** [Resend](https://resend.com/)
- **Chatbot:** [Google Gemini](https://ai.google.dev/)
- **Database:** PostgreSQL with [Prisma](https://www.prisma.io/)

## ✨ Features

- **Portfolio pages:** home, services, resume, work and contact.
- **AI chatbot:** answers visitors' questions using the knowledge base in `lib/knowledge-base.js`. Conversations are logged to PostgreSQL.
- **Contact form:** sends messages by email through Resend.
- **Events & News:** entries are listed in `lib/events.js`.

## 🛠️ Getting Started

You need Node.js 24 or later and a PostgreSQL database.

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in the values:

   | Variable | Used for |
   | --- | --- |
   | `DATABASE_URL` | PostgreSQL connection for the chat logs |
   | `GEMINI_API_KEY` | Chatbot replies |
   | `RESEND_API_KEY` | Contact form emails |

   The contact form's recipient address is set in `app/api/contact/route.js`.

3. Generate the Prisma client and apply the migrations:

   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```

4. Start the development server and open [http://localhost:3000](http://localhost:3000):

   ```bash
   npm run dev
   ```

## 📜 Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Generates the Prisma client and builds for production |
| `npm start` | Serves the production build |
| `npm run lint` | Checks the code with ESLint |

## 📁 Project Structure

- `app/`: Next.js App Router containing pages, layouts, and routing logic.
- `app/api/`: Chatbot and contact form endpoints.
- `components/`: Reusable UI components.
- `lib/`: Chatbot knowledge base, event data and database helpers.
- `prisma/`: Database schema, migrations and seed script.
- `public/`: Static assets like images and fonts.

## 🌐 Deployment

The easiest way to deploy this Next.js app is to use the [Vercel Platform](https://vercel.com/new). Check out the [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

## 📬 Let's Connect

Feel free to reach out if you have any questions or just want to say hi! You can contact me through the contact form on the portfolio or via my linked social profiles.