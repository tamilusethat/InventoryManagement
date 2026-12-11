
import { useEffect, useState } from "react";
import api from "../api";

function Products() {
  const [products, setProducts] = useState([]);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: ""
  });

  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  // READ - Get all products
  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");

      // Backend returns { message, products: [] }
      setProducts(response.data.products || []);

    } catch (error) {
      console.log("Fetch error:", error);
      setMessage("Unable to fetch products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Reset form
  const resetForm = () => {
    setForm({
      name: "",
      category: "",
      price: "",
      quantity: ""
    });

    setEditId(null);
  };

  // CREATE and UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await api.put(`/products/${editId}`, form);
        setMessage("Product updated successfully!");
      } else {
        await api.post("/products", form);
        setMessage("Product added successfully!");
      }

      resetForm();

      // Refresh product list
      await fetchProducts();

    } catch (error) {
      console.log("Submit error:", error);

      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    }
  };

  // EDIT
  const handleEdit = (product) => {
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      quantity: product.quantity
    });

    setEditId(product._id);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // DELETE
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await api.delete(`/products/${id}`);

      setMessage("Product deleted successfully!");

      await fetchProducts();

    } catch (error) {
      console.log("Delete error:", error);
      setMessage("Unable to delete product");
    }
  };

  return (
    <div>
      <h2 className="mb-4">Product Management</h2>

      {/* SUCCESS / ERROR MESSAGE */}
      {message && (
        <div className="alert alert-info">
          {message}

          <button
            className="btn-close float-end"
            onClick={() => setMessage("")}
          ></button>
        </div>
      )}

      {/* ADD / EDIT FORM */}
      <div className="card shadow mb-4">
        <div className="card-header">
          <h5 className="mb-0">
            {editId ? "Edit Product" : "Add New Product"}
          </h5>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">

              {/* PRODUCT NAME */}
              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Product Name
                </label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter product name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* CATEGORY */}
              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Category
                </label>

                <input
                  type="text"
                  name="category"
                  className="form-control"
                  placeholder="Enter category"
                  value={form.category}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* PRICE */}
              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Price
                </label>

                <input
                  type="number"
                  name="price"
                  className="form-control"
                  placeholder="Enter price"
                  value={form.price}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </div>

              {/* QUANTITY */}
              <div className="col-md-6 mb-3">
                <label className="form-label">
                  Quantity
                </label>

                <input
                  type="number"
                  name="quantity"
                  className="form-control"
                  placeholder="Enter quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  min="0"
                  required
                />
              </div>

            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="btn btn-primary"
            >
              {editId ? "Update Product" : "Add Product"}
            </button>

            {/* CANCEL BUTTON */}
            {editId && (
              <button
                type="button"
                className="btn btn-secondary ms-2"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </form>
        </div>
      </div>

      {/* PRODUCT TABLE */}
      <div className="card shadow">
        <div className="card-header">
          <h5 className="mb-0">
            Available Products
          </h5>
        </div>

        <div className="card-body table-responsive">
          <table className="table table-bordered table-hover">

            <thead className="table-dark">
              <tr>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>₹{product.price}</td>
                  <td>{product.quantity}</td>

                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(product._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {/* EMPTY STATE */}
              {products.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center">
                    No products found. Add your first product!
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}

export default Products;
