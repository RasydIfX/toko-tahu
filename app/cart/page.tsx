"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { getCart, saveCart, CartItem } from "@/lib/storage";

interface SuggestionItem {
  id: number;
  name: string;
  price: number;
  image: string;
}

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setCartItems(getCart());
    setIsLoaded(true);
  }, []);

  const suggestions: SuggestionItem[] = [
    {
      id: 10,
      name: "Tauco Cianjur",
      price: 8500,
      image: "/tauco_cianjur.png",
    },
    {
      id: 11,
      name: "Kecap Manis",
      price: 12000,
      image: "/kecap_manis.png",
    },
    {
      id: 12,
      name: "Cabai Rawit",
      price: 5000,
      image: "/cabai_rawit.png",
    },
  ];

  const formatPrice = (price: number) => {
    return `Rp ${price.toLocaleString("id-ID")}`;
  };

  const updateQuantity = (id: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="mobile-container">
      {/* Header */}
      <header className="cart-header">
        <Link href="/" className="cart-back-btn" aria-label="Kembali">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </Link>
        <h1 className="cart-title">Keranjang Belanja</h1>
        <div style={{ width: 22 }}></div>
      </header>

      {/* Cart Items */}
      <div className="cart-items-list">
        {cartItems.map((item) => (
          <div key={item.id} className="cart-item" id={`cart-item-${item.id}`}>
            <div className="cart-item-image-wrapper">
              <Image
                src={item.image}
                alt={item.name}
                width={72}
                height={72}
                className="cart-item-image"
              />
            </div>
            <div className="cart-item-details">
              <div className="cart-item-top-row">
                <div>
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">{formatPrice(item.price)}</p>
                </div>
                <button
                  className="cart-delete-btn"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Hapus ${item.name}`}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
              <div className="cart-quantity-control">
                <button
                  className="qty-btn"
                  onClick={() => updateQuantity(item.id, -1)}
                  aria-label="Kurangi"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </button>
                <span className="qty-value">{item.quantity}</span>
                <button
                  className="qty-btn qty-btn-plus"
                  onClick={() => updateQuantity(item.id, 1)}
                  aria-label="Tambah"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Suggestions Section */}
      <div className="cart-suggestions">
        <h2 className="suggestions-title">Sering Dibeli Bersama</h2>
        <div className="suggestions-scroll">
          {suggestions.map((item) => (
            <div key={item.id} className="suggestion-card" id={`suggestion-${item.id}`}>
              <div className="suggestion-img-wrapper">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={100}
                  height={100}
                  className="suggestion-img"
                />
              </div>
              <h4 className="suggestion-name">{item.name}</h4>
              <div className="suggestion-bottom">
                <span className="suggestion-price">{formatPrice(item.price)}</span>
                <button className="suggestion-add-btn" aria-label={`Tambah ${item.name}`}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Total Bar */}
      <div className="cart-total-bar">
        <div className="cart-total-info">
          <span className="cart-total-label">Total Sementara</span>
          <span className="cart-total-value">{formatPrice(total)}</span>
        </div>
      </div>

      {/* Bottom Nav */}
      <nav className="bottom-nav">
        <Link href="/" className="nav-item">
          <div className="nav-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          </div>
          <span>Beranda</span>
        </Link>
        <Link href="/cart" className="nav-item active">
          <div className="nav-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
          </div>
          <span>Pesanan</span>
        </Link>
        <a href="#" className="nav-item">
          <div className="nav-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
          </div>
          <span>Promo</span>
        </a>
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
