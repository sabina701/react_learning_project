import React, { useState, useEffect } from "react";
import "./AdminDashboard.css";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";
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
const initialOrders = [
  {
    id: 1,
    customerName: "Ram Sharma",
    total: 50000,
    status: "Pending",
  },
  {
    id: 2,
    customerName: "Sita Thapa",
    total: 3000,
    status: "Processing",
  },
  {
    id: 3,
    customerName: "Hari Gurung",
    total: 10000,
    status: "Delivered",
  },
];
const initialCustomers = [
  {
    id: 1,
    name: "Ram Sharma",
    email: "ram@gmail.com",
    totalOrders: 5,
    totalSpent: 25000,
    status: "Active",
  },
  {
    id: 2,
    name: "Sita Thapa",
    email: "sita@gmail.com",
    totalOrders: 3,
    totalSpent: 15000,
    status: "Active",
  },
  {
    id: 3,
    name: "Hari Gurung",
    email: "hari@gmail.com",
    totalOrders: 8,
    totalSpent: 40000,
    status: "Active",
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
  const [sortOption, setSortOption] = useState("default");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 2;
  const [stockFilter, setStockFilter] = useState("All");
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");
    return savedOrders ? JSON.parse(savedOrders) : initialOrders;
  });
  const [customers, setCustomers] = useState(() => {
    const savedCustomers = localStorage.getItem("customers");
    return savedCustomers ? JSON.parse(savedCustomers) : initialCustomers;
  });
  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);
  useEffect(() => {
    localStorage.setItem("customers", JSON.stringify(customers));
  }, [customers]);

  const [orderSearch, setOrderSearch] = useState("");
  const [customerSearch, setCustomerSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("All");
  const [selectOrder, setSelectOrder] = useState(null);
  const [selectCustomer, setSelectCustomer] = useState(null);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [customerStatusFilter, setCustomerStatusFilter] = useState("All");
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [newCustomerName, setNewCustomerName] = useState("");
  const [newCustomerEmail, setNewCustomerEmail] = useState("");
  const [customerError, setCustomerError] = useState("");
  const [customerSuccess, setCustomerSuccess] = useState("");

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
  //To edit the customers
  const handleEditCustomer = (customer) => {
    setCustomerError("");
    setEditingCustomer(customer);
  };
  //To Update the customer
  const handleUpdateCustomer = () => {
    if (!editingCustomer.name.trim()) {
      setCustomerError("customer name is required");
      return;
    }
    if (!editingCustomer.email.trim()) {
      setCustomerError("Customer email is required");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(editingCustomer.email.trim())) {
      setCustomerError("Please enter a valid email address");
      return;
    }
    const emailExists = customers.some((customer) => {
      return (
        customer.email.toLowerCase() ===
          editingCustomer.email.trim().toLowerCase() &&
        customer.id !== editingCustomer.id
      );
    });

    if (emailExists) {
      setCustomerError("This email is already registered");
      return;
    }
    const updatedCustomers = customers.map((customer) => {
      if (customer.id === editingCustomer.id) {
        return {
          ...customer,
          name: editingCustomer.name,
          email: editingCustomer.email,
        };
      }

      return customer;
    });

    setCustomers(updatedCustomers);
    setCustomerSuccess("Customer updated successfully!");

    setCustomerError("");
    setEditingCustomer(null);
    if (selectCustomer && selectCustomer.id === editingCustomer.id) {
      setSelectCustomer({
        ...selectCustomer,
        name: editingCustomer.name,
        email: editingCustomer.email,
      });
    }
  };
  const handleCustomerStatusChange = (customerId, newStatus) => {
    const updatedCustomers = customers.map((customer) => {
      if (customer.id === customerId) {
        return {
          ...customer,
          status: newStatus,
        };
      }

      return customer;
    });

    setCustomers(updatedCustomers);

    if (selectCustomer && selectCustomer.id === customerId) {
      setSelectCustomer({
        ...selectCustomer,
        status: newStatus,
      });
    }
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

  //To Add the customers
  const handleAddCustomer = () => {
    if (!newCustomerName.trim()) {
      setCustomerError("Customer name is required");
      return;
    }
    if (!newCustomerEmail.trim()) {
      setCustomerError("Customer email is required");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(newCustomerEmail.trim())) {
      setCustomerError("Please enter a valid email address");
      return;
    }
    const emailExists = customers.some((customer) => {
      return (
        customer.email.toLowerCase() === newCustomerEmail.trim().toLowerCase()
      );
    });

    if (emailExists) {
      setCustomerError("This email is already registered");
      return;
    }
    const newCustomer = {
      id: Date.now(),
      name: newCustomerName,
      email: newCustomerEmail,
      totalOrders: 0,
      totalSpent: 0,
      status: "Active",
    };
    setCustomers([...customers, newCustomer]);
    setCustomerSuccess("Customer added successfully!");
    setCustomerError("");
    setNewCustomerName("");
    setNewCustomerEmail("");
    setShowCustomerForm(false);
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
  const sortedProducts = [...filteredProducts];
  if (sortOption === "price-asc") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === "price-desc") {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sortOption === "name-asc") {
    sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortOption === "name-desc") {
    sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
  }
  //Total pages
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const currentProducts = sortedProducts.slice(startIndex, endIndex);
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
    if (customerSuccess) {
      const timer = setTimeout(() => {
        setCustomerSuccess("");
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [customerSuccess]);
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        setError("");
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [error]);
  useEffect(() => {
    setCurrentPage(1);
  }, [search, stockFilter]);
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);
  const handleStatusChange = (orderId, newStatus) => {
    const updatedOrders = orders.map((order) => {
      if (order.id === orderId) {
        return { ...order, status: newStatus };
      }
      return order;
    });
    setOrders(updatedOrders);
    if (selectOrder && selectOrder.id === orderId) {
      setSelectOrder({ ...selectOrder, status: newStatus });
    }
  };
  const handleDeleteCustomer = (customerId) => {
    const updatedCustomers = customers.filter((customer) => {
      return customer.id !== customerId;
    });
    setCustomers(updatedCustomers);
    setCustomerSuccess("Customer deleted successfully!");
    if (selectCustomer && selectCustomer.id === customerId) {
      setSelectCustomer(null);
    }
  };
  const totalOrderValue = orders.reduce((total, order) => {
    return total + order.total;
  }, 0);
  const deliveredOrders = orders.filter((order) => {
    return order.status === "Delivered";
  });

  const totalDeliveredOrders = deliveredOrders.length;
  const pendingOrders = orders.filter((order) => {
    return order.status === "Pending";
  });

  const totalPendingOrders = pendingOrders.length;
  const processingOrders = orders.filter((order) => {
    return order.status === "Processing";
  });

  const totalProcessingOrders = processingOrders.length;
  const shippedOrders = orders.filter((order) => {
    return order.status === "Shipped";
  });

  const totalShippedOrders = shippedOrders.length;
  const totalSales = deliveredOrders.reduce((total, order) => {
    return total + order.total;
  }, 0);
  const salesChartData = deliveredOrders.map((order) => ({
    customer: order.customerName,
    revenue: order.total,
  }));
  const averageOrderValue =
    totalDeliveredOrders > 0 ? totalSales / totalDeliveredOrders : 0;
  const deliveryRate =
    orders.length > 0 ? (totalDeliveredOrders / orders.length) * 100 : 0;
  const orderStatusData = [
    { name: "Pending", value: totalPendingOrders },
    { name: "Processing", value: totalProcessingOrders },
    { name: "Shipped", value: totalShippedOrders },
    { name: "Delivered", value: totalDeliveredOrders },
  ];
  const ORDER_COLORS = [
    "#f59e0b", // Pending - Orange
    "#3b82f6", // Processing - Blue
    "#8b5cf6", // Shipped - Purple
    "#22c55e", // Delivered - Green
  ];
  const filteredOrders = orders.filter((order) => {
    const matchesSearch = order.customerName
      .toLowerCase()
      .includes(orderSearch.toLowerCase());
    const matchesStatus =
      orderStatusFilter === "All" || order.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });
  const totalCustomers = customers.length;
  const totalCustomerOrders = customers.reduce((total, customer) => {
    return total + customer.totalOrders;
  }, 0);
  const totalCustomerSpent = customers.reduce((total, customer) => {
    return total + customer.totalSpent;
  }, 0);
  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
      customer.email.toLowerCase().includes(customerSearch.toLowerCase());

    const matchesStatus =
      customerStatusFilter === "All" ||
      (customer.status || "Active") === customerStatusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="dashboard-section">
      <aside className="sidebar-section">
        <header className="sidebar-heading">TechStore</header>
        <nav>
          <p onClick={() => setActiveSection("Dashboard")}>Dashboard</p>
          <p onClick={() => setActiveSection("Analytics")}>Analytics</p>
          <p>Products</p>
          <p onClick={() => setActiveSection("Orders")}>Orders</p>
          <p onClick={() => setActiveSection("customers")}>Customers</p>
        </nav>
      </aside>
      <main className="dashboard-content">
        {activeSection === "Dashboard" && (
          <div>
            <header className="dashboard-heading">Dashboard</header>
            <p className="content">Welcome to your admin panel!</p>
            <section className="product-cards">
              <div className="product-card">
                <h2>Total Products</h2>
                <p>{products.length}</p>
              </div>
              <div className="product-card">
                <h2>Total Orders</h2>
                <p>{orders.length}</p>
              </div>
              <div className="product-card">
                <h2>Low Stock</h2>
                <p>{products.filter((item) => item.stock < 5).length}</p>
              </div>
              <div className="product-card">
                <h2>Total Order Value</h2>
                <p>Rs. {totalOrderValue}</p>
              </div>
            </section>
            <section className="product-section">
              <header className="dashboard-heading">Add New Product</header>
              <form
                onSubmit={
                  editingProduct ? handleUpdateProduct : handleAddProduct
                }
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
                <header className="dashboard-heading">
                  Product Management
                </header>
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
                <select
                  className="mt-3"
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option value="default">Default Sorting</option>
                  <option value="name-asc">Name: A to Z</option>
                  <option value="name-desc">Name: Z to A</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>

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
                    {currentProducts.length === 0 ? (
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
                      currentProducts.map((product) => (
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
                <div className="pagination">
                  <span>
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Previous
                  </button>
                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
        {activeSection === "Orders" && (
          <div>
            <header className="dashboard-heading">Order Management</header>
            <input
              type="text"
              placeholder="Search customer name..."
              value={orderSearch}
              style={{ height: "38px", width: "300px", textAlign: "center" }}
              onChange={(e) => setOrderSearch(e.target.value)}
            />

            <select
              value={orderStatusFilter}
              className="ms-3"
              onChange={(e) => setOrderStatusFilter(e.target.value)}
            >
              <option value="All">All Orders</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select>
            <table className="product-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer Name</th>
                  <th>Total Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="text-center fw-bold fs-2">
                      No orders found
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{order.customerName}</td>
                      <td>Rs. {order.total}</td>
                      <td>
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleStatusChange(order.id, e.target.value)
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                        <span
                          className={`status-badge ${order.status.toLowerCase()}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-success"
                          onClick={() => setSelectOrder(order)}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            {selectOrder && (
              <div className="order-details">
                <h2>Order Details</h2>
                <button
                  className="btn btn-danger mb-3"
                  onClick={() => setSelectOrder(null)}
                >
                  Close Details
                </button>

                <p>Order ID: {selectOrder.id}</p>

                <p>Customer Name: {selectOrder.customerName}</p>

                <p>Total Amount: Rs. {selectOrder.total}</p>

                <p>
                  Status:{" "}
                  <span
                    className={`status-badge ${selectOrder.status.toLowerCase()}`}
                  >
                    {selectOrder.status}
                  </span>
                </p>
              </div>
            )}
          </div>
        )}
        {activeSection === "customers" && (
          <div>
            <header className="dashboard-heading">Customer Management</header>
            {customerSuccess && (
              <div className="success-message">
                <div className="notification-content">
                  {customerSuccess}

                  <button
                    type="button"
                    onClick={() => setCustomerSuccess("")}
                    className="notification-close"
                  >
                    ×
                  </button>
                </div>

                <div className="notification-progress"></div>
              </div>
            )}
            <button
              className="btn btn-primary ms-3 mt-3 mb-3"
              onClick={() => setShowCustomerForm(true)}
            >
              Add New Customer
            </button>
            {showCustomerForm && (
              <div className="customer-form">
                <h2>Add New Customer</h2>
                {customerError && (
                  <p className="text-danger">{customerError}</p>
                )}
                <div className="customer-form-inputs">
                  <input
                    type="text"
                    value={newCustomerName}
                    onChange={(e) => {
                      setNewCustomerName(e.target.value);
                      setCustomerError("");
                    }}
                    placeholder="Enter customer name"
                    className="mb-3"
                  />

                  <input
                    type="email"
                    placeholder="Enter customer email"
                    value={newCustomerEmail}
                    onChange={(e) => {
                      setNewCustomerEmail(e.target.value);
                      setCustomerError("");
                    }}
                    className="ms-3 mb-3"
                  />

                  <button
                    className="btn btn-primary ms-3"
                    onClick={handleAddCustomer}
                  >
                    Save Customer
                  </button>

                  <button
                    className="btn btn-danger ms-3 "
                    onClick={() => setShowCustomerForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <section className="product-cards">
              <div className="product-card">
                <h2>Total Customers</h2>
                <p>{totalCustomers}</p>
              </div>

              <div className="product-card">
                <h2>Total Orders</h2>
                <p>{totalCustomerOrders}</p>
              </div>

              <div className="product-card">
                <h2>Total Spent</h2>
                <p>Rs. {totalCustomerSpent}</p>
              </div>
            </section>
            <input
              type="text"
              placeholder="search customer by name or email..."
              style={{
                height: "40px",
                width: "400px",
                textAlign: "center",
                marginTop: "23px",
              }}
              value={customerSearch}
              onChange={(e) => setCustomerSearch(e.target.value)}
            />
            <select
              value={customerStatusFilter}
              className="ms-3"
              onChange={(e) => setCustomerStatusFilter(e.target.value)}
            >
              <option value="All">All Customers</option>
              <option value="Active">Active Customers</option>
              <option value="Inactive">Inactive Customers</option>
            </select>
            <table className="product-table">
              <thead>
                <tr>
                  <th>Customer ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Total Orders</th>
                  <th>Total Spent</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      style={{ textAlign: "center", fontWeight: "bold" }}
                    >
                      No Customers Found
                    </td>
                  </tr>
                ) : (
                  filteredCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td>{customer.id}</td>
                      <td>{customer.name}</td>
                      <td>{customer.email}</td>
                      <td>{customer.totalOrders}</td>
                      <td>Rs. {customer.totalSpent}</td>
                      <td>
                        <select
                          value={customer.status || "Active"}
                          onChange={(e) =>
                            handleCustomerStatusChange(
                              customer.id,
                              e.target.value,
                            )
                          }
                        >
                          <option value="Active">Active</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                      </td>

                      <td>
                        <button
                          className="btn btn-success"
                          onClick={() => setSelectCustomer(customer)}
                        >
                          View Details
                        </button>
                        <button
                          className="btn btn-primary ms-3"
                          onClick={() => handleEditCustomer(customer)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger ms-4"
                          onClick={() => {
                            const confirmDelete = window.confirm(
                              "Are you sure you want to delete this customer?",
                            );

                            if (confirmDelete) {
                              handleDeleteCustomer(customer.id);
                            }
                          }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            {selectCustomer && (
              <div className="customer-details">
                <h2>Customer Details</h2>
                <button
                  className="btn btn-danger mb-3"
                  onClick={() => setSelectCustomer(null)}
                >
                  Close Details
                </button>

                <p>Customer ID: {selectCustomer.id}</p>

                <p>Customer Name: {selectCustomer.name}</p>

                <p>Customer Email: {selectCustomer.email}</p>
                <p>Total Orders:{selectCustomer.totalOrders}</p>
                <p>Total Spent:{selectCustomer.totalSpent}</p>
              </div>
            )}
            {editingCustomer && (
              <div className="customer-edit-form">
                <h2>Edit Customer</h2>
                {customerError && (
                  <p className="text-danger">{customerError}</p>
                )}
                <p>
                  Customer Name:{" "}
                  <input
                    type="text"
                    value={editingCustomer.name}
                    onChange={(e) => {
                      setEditingCustomer({
                        ...editingCustomer,
                        name: e.target.value,
                      });
                      setCustomerError("");
                    }}
                  />
                </p>

                <p>
                  Customer Email:{" "}
                  <input
                    type="email"
                    value={editingCustomer.email}
                    onChange={(e) => {
                      setEditingCustomer({
                        ...editingCustomer,
                        email: e.target.value,
                      });
                      setCustomerError("");
                    }}
                  />
                </p>
                <button
                  className="btn btn-success ms-3"
                  onClick={handleUpdateCustomer}
                >
                  Update Customer
                </button>
                <button
                  className="btn btn-danger ms-3"
                  onClick={() => {
                    setEditingCustomer(null);
                    setCustomerError("");
                  }}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
        {activeSection === "Analytics" && (
          <div>
            <header className="dashboard-heading">Analytics Dashboard</header>
            <section className="product-cards">
              <div className="product-card">
                <h2>Total Orders</h2>
                <p>{orders.length}</p>
              </div>
              <div className="product-card">
                <h2>Pending Orders</h2>
                <p>{totalPendingOrders}</p>
              </div>
              <div className="product-card">
                <h2>Processing Orders</h2>
                <p>{totalProcessingOrders}</p>
              </div>
              <div className="product-card">
                <h2>Shipped Orders</h2>
                <p>{totalShippedOrders}</p>
              </div>
              <div className="product-card">
                <h2>Total Sales</h2>
                <p>Rs. {totalSales}</p>
              </div>

              <div className="product-card">
                <h2>Delivered Orders</h2>
                <p>{totalDeliveredOrders}</p>
              </div>

              <div className="product-card">
                <h2>Average Order Value</h2>
                <p>Rs. {averageOrderValue.toFixed(2)}</p>
              </div>
              <div className="product-card">
                <h2>Delivery Rate</h2>
                <p>{deliveryRate.toFixed(2)}%</p>
              </div>
            </section>
            <div className="chart-container">
              <h2>Order Status Distribution</h2>

              {orders.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={orderStatusData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                    >
                      {orderStatusData.map((entry, index) => (
                        <Cell key={entry.name} fill={ORDER_COLORS[index]} />
                      ))}
                    </Pie>

                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <p>No orders available to display.</p>
              )}
            </div>
            {/* Chart 2: Sales Overview */}
            <div className="chart-container">
              <h2>Sales Overview</h2>
              {salesChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesChartData}>
                    <XAxis
                      dataKey="customer"
                      angle={-15}
                      textAnchor="end"
                      height={60}
                    />
                    <YAxis tickFormatter={(value) => `Rs. ${value}`} />
                    <Tooltip
                      formatter={(value) => [`Rs. ${value}`, "Revenue"]}
                    />
                    <Bar
                      dataKey="revenue"
                      fill="#3b82f6"
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <p>No delivered orders available for sales analysis.</p>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
