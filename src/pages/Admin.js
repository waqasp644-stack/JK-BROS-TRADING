import React, { useState } from 'react';
import { 
  LayoutDashboard, ShoppingBag, ShieldCheck, 
  Search, Plus, Trash2, Edit, X, ArrowLeft, PackageCheck, ShoppingCart
} from 'lucide-react';
import { categories } from '../data/products';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

export default function Admin({ setPage, products = [], setProducts, orders = [], setOrders }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  // Admin Access State
  const [adminEmails, setAdminEmails] = useState(['jkbrostrading@gmail.com']);
  const [newAdminInput, setNewAdminInput] = useState('');
  
  // Product Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: Array.isArray(categories) && categories[0]?.name ? categories[0].name : (categories[0] || 'Electronics'),
    price: '',
    image: '',
    description: ''
  });

  // Admin Access Handlers
  const handleAddAdmin = (e) => {
    e.preventDefault();
    if (newAdminInput && !adminEmails.includes(newAdminInput.toLowerCase())) {
      setAdminEmails([...adminEmails, newAdminInput.toLowerCase().trim()]);
      setNewAdminInput('');
    }
  };

  const handleRemoveAdmin = (emailToRemove) => {
    if (emailToRemove === 'jkbrostrading@gmail.com') {
      alert("Primary Owner email remove nahi ho sakti!");
      return;
    }
    setAdminEmails(adminEmails.filter(email => email !== emailToRemove));
  };

  // Product Add / Edit Handlers
  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    if (editingId) {
      setProducts(products.map(p => p.id === editingId ? { ...formData, id: editingId, price: Number(formData.price) } : p));
    } else {
      const newProduct = {
        ...formData,
        id: `p_${Date.now()}`,
        price: Number(formData.price)
      };
      setProducts([newProduct, ...products]);
    }

    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ 
      name: '', 
      category: Array.isArray(categories) && categories[0]?.name ? categories[0].name : (categories[0] || 'Electronics'), 
      price: '', 
      image: '', 
      description: '' 
    });
  };

  const handleEditClick = (product) => {
    setEditingId(product.id);
    setFormData(product);
    setIsModalOpen(true);
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm("Kya aap is product ko delete karna chahte hain?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  // Order Status Handler
  const handleOrderStatusChange = async (orderId, newStatus) => {
    if (setOrders) {
      setOrders(orders.map(order => order.id === orderId ? { ...order, status: newStatus } : order));
    }

    try {
      if (db) {
        const orderRef = doc(db, "orders", orderId);
        await updateDoc(orderRef, { status: newStatus });
      }
    } catch (error) {
      console.error("Firebase status update error:", error);
    }
  };

  // Order Delete Handler (UI + Firebase)
  const handleDeleteOrder = async (orderId) => {
    if (window.confirm("Kya aap is order ko delete karna chahte hain?")) {
      if (setOrders) {
        setOrders(orders.filter(order => order.id !== orderId));
      }

      try {
        if (db) {
          const orderRef = doc(db, "orders", orderId);
          await deleteDoc(orderRef);
        }
      } catch (error) {
        console.error("Firebase order delete error:", error);
      }
    }
  };

  // Live Product Filter
  const filteredProducts = products.filter(p => {
    const matchesSearch = (p.name && p.name.toLowerCase().includes(searchTerm.toLowerCase())) || 
                          String(p.id).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'sans-serif' }}>
      
      {/* LEFT SIDEBAR PANEL */}
      <aside style={{ width: '260px', backgroundColor: '#0f172a', color: '#fff', padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0 12px', marginBottom: '10px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#16a34a' }}></div>
          <span style={{ fontSize: '20px', fontWeight: '800', color: '#fff' }}>JK Bros <span style={{ color: '#16a34a', fontSize: '11px' }}>ADMIN</span></span>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <button onClick={() => setActiveTab('dashboard')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '8px', border: 'none', background: activeTab === 'dashboard' ? '#16a34a' : 'transparent', color: '#fff', cursor: 'pointer', fontWeight: '600' }}>
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button onClick={() => setActiveTab('products')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '8px', border: 'none', background: activeTab === 'products' ? '#16a34a' : 'transparent', color: '#fff', cursor: 'pointer', fontWeight: '600' }}>
            <ShoppingBag size={18} /> Products & Inventory
          </button>
          <button onClick={() => setActiveTab('orders')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '8px', border: 'none', background: activeTab === 'orders' ? '#16a34a' : 'transparent', color: '#fff', cursor: 'pointer', fontWeight: '600' }}>
            <ShoppingCart size={18} /> Customer Orders ({orders.length})
          </button>
          <button onClick={() => setActiveTab('access')} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '8px', border: 'none', background: activeTab === 'access' ? '#16a34a' : 'transparent', color: '#fff', cursor: 'pointer', fontWeight: '600' }}>
            <ShieldCheck size={18} /> Admin Access Controls
          </button>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid #1e293b' }}>
          <button onClick={() => setPage('home')} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', borderRadius: '8px', border: '1px solid #334155', background: 'transparent', color: '#94a3b8', width: '100%', cursor: 'pointer' }}>
            <ArrowLeft size={16} /> Exit to Storefront
          </button>
        </div>
      </aside>

      {/* RIGHT MAIN CONTENT */}
      <main style={{ flex: 1, padding: '32px 40px', overflowY: 'auto' }}>
        
        {/* STATS OVERVIEW CARDS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '12px', background: '#dcfce7', color: '#16a34a', borderRadius: '10px' }}><ShoppingBag size={24} /></div>
            <div>
              <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>Total Products</p>
              <h3 style={{ margin: '4px 0 0 0', fontSize: '24px', fontWeight: '700' }}>{products.length}</h3>
            </div>
          </div>

          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '12px', background: '#e0f2fe', color: '#0284c7', borderRadius: '10px' }}><ShoppingCart size={24} /></div>
            <div>
              <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>Total Orders</p>
              <h3 style={{ margin: '4px 0 0 0', fontSize: '24px', fontWeight: '700' }}>{orders.length}</h3>
            </div>
          </div>

          <div style={{ background: '#fff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '12px', background: '#fef3c7', color: '#d97706', borderRadius: '10px' }}><PackageCheck size={24} /></div>
            <div>
              <p style={{ margin: 0, fontSize: '13px', color: '#64748b' }}>Categories</p>
              <h3 style={{ margin: '4px 0 0 0', fontSize: '24px', fontWeight: '700' }}>{categories ? categories.length : 0}</h3>
            </div>
          </div>
        </div>

        {/* TAB 1: PRODUCTS INVENTORY TABLE */}
        {(activeTab === 'dashboard' || activeTab === 'products') && (
          <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flex: 1, maxWidth: '500px' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                  <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#94a3b8' }} />
                  <input 
                    type="text" 
                    placeholder="Search products by Name or ID..." 
                    value={searchTerm} 
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{ width: '100%', padding: '10px 10px 10px 38px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}
                  />
                </div>
                
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}
                >
                  <option value="All">All Categories</option>
                  {categories && categories.map(c => {
                    const catName = typeof c === 'object' ? c.name : c;
                    return <option key={catName} value={catName}>{catName}</option>;
                  })}
                </select>
              </div>

              <button 
                onClick={() => { 
                  setEditingId(null); 
                  setFormData({ 
                    name: '', 
                    category: Array.isArray(categories) && categories[0]?.name ? categories[0].name : (categories[0] || 'Electronics'), 
                    price: '', 
                    image: '', 
                    description: '' 
                  }); 
                  setIsModalOpen(true); 
                }}
                style={{ backgroundColor: '#16a34a', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <Plus size={18} /> Add New Product
              </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '13px' }}>
                  <th style={{ padding: '12px' }}>ID</th>
                  <th style={{ padding: '12px' }}>Product</th>
                  <th style={{ padding: '12px' }}>Category</th>
                  <th style={{ padding: '12px' }}>Price</th>
                  <th style={{ padding: '12px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map(product => (
                    <tr key={product.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '12px', fontSize: '13px', color: '#64748b' }}>#{product.id}</td>
                      <td style={{ padding: '12px', display: 'flex', alignItems: 'center', gap: '12px', fontWeight: '600' }}>
                        {product.image && <img src={product.image} alt={product.name} style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }} />}
                        {product.name}
                      </td>
                      <td style={{ padding: '12px', color: '#475569' }}>{product.category}</td>
                      <td style={{ padding: '12px', fontWeight: '700', color: '#16a34a' }}>AED {product.price}</td>
                      <td style={{ padding: '12px', textAlign: 'right' }}>
                        <button onClick={() => handleEditClick(product)} style={{ border: 'none', background: '#f1f5f9', padding: '6px 10px', borderRadius: '6px', marginRight: '6px', cursor: 'pointer' }}><Edit size={16} color="#0284c7" /></button>
                        <button onClick={() => handleDeleteProduct(product.id)} style={{ border: 'none', background: '#fef2f2', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer' }}><Trash2 size={16} color="#dc2626" /></button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="5" style={{ textAlign: 'center', padding: '24px', color: '#94a3b8' }}>No products found. Add products using the green button above.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 2: CUSTOMER ORDERS MANAGEMENT */}
        {activeTab === 'orders' && (
          <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '16px' }}>Recent Customer Orders</h2>
            
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontSize: '13px' }}>
                  <th style={{ padding: '12px' }}>Order ID</th>
                  <th style={{ padding: '12px' }}>Customer Info</th>
                  <th style={{ padding: '12px' }}>Items</th>
                  <th style={{ padding: '12px' }}>Total Price</th>
                  <th style={{ padding: '12px' }}>Status</th>
                  <th style={{ padding: '12px', textAlign: 'right' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.length > 0 ? (
                  orders.map(order => (
                    <tr key={order.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                      <td style={{ padding: '12px', fontWeight: '600' }}>#{order.id}</td>
                      <td style={{ padding: '12px' }}>
                        <div style={{ fontWeight: '600' }}>{order.customerName || 'Guest User'}</div>
                        <div style={{ fontSize: '12px', color: '#64748b' }}>{order.phone || 'No Phone'} | {order.address || 'No Address'}</div>
                      </td>
                      <td style={{ padding: '12px', fontSize: '13px' }}>
                        {order.items ? order.items.map(item => `${item.name} (x${item.quantity || 1})`).join(', ') : 'No Items'}
                      </td>
                      <td style={{ padding: '12px', fontWeight: '700', color: '#16a34a' }}>AED {order.total || order.price || 0}</td>
                      <td style={{ padding: '12px' }}>
                        <select 
                          value={order.status || 'Pending'} 
                          onChange={(e) => handleOrderStatusChange(order.id, e.target.value)}
                          style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: order.status === 'Delivered' ? '#dcfce7' : '#fef3c7', fontWeight: '600' }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td style={{ padding: '12px', textAlign: 'right' }}>
                        <button 
                          onClick={() => handleDeleteOrder(order.id)} 
                          title="Delete Order"
                          style={{ border: 'none', background: '#fef2f2', padding: '6px 10px', borderRadius: '6px', cursor: 'pointer' }}
                        >
                          <Trash2 size={16} color="#dc2626" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="6" style={{ textAlign: 'center', padding: '24px', color: '#94a3b8' }}>No customer orders received yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: ADMIN ACCESS MANAGEMENT */}
        {activeTab === 'access' && (
          <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', border: '1px solid #e2e8f0', maxWidth: '600px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Grant Admin Access</h2>
            <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>Add Gmail accounts here that should have complete permission to open this Admin Panel.</p>

            <form onSubmit={handleAddAdmin} style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <input 
                type="email" 
                placeholder="Enter user gmail (e.g., helper@gmail.com)" 
                value={newAdminInput}
                onChange={(e) => setNewAdminInput(e.target.value)}
                required
                style={{ flex: 1, padding: '10px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}
              />
              <button type="submit" style={{ backgroundColor: '#0f172a', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer' }}>Grant Access</button>
            </form>

            <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#334155', marginBottom: '12px' }}>Current Allowed Admins:</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {adminEmails.map(email => (
                <div key={email} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <span style={{ fontWeight: '500', color: '#0f172a' }}>{email}</span>
                  {email !== 'jkbrostrading@gmail.com' && (
                    <button onClick={() => handleRemoveAdmin(email)} style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>Revoke Access</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* ADD / EDIT PRODUCT MODAL */}
      {isModalOpen && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1100 }}>
          <div style={{ backgroundColor: '#fff', padding: '32px', borderRadius: '16px', width: '100%', maxWidth: '500px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ margin: 0, fontSize: '20px', fontWeight: '700' }}>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <form onSubmit={handleSaveProduct} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Product Name</label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px' }} />
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Category</label>
                <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px' }}>
                  {categories && categories.map(c => {
                    const catName = typeof c === 'object' ? c.name : c;
                    return <option key={catName} value={catName}>{catName}</option>;
                  })}
                </select>
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Price (AED)</label>
                <input type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px' }} />
              </div>

              <div>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Image URL</label>
                <input type="text" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} placeholder="https://..." style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px' }} />
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" style={{ flex: 1, padding: '10px', borderRadius: '8px', border: 'none', background: '#16a34a', color: '#fff', fontWeight: '600', cursor: 'pointer' }}>Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}