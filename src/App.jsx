import { Routes, Route } from "react-router-dom";
import BottomHeader from "./components/Header/BottomHeader";
import Topheader from "./components/Header/Topheader";
import Home from "./pages/Home/Home";
import ProductDetails from "./pages/ProductDetails/ProductDetails";

function App() {
  return (
    <>
      <header>
        <Topheader />
        <BottomHeader />
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>
    </>
  );
}

export default App;
