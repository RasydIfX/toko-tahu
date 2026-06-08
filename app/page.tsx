"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { addToCartStorage, getCart } from "@/lib/storage";

interface Product {
  id: number;
  name: string;
  price: string;
  stock: number;
  image: string;
  category: string;
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [cartCount, setCartCount] = useState(0);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(count);
  }, []);

  const addToCart = (product: Product) => {
    const newCount = addToCartStorage(product);
    setCartCount(newCount);
    setToastMessage(`${product.name} ditambahkan ke keranjang!`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const categories = ["Semua", "Tahu Basah", "Tahu Matang", "Tahu Goreng"];

  const products = [
    {
      id: 1,
      name: "Tahu Putih Organik",
      price: "Rp 12.000",
      stock: 15,
      image: "/tahu_putih.png",
      category: "Tahu Basah",
    },
    {
      id: 2,
      name: "Tahu Kuning Bandung",
      price: "Rp 15.000",
      stock: 8,
      image: "/tahu_kuning_bandung.png",
      category: "Tahu Basah",
    },
    {
      id: 3,
      name: "Tahu Sumedang Matang",
      price: "Rp 20.000",
      stock: 20,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400", // Placeholder
      category: "Tahu Matang",
    },
    {
      id: 4,
      name: "Tahu Bakso Sapi",
      price: "Rp 25.000",
      stock: 12,
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=400", // Placeholder
      category: "Tahu Matang",
    },
  ];

  const filteredProducts = activeCategory === "Semua" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="mobile-container">
      {/* Toast Notification */}
      {showToast && (
        <div className="toast-notification">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          {toastMessage}
        </div>
      )}
      {/* Header */}
      <header>
        <div className="menu-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </div>
        <div className="brand-name">TahuFresh</div>
        <div className="cart-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </div>
      </header>

      {/* Hero Section */}
      <div className="hero-section">
        <h1 className="greeting">Halo, Mau Masak Tahu Apa Hari Ini?</h1>
        <div className="search-container">
          <span className="search-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </span>
          <input type="text" className="search-input" placeholder="Cari tahu favoritmu..." />
        </div>
      </div>

      {/* Promo Banner */}
      <div className="promo-banner">
        <div className="promo-content">
          <h3>Jaminan Kualitas</h3>
          <p>Garansi Tahu Segar: Diproduksi Jam 05.00 Pagi!</p>
        </div>
        <div className="promo-badge">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{opacity: 0.8}}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"></path></svg>
        </div>
      </div>

      {/* Categories */}
      <div className="category-list">
        {categories.map((cat) => (
          <div 
            key={cat} 
            className={`category-item ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </div>
        ))}
      </div>

      {/* Products Grid */}
      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image-container" style={{ position: 'relative', height: '140px', width: '100%' }}>
              <Image 
                src={product.image} 
                alt={product.name} 
                fill 
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className="product-info">
              <h4 className="product-name">{product.name}</h4>
              <p className="product-price">{product.price}</p>
              <div className="product-stock">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>
                Stock: {product.stock}
              </div>
              <button 
                className="add-btn"
                onClick={() => addToCart(product)}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                + Keranjang
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Nav */}
      <nav className="bottom-nav">
        <Link href="/" className="nav-item active">
          <div className="nav-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          </div>
          <span>Beranda</span>
        </Link>
        <Link href="/cart" className="nav-item">
          <div className="nav-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
          </div>
          <span>Pesanan</span>
        </Link>
        <Link href="#" className="nav-item">
          <div className="nav-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
          </div>
          <span>Promo</span>
        </Link>
        <Link href="/profile" className="nav-item">
          <div className="nav-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          </div>
          <span>Profil</span>
        </Link>
      </nav>
    </div>
  );
}
