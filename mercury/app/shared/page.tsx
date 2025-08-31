// app/shared/page.tsx  (Next.js App Router)

export default function SharedLinksPage() {
  // When you have data, replace [] with your fetched links array
  const sharedLinks: { title: string; url: string }[] = [];

  return (
    <main className="min-h-screen bg-white text-black">
      <section className="mx-auto w-full max-w-3xl px-6 py-10">
        <h1 className="text-2xl font-semibold">Shared Links</h1>
        <p className="mt-1 text-sm text-gray-600">
          Share links can be viewed by anyone with the link.
        </p>

        <div className="mt-6 rounded-2xl border border-gray-300 p-6">
          {sharedLinks.length === 0 ? (
            <div className="flex h-40 items-center justify-center">
              <p className="text-sm font-medium text-gray-600">
                No share links found
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {sharedLinks.map((link, i) => (
                <li
                  key={i}
                  className="flex items-center justify-between rounded-lg border border-gray-300 px-4 py-3"
                >
                  <span className="truncate">{link.title}</span>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Open
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
