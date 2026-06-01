import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import ProductList from "./pages/ProductList";
import ProductForm from "./pages/ProductForm";

function App() {

  return (
      <BrowserRouter>

        <Routes>

          <Route
              path="/"
              element={<ProductList />}
          />


          <Route
              path="/add-product"
              element={<ProductForm />}
          />

        </Routes>

      </BrowserRouter>
  );
}

export default App;