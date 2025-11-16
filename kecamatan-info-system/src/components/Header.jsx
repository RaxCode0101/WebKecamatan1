import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-blue-600 p-4 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">Sistem Informasi Kecamatan</h1>
        <nav>
          <ul className="flex space-x-4">
            <li><Link to="/" className="hover:text-blue-200">Beranda</Link></li>
            <li><Link to="/profil" className="hover:text-blue-200">Profil</Link></li>
            <li><Link to="/layanan" className="hover:text-blue-200">Layanan</Link></li>
            <li><Link to="/berita" className="hover:text-blue-200">Berita</Link></li>
            <li><Link to="/kontak" className="hover:text-blue-200">Kontak</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
