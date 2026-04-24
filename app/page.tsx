import Link from "next/link";

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Product Catalog App</h1>
      <Link href="/products">
  <button className="bg-blue-500 text-white px-4 py-2 rounded">
    Go to Products
  </button>
</Link>
    </main>
  );
}