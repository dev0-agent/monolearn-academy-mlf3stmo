export function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans p-8 md:p-24">
      <header className="mb-16 border-b border-foreground pb-8">
        <h1 className="m-0">MonoLearn Academy</h1>
        <p className="text-muted-foreground uppercase tracking-widest text-sm font-bold">
          Mastering Project Management, Simplified.
        </p>
      </header>
      
      <main className="max-w-3xl">
        <section className="mb-12">
          <h2>Welcome</h2>
          <p>
            This is the monochromatic educational portal for SaaS project management workflows. 
            Designed for clarity, performance, and focus.
          </p>
        </section>

        <section className="grid gap-8 md:grid-cols-2">
          <div className="border border-foreground p-6">
            <h3 className="mt-0">Modules</h3>
            <p className="text-sm mb-4">Explore structured lessons on SaaS project management.</p>
            <button className="bg-foreground text-background px-4 py-2 text-xs font-bold uppercase tracking-wider hover:bg-muted-foreground transition-colors">
              Browse Modules
            </button>
          </div>
          <div className="border border-foreground p-6">
            <h3 className="mt-0">Progress</h3>
            <p className="text-sm mb-4">Track your learning journey locally in your browser.</p>
            <button className="border border-foreground text-foreground px-4 py-2 text-xs font-bold uppercase tracking-wider hover:bg-foreground hover:text-background transition-colors">
              View Progress
            </button>
          </div>
        </section>
      </main>

      <footer className="mt-24 pt-8 border-t border-muted text-muted-foreground text-xs uppercase tracking-widest">
        &copy; 2026 MonoLearn Academy. Purely Client-Side.
      </footer>
    </div>
  );
}

export default App;
