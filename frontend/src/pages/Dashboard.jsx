import { useEffect, useState } from "react";
import api from "../api";

function Dashboard() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

//   const fetchProducts = async () => {
//     try {
//       const response = await api.get("/products");
//       setProducts(response.data);
//     } catch (error) {
//       console.log("Error fetching products", error);
//     }
//   };

  const fetchProducts = async () => {
  try {
    const response = await api.get("/products");

    console.log("API Response:", response.data);

    // setProducts(response.data);
    setProducts(response.data.products);
  } catch (error) {
    console.log("Error fetching products:", error);
  }
};

  const totalQuantity = products.reduce(
    (total, product) => total + Number(product.quantity || 0),
    0
  );

  

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>

      <div className="row">

        <div className="col-md-6 mb-3">
          <div className="card bg-primary text-white shadow">
            <div className="card-body">
              <h5>Total Products</h5>
              <h2>{products.length}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-3">
          <div className="card bg-success text-white shadow">
            <div className="card-body">
              <h5>Total Available Quantity</h5>
              <h2>{totalQuantity}</h2>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;