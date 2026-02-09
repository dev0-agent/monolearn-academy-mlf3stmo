# MonoLearn Academy

> Mastering Project Management, Simplified.

MonoLearn Academy is a minimalist, client-side education portal designed for SaaS documentation and courseware. It features a stark monochromatic design to focus users entirely on the content.

## Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS (Monochrome configuration)
- **Components:** shadcn/ui
- **Routing:** React Router DOM
- **Persistence:** LocalStorage (Client-side only)
- **Icons:** Lucide React

## Features

- **Zero-Config Routing:** Dynamic routing based on static content definitions.
- **Progress Tracking:** Automatically saves your reading progress locally.
- **Instant Search:** Cmd+K command palette to navigate lessons.
- **Responsive Design:** Optimized for reading on all devices.
- **Dark/Light Mode:** High contrast monochrome themes.

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd monolearn-academy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the app.

## Project Structure

- `/src/data`: Contains the static course content and schema.
- `/src/components`: Reusable UI components.
- `/src/pages`: Top-level route views.
- `/src/hooks`: Custom hooks for progress tracking and theme.

## Documentation

For a detailed breakdown of the implementation plan, see [TASKLIST.md](./TASKLIST.md).
For development rules and guidelines, see [.dev0/RULES.md](./.dev0/RULES.md).