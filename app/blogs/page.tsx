export default function BlogsPage() {
  return (
    <div className="min-h-full w-full px-5 py-12">
      <main className="mx-auto w-full max-w-3xl">
        <h1 className="text-2xl font-semibold tracking-tight">Blogs</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          Writing lives on the wiki — open it in a new tab.
        </p>
        <p className="mt-4">
          <a
            href="http://35.237.138.202/index.php/Main_Page"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-zinc-900 underline decoration-zinc-400 underline-offset-4 transition hover:decoration-zinc-700 dark:text-zinc-50 dark:decoration-zinc-500 dark:hover:decoration-zinc-300"
          >
            Stoulram wiki (Main Page)
          </a>
        </p>
      </main>
    </div>
  );
}

