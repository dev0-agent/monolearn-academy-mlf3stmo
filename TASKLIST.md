# Task List

This file shows the current progress of all tasks in this project.
It is automatically updated by dev0 as tasks are completed.

---

## Phase 1

- [ ] ⏳ **Configure Monochromatic Theme & Cleanup**
  Clean up the initial template. Configure `tailwind.config.js` to restrict the color palette to strictly grayscale (zinc/slate), black, and white. Remove any default primary colors that are not monochrome. Create a global CSS file that enforces a clean, high-contrast typography scale.

- [ ] ⏳ **Setup React Router & App Shell**
  Install `react-router-dom`. Create a `Layout` component that includes a fixed Sidebar (left) and a scrollable Main Content area (right). Implement the router in `App.tsx` with a catch-all route configuration. Ensure the layout is responsive (sidebar collapses on mobile).

## Phase 2

- [ ] ⏳ **Define Content Schema & Static Data**
  Create a `src/data/content.ts` file. Define TypeScript interfaces for `Module`, `Lesson`, and `Section`. Populate this file with mock content relevant to a Project Management SaaS (e.g., 'Setting up Workspaces', 'Agile Workflows', 'Reporting'). This data will drive the entire app.

- [ ] ⏳ **Implement Sidebar Navigation**
  Create a `Sidebar` component that iterates through the static data from `task-3`. Use shadcn/ui `ScrollArea` and `Button` (variant ghost) components. Implement logic to highlight the currently active route. Ensure nested modules are visually distinct.

- [ ] ⏳ **Create Lesson View Component**
  Build the `LessonPage` component. It should retrieve the correct lesson based on the URL parameter (slug). Render the title, body content, and a 'Next/Previous' navigation footer that automatically links to adjacent lessons in the data structure.

## Phase 3

- [ ] ⏳ **Implement Progress Tracking (LocalStorage)**
  Create a custom hook `useProgress`. It should save completed lesson IDs to `localStorage`. Add a 'Mark as Complete' button to the `LessonPage`. Update the Sidebar to show a visual indicator (e.g., a checkmark icon) next to completed lessons.

- [ ] ⏳ **Add Command Palette Search**
  Implement a global search using shadcn/ui `Command` component (dialog). It should index the static content titles and allow users to quickly jump to any lesson. Add a keyboard shortcut (e.g., Cmd+K) to toggle the search modal.

## Phase 4

- [ ] ⏳ **Mobile Navigation & Polish**
  Implement a `Sheet` (drawer) component from shadcn/ui for mobile navigation to house the sidebar content on small screens. Add subtle fade-in animations for route transitions using a simple CSS wrapper or `framer-motion` if available.

---

_Last updated by dev0 automation_
