import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchProducts } from "../features/products/productsSlice";
import { addToCart } from "../features/cart/cartSlice";

export default function ProductList() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === "loading") return <p>Cargando productos...</p>;
  if (status === "failed") return <p>Error: {error}</p>;

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {items.map((product) => (
        <div key={product.id} className="border p-4 rounded-lg shadow">
          <img src={product.image} alt={product.title} className="h-40 mx-auto" />
          <h2 className="font-bold">{product.title}</h2>
          <p>${product.price}</p>
          <button
            onClick={() => dispatch(addToCart(product))}
            className="bg-blue-500 text-white px-4 py-2 rounded mt-2"
          >
            Agregar al carrito
          </button>
        </div>
      ))}
    </div>
  );
}