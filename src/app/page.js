import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center p-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/template-1">
          <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-12 text-center cursor-pointer hover:bg-zinc-700 transition-colors">
            <h2 className="text-white text-xl font-medium">Template 1</h2>
          </div>
        </Link>
        <Link href="/template-2">
          <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-12 text-center cursor-pointer hover:bg-zinc-700 transition-colors">
            <h2 className="text-white text-xl font-medium">Template 2</h2>
          </div>
        </Link>
        <Link href="/template-3">
          <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-12 text-center cursor-pointer hover:bg-zinc-700 transition-colors">
            <h2 className="text-white text-xl font-medium">Template 3</h2>
          </div>
        </Link>
      </div>
    </div>
  );
}
