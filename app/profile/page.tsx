"use client";

import Image from "next/image";
import Link from "next/link";

export default function ProfilePage() {

  return (
    <div className="mobile-container">
      {/* Header */}
      <header className="profile-header">
        <div className="menu-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </div>
        <div className="brand-name">TahuFresh</div>
        <div style={{ width: 24 }}></div>
      </header>

      {/* Profile Card */}
      <div className="profile-card-section">
        <div className="profile-avatar-wrapper">
          <div className="profile-avatar-ring">
            <Image 
              src="/profile_avatar.png" 
              alt="Budi Santoso" 
              width={100}
              height={100}
              className="profile-avatar-img"
            />
          </div>
        </div>
        <h2 className="profile-name">Budi Santoso</h2>
        <span className="profile-badge">Pembeli Reguler (B2C)</span>
        <div className="profile-phone">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
          <span>0812-3456-7890</span>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="profile-stats-bar">
        <div className="stat-item">
          <div className="stat-icon-wrapper">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2ecc71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
          </div>
          <div className="stat-info">
            <span className="stat-label">Poin Fresh</span>
            <span className="stat-value">1,250 <small>Poin</small></span>
          </div>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <div className="stat-info stat-info-right">
            <span className="stat-label">Status Langganan</span>
            <span className="stat-value stat-active">Aktif</span>
            <span className="stat-sublabel">Senin & Kamis</span>
          </div>
        </div>
      </div>

      {/* Menu List */}
      <div className="profile-menu-list">
        <a href="#" className="profile-menu-item" id="menu-alamat">
          <div className="menu-item-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2ecc71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          </div>
          <div className="menu-item-content">
            <span className="menu-item-title">Daftar Alamat Saya</span>
            <span className="menu-item-subtitle">Jl. Melati No. 45, Jakarta Selatan</span>
          </div>
          <div className="menu-item-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b2bec3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </div>
        </a>

        <a href="#" className="profile-menu-item" id="menu-riwayat">
          <div className="menu-item-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2ecc71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          </div>
          <div className="menu-item-content">
            <span className="menu-item-title">Riwayat Transaksi</span>
          </div>
          <div className="menu-item-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b2bec3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </div>
        </a>

        <a href="#" className="profile-menu-item" id="menu-langganan">
          <div className="menu-item-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2ecc71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          </div>
          <div className="menu-item-content">
            <span className="menu-item-title">Kelola Langganan Rutin</span>
          </div>
          <div className="menu-item-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b2bec3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </div>
        </a>

        <a href="#" className="profile-menu-item" id="menu-pembayaran">
          <div className="menu-item-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2ecc71" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
          </div>
          <div className="menu-item-content">
            <span className="menu-item-title">Metode Pembayaran</span>
            <div className="payment-badges">
              <span className="payment-badge gopay">GOPAY</span>
              <span className="payment-badge dana">DANA</span>
            </div>
          </div>
          <div className="menu-item-arrow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b2bec3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </div>
        </a>
      </div>

      {/* Bottom Nav */}
      <nav className="bottom-nav">
        <Link href="/" className="nav-item">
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
        <a href="#" className="nav-item">
          <div className="nav-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>
          </div>
          <span>Promo</span>
        </a>
        <Link href="/profile" className="nav-item active">
          <div className="nav-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          </div>
          <span>Profil</span>
        </Link>
      </nav>
    </div>
  );
}
