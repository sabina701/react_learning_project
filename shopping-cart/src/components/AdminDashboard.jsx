import React, { useState } from "react";
import "./AdminDashboard.css";
const initialProducts = [
  {
    id: 1,
    name: "Laptop",
    price: 80000,
    stock: 10,
  },
  {
    id: 2,
    name: "Headphones",
    price: 3000,
    stock: 5,
  },
  {
    id: 3,
    name: "Keyboard",
    price: 2000,
    stock: 2,
  },
];
const AdminDashboard = () => {
  const [products, setProducts] = useState(initialProducts);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productStock, setProductStock] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const handleAddProduct = (e) => {
    e.preventDefault();

    if (!productName.trim() || productPrice === "" || productStock === "") {
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: productName,
      price: Number(productPrice),
      stock: Number(productStock),
    };
    setProducts([...products, newProduct]);
    setProductName("");
    setProductPrice("");
    setProductStock("");
  };
  const handleDeleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };
  const handleEdit = (product) => {
    setEditingProduct(product);
    setProductName(product.name);
    setProductPrice(product.price);
    setProductStock(product.stock);
  };
  const handleUpdateProduct = (e) => {
    e.preventDefault();

    const updatedProducts = products.map((product) => {
      if (product.id === editingProduct.id) {
        return {
          ...product,
          name: productName,
          price: Number(productPrice),
          stock: Number(productStock),
        };
      }

      return product;
    });

    setProducts(updatedProducts);

    setEditingProduct(null);
    setProductName("");
    setProductPrice("");
    setProductStock("");
  };
  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2>TechStore</h2>

        <nav>
          <p>Dashboard</p>
          <p>Products</p>
          <p>Orders</p>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="dashboard-content">
        <header className="dashboard-header">
          <h1>Dashboard</h1>
          <p>Welcome to your admin panel!</p>
        </header>
        <section className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Total Products</h3>
            <h2>{products.length}</h2>
          </div>

          <div className="dashboard-card">
            <h3>Total Orders</h3>
            <h2>0</h2>
          </div>

          <div className="dashboard-card">
            <h3>Low Stock</h3>
            <h2>{products.filter((product) => product.stock < 5).length}</h2>
          </div>
        </section>
        <section className="products-section">
          <div className="add-product-form">
            <h2>Add New Product</h2>

            <form
              onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
            >
              <input
                type="text"
                placeholder="Product Name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
              />

              <input
                type="number"
                placeholder="Product Price"
                value={productPrice}
                onChange={(e) => setProductPrice(e.target.value)}
              />

              <input
                type="number"
                placeholder="Product Stock"
                value={productStock}
                onChange={(e) => setProductStock(e.target.value)}
              />

              <button type="submit">
                {editingProduct ? "Update Product" : "Add Product"}
              </button>
            </form>
          </div>

          <h2>Product Management</h2>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Product Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.id}</td>
                  <td>{product.name}</td>

                  <td>Rs. {product.price.toLocaleString()}</td>
                  <td>{product.stock}</td>
                  <td>
                    <button onClick={() => handleEdit(product)}>Edit</button>
                    <button onClick={() => handleDeleteProduct(product.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
