import React, { useState, useEffect } from "react";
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
  const [products, setProducts] = useState(() => {
    const storedProducts = localStorage.getItem("shoppingcart");

    return storedProducts ? JSON.parse(storedProducts) : initialProducts;
  });
  useEffect(() => {
    localStorage.setItem("shoppingcart", JSON.stringify(products));
  }, [products]);
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productStock, setProductStock] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [stockFilter, setStockFilter] = useState("All");
  //To add the product
  const handleAddProduct = (e) => {
    e.preventDefault();
    setSuccess("");

    if (!productName.trim()) {
      setError("Product Name is required");
      return;
    }
    const isDuplicate = products.some((item) => {
      return item.name.toLowerCase() === productName.trim().toLowerCase();
    });
    if (isDuplicate) {
      setError("This product already exists!");
      return;
    }
    if (productPrice === "") {
      setError("Product price is required");
      return;
    }
    if (productStock === "") {
      setError("Product stock is required");
      return;
    }
    if (Number(productPrice) < 0) {
      setError("Price cannot be negative!");
      return;
    }
    if (Number(productStock) < 0) {
      setError("Stock cannot be negative!");
      return;
    }

    setError("");
    let newProducts = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      name: productName,
      price: Number(productPrice),
      stock: Number(productStock),
    };
    setProducts([...products, newProducts]);
    setSuccess("Product added successfully!");
    setProductName("");
    setProductPrice("");
    setProductStock("");
  };

  //To delete the product
  const handleDeleteProduct = (id) => {
    setSuccess("");
    setProducts((product) => product.filter((item) => item.id !== id));
    setSuccess("product deleted successfully!");
  };
  //To edit the product
  const handleEdit = (product) => {
    setSuccess("");
    setEditingProduct(product);
    setProductName(product.name);
    setProductPrice(product.price);
    setProductStock(product.stock);
  };
  const handleUpdateProduct = (e) => {
    e.preventDefault();
    if (!productName.trim()) {
      setError("Product Name is required");
      return;
    }
    const isDuplicate = products.some((item) => {
      return (
        item.name.toLowerCase() === productName.trim().toLowerCase() &&
        item.id !== editingProduct.id
      );
    });

    if (isDuplicate) {
      setError("This product already exists!");
      return;
    }
    if (productPrice === "") {
      setError("Product price is required");
      return;
    }

    if (productStock === "") {
      setError("Product stock is required");
      return;
    }

    if (Number(productPrice) < 0) {
      setError("Price cannot be negative!");
      return;
    }

    if (Number(productStock) < 0) {
      setError("Stock cannot be negative!");
      return;
    }

    setError("");
    const updatedProduct = products.map((product) => {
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
    setProducts(updatedProduct);
    setSuccess("Product updated successfully");
    setEditingProduct(null);
    setProductName("");
    setProductPrice("");
    setProductStock("");
  };
  const filteredProducts = products.filter((item) => {
    const searchProducts = item.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchStock =
      stockFilter === "All" ||
      (stockFilter === "In Stock" && item.stock >= 5) ||
      (stockFilter === "Low Stock" && item.stock > 0 && item.stock < 5) ||
      (stockFilter === "Out of Stock" && item.stock === 0);
    return searchProducts && matchStock;
  });
  const handleCancelEdit = () => {
    setSuccess("");
    setEditingProduct(null);
    setProductName("");
    setProductPrice("");
    setProductStock("");
    setError("");
  };
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess("");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [success]);
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError("");
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [error]);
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
            <p>{products.length}</p>
          </div>
          <div className="product-card">
            <h2>Total Orders</h2>
            <p>0</p>
          </div>
          <div className="product-card">
            <h2>Low Stock</h2>
            <p>{products.filter((item) => item.stock < 5).length}</p>
          </div>
        </section>
        <section className="product-section">
          <header className="dashboard-heading">Add New Product</header>
          <form
            onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
          >
            {error && (
              <div className="error-message">
                <div className="notification-content">
                  {error}

                  <button
                    type="button"
                    onClick={() => setError("")}
                    className="notification-close"
                  >
                    ×
                  </button>
                </div>

                <div className="notification-progress"></div>
              </div>
            )}
            {success && (
              <div className="success-message">
                <div className="notification-content">
                  {success}

                  <button
                    type="button"
                    onClick={() => setSuccess("")}
                    className="notification-close"
                  >
                    ×
                  </button>
                </div>

                <div className="notification-progress"></div>
              </div>
            )}
            <input
              type="text"
              placeholder="Product Name"
              value={productName}
              onChange={(e) => {
                setProductName(e.target.value);

                setError("");
                setSuccess("");
              }}
            />

            <input
              type="number"
              placeholder="Product Price"
              value={productPrice}
              onChange={(e) => {
                setProductPrice(e.target.value);
                setError("");
              }}
            />

            <input
              type="number"
              placeholder="Product Stock"
              value={productStock}
              onChange={(e) => {
                setProductStock(e.target.value);
                setError("");
              }}
            />

            <button className="btn btn-danger">
              {editingProduct ? "Update Product" : "Add Product"}
            </button>
            {editingProduct && (
              <button
                type="button"
                className="btn btn-warning ms-3"
                onClick={handleCancelEdit}
              >
                Cancel
              </button>
            )}
          </form>

          <div className="product-management">
            <header className="dashboard-heading">Product Management</header>
            <div className="search-box">
              <input
                type="text"
                placeholder="Search products..."
                className="w-75 fs-5"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="stock-filter">
              <select
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value)}
              >
                <option value="All">All Products</option>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>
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
                {filteredProducts.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="mt-3"
                      style={{
                        textAlign: "center",
                        fontSize: "20px",
                        fontWeight: "bold",
                      }}
                    >
                      No Products found
                    </td>
                  </tr>
                ) : (
                  filteredProducts.map((product) => (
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
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AdminDashboard;
