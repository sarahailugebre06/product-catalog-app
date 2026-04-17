// // export default function ProductsPage() {
// //   return (
// //     <div className="p-6">
// //       <h1 className="text-xl font-bold">Products</h1>
// //     </div>
// //   );
// // }
// // async function getProducts() {
// //   const res = await fetch("https://fakestoreapi.com/products");

// //   if (!res.ok) {
// //     throw new Error("Failed to fetch products");
// //   }

// //   return res.json();
// // }

// // export default async function ProductsPage() {
// //   const products = await getProducts();

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-6">Products</h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {products.map((product: any) => (
//           <div key={product.id} className="border p-4 rounded shadow">
//             <img
//               src={product.image}
//               alt={product.title}
//               className="h-40 object-contain mx-auto"
//             />
//             <h2 className="text-sm font-semibold mt-2">
//               {product.title}
//             </h2>
//             <p className="text-green-600 font-bold">
//               ${product.price}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// // }
// "use client";

// import { useEffect, useState } from "react";

// export default function ProductsPage() {
//   const [products, setProducts] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("");
//   const [sort, setSort] = useState("");
// const categories = [...new Set(products.map((p: any) => p.category))];
//   // fetch products
//   useEffect(() => {
//     async function fetchProducts() {
//       try {
//         const res = await fetch("https://fakestoreapi.com/products");
//         const data = await res.json();

//         setProducts(data);
//       } catch (error) {
//         console.log(error);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchProducts();
//   }, []);
//   const filteredProducts = products
//   .filter((p) =>
//     p.title.toLowerCase().includes(search.toLowerCase())
//   )
//   .filter((p) =>
//     category ? p.category === category : true
//   )
//   .sort((a, b) => {
//     if (sort === "asc") return a.price - b.price;
//     if (sort === "desc") return b.price - a.price;
//     return 0;
//   });
// }
  "use client";

import { useEffect, useState } from "react";

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
const [favorites, setFavorites] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
const [selectedProduct, setSelectedProduct] = useState<any>(null);
const [page, setPage] = useState(1);
const itemsPerPage = 8;
  // Fetch products
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.log("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);
useEffect(() => {
  const saved = localStorage.getItem("favorites");
  if (saved) setFavorites(JSON.parse(saved));
}, []);
const toggleFavorite = (product: any) => {
  let updated;

  if (favorites.find((p) => p.id === product.id)) {
    updated = favorites.filter((p) => p.id !== product.id);
  } else {
    updated = [...favorites, product];
  }

  setFavorites(updated);
  localStorage.setItem("favorites", JSON.stringify(updated));
};
  // Get unique categories
  const categories = [...new Set(products.map((p: any) => p.category))];

  // Filter + Search + Sort
  const filteredProducts = products
    .filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) =>
      category ? p.category === category : true
    )
    .sort((a, b) => {
      if (sort === "asc") return a.price - b.price;
      if (sort === "desc") return b.price - a.price;
      return 0;
    });
    const paginatedProducts = filteredProducts.slice(
  (page - 1) * itemsPerPage,
  page * itemsPerPage
);
  return (
  <div className="p-6">
    <h1 className="text-2xl font-bold mb-6">
      Product Catalog
    </h1>

    {/* Controls */}
    <div className="flex flex-col md:flex-row gap-4 mb-6">

      <input
        type="text"
        placeholder="Search products..."
        className="border p-2 w-full rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="border p-2 rounded"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <select
        className="border p-2 rounded"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort by Price</option>
        <option value="asc">Low → High</option>
        <option value="desc">High → Low</option>
      </select>
    </div>

    {/* Loading */}
    {loading ? (
      <p className="text-center">Loading products...</p>
    ) : (
      <>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {paginatedProducts.map((product: any) => (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="border p-4 rounded shadow hover:shadow-lg transition cursor-pointer"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-40 object-contain mx-auto"
              />

              <h2 className="text-sm font-semibold mt-2 line-clamp-2">
                {product.title}
              </h2>

              <p className="text-green-600 font-bold mt-2">
                ${product.price}
              </p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(product);
                }}
                className="text-red-500 text-xl mt-2"
              >
                {favorites.find((p) => p.id === product.id)
                  ? "❤️"
                  : "🤍"}
              </button>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="border px-4 py-2"
          >
            Prev
          </button>

          <span>Page {page}</span>

          <button
            onClick={() => setPage(page + 1)}
            className="border px-4 py-2"
          >
            Next
          </button>
        </div>
      </>
    )}

    {/* MODAL (FIXED POSITION) */}
    {selectedProduct && (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
        <div className="bg-white p-6 rounded-lg max-w-md w-full relative">

          <button
            className="absolute top-2 right-2 text-xl"
            onClick={() => setSelectedProduct(null)}
          >
            ✖
          </button>

          <img
            src={selectedProduct.image}
            className="h-40 mx-auto object-contain"
          />

          <h2 className="font-bold mt-4">
            {selectedProduct.title}
          </h2>

          <p className="text-gray-600 mt-2">
            {selectedProduct.description}
          </p>

          <p className="text-green-600 font-bold mt-2">
            ${selectedProduct.price}
          </p>
        </div>
      </div>
    )}
  </div>
);
  
}