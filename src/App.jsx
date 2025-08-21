import Navbar from "./components/Navbar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  return (
    <>
      <Navbar />
      <div className="grid grid-cols-3">
        <div className="col-span-2">
          <ProductList />
        </div>
        <div>
          <Cart />
        </div>
      </div>
    </>
  );
}

export default App;