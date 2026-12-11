import React, { useState } from "react";
import "./AdminDashboard.css";
const initialStateProducts = [
  {
    id: Date.now() + Math.floor(Math.random() * 1000),
    name: "Keyboard",
    price: 20000,
    stock: 5,
  },
  {
    id: Date.now() + Math.floor(Math.random() * 1000),
    name: "Mouse",
    price: 10000,
    stock: 1,
  },
  {
    id: Date.now() + Math.floor(Math.random() * 1000),
    name: "Computer",
    price: 100000,
    stock: 6,
  },
];
const AdminDashboard = () => {
  const [products, setProducts] = useState(initialStateProducts);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productStock, setProductStock] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  //adding the product
  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!productName.trim() || productPrice === "" || productStock === "") {
      return;
    }
    let newProduct = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      name: productName,
      price: Number(productPrice),
      stock: Number(productStock),
    };
    setProducts([...products, newProduct]);
    setProductName("");
    setProductPrice("");
    setProductStock("");
  };
  const handleDeleteProduct = (product) => {
    setProducts(products.filter((item) => item.id !== product));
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
      <aside className="sidebar-section">
        <h2>TechStore</h2>
        <nav>
          <p>Dashboard</p>
          <p>Products</p>
          <p>Orders</p>
        </nav>
      </aside>
      <main className="dashboard-content">
        <h2>Dashboard</h2>
        <p>Welcome to your admin panel</p>
        <section className="dashboard-cards">
          <div className="dashboard-card">
            <h2>Total Products</h2>
            <span>{products.length}</span>
          </div>
          <div className="dashboard-card">
            <h2>Total Orders</h2>
            <span>0</span>
          </div>
          <div className="dashboard-card">
            <h2>Low Stock</h2>
            <span>{products.filter((item) => item.stock < 5).length}</span>
          </div>
        </section>

        <section className="product-section">
          <header>Add New Product</header>
          <div className="product-input">
            <form
              onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
            >
              <input
                type="text"
                placeholder="product Name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
              />

              <input
                type="number"
                placeholder="product Price"
                value={productPrice}
                onChange={(e) => setProductPrice(e.target.value)}
              />
              <input
                type="number"
                placeholder="product Stock"
                value={productStock}
                onChange={(e) => setProductStock(e.target.value)}
              />
              <button className="add-btn">
                {editingProduct ? "Update Product" : "Add Product"}
              </button>
            </form>
          </div>

          <header className="mb-3 mt-3">Product Management</header>
          <table className="ms-4">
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
                      className="product-section-btn"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>
                    <button
                      className="product-section-btn"
                      onClick={() => handleDeleteProduct(product.id)}
                    >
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
