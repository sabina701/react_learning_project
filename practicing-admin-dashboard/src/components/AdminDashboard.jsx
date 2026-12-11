import React, { useState } from "react";
import "./AdminDashboard.css";
const initialProducts = [
  {
    id: Date.now() + Math.floor(Math.random() * 1000),
    name: "Laptop",
    price: 50000,
    stock: 4,
  },
  {
    id: Date.now() + Math.floor(Math.random() * 1000),
    name: "Keyboard",
    price: 100000,
    stock: 5,
  },
  {
    id: Date.now() + Math.floor(Math.random() * 1000),
    name: "Mouse",
    price: 10000,
    stock: 10,
  },
];
const AdminDashboard = () => {
  const [products, setProducts] = useState(initialProducts);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productStock, setProductStock] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  //To add the product
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!productName.trim() || productPrice === "" || productStock === "") {
      return;
    }
    let newProducts = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      name: productName,
      price: Number(productPrice),
      stock: Number(productStock),
    };
    setProducts([...products, newProducts]);
    setProductName("");
    setProductPrice("");
    setProductStock("");
  };
  //To delete the product
  const handleDeleteProduct = (id) => {
    setProducts((product) => product.filter((item) => item.id !== id));
  };
  //To edit the product
  const handleEdit = (product) => {
    setEditingProduct(product);
    setProductName(product.name);
    setProductPrice(product.price);
    setProductStock(product.stock);
  };
  const handleUpdateProduct = (e) => {
    e.preventDefault();
    const updatedProduct = products.map((product) => {
      if (product.id === editingProduct.id) {
        return {
          ...product,
          name: productName,
          price: productPrice,
          stock: productStock,
        };
      }
      return product;
    });
    setProducts(updatedProduct);
    setEditingProduct(null);
    setProductName("");
    setProductPrice("");
    setProductStock("");
  };
  return (
    <div className="dashboard-section">
      <aside className="sidebar-section">
        <header className="sidebar-heading">TechStore</header>
        <nav>
          <p>Dashboard</p>
          <p>Products</p>
          <p>Orders</p>
        </nav>
      </aside>
      <main className="dashboard-content">
        <header className="dashboard-heading">Dashboard</header>
        <p className="content">Welcome to your admin panel!</p>
        <section className="product-cards">
          <div className="product-card">
            <h2>Total Products</h2>
            <p>0</p>
          </div>
          <div className="product-card">
            <h2>Total Orders</h2>
            <p>0</p>
          </div>
          <div className="product-card">
            <h2>Low Stock</h2>
            <p>0</p>
          </div>
        </section>
        <section className="product-section">
          <header className="dashboard-heading">Add New Product</header>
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
            <button className="btn btn-danger">
              {editingProduct ? "Update Product" : "Add Product"}
            </button>
          </form>

          <div className="product-management">
            <header className="dashboard-heading">Product Management</header>

            <table className="product-table">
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
                    <td>{product.price}</td>
                    <td>{product.stock}</td>
                    <td>
                      <button
                        className="btn btn-success"
                        onClick={() => handleEdit(product)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger  ms-3 "
                        onClick={() => handleDeleteProduct(product.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
