import React from 'react';

const Home = () => {
  return (
    <div className="container mx-auto p-4">
      <section className="text-center my-8">
        <h2 className="text-4xl font-bold text-blue-700 mb-4">Selamat Datang di Sistem Informasi Kecamatan</h2>
        <p className="text-lg text-gray-700">
          Portal informasi terpadu untuk segala kebutuhan administrasi dan layanan masyarakat di kecamatan kami.
        </p>
      </section>

      <section className="my-8">
        <h3 className="text-3xl font-semibold text-blue-600 mb-6 text-center">Layanan Unggulan</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
            <h4 className="text-xl font-bold text-blue-500 mb-2">Pelayanan KTP</h4>
            <p className="text-gray-600">Urus KTP dengan mudah dan cepat. Informasi persyaratan dan prosedur lengkap tersedia.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
            <h4 className="text-xl font-bold text-blue-500 mb-2">Surat Pengantar</h4>
            <p className="text-gray-600">Ajukan surat pengantar untuk berbagai keperluan administrasi Anda.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
            <h4 className="text-xl font-bold text-blue-500 mb-2">Informasi Pembangunan</h4>
            <p className="text-gray-600">Dapatkan informasi terbaru mengenai proyek pembangunan di wilayah kecamatan.</p>
          </div>
        </div>
      </section>

      <section className="my-8 bg-blue-50 p-6 rounded-lg shadow-inner">
        <h3 className="text-3xl font-semibold text-blue-600 mb-6 text-center">Berita Terbaru</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h4 className="text-xl font-bold text-gray-800 mb-2">Rapat Koordinasi Tingkat Kecamatan</h4>
            <p className="text-gray-600 text-sm mb-2">1 November 2025</p>
            <p className="text-gray-700">Rapat koordinasi rutin untuk membahas program kerja dan evaluasi kinerja perangkat kecamatan.</p>
            <a href="/berita" className="text-blue-500 hover:underline mt-2 inline-block">Baca Selengkapnya</a>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h4 className="text-xl font-bold text-gray-800 mb-2">Sosialisasi Program UMKM</h4>
            <p className="text-gray-600 text-sm mb-2">25 Oktober 2025</p>
            <p className="text-gray-700">Pemerintah kecamatan mengadakan sosialisasi untuk mendukung pengembangan UMKM lokal.</p>
            <a href="/berita" className="text-blue-500 hover:underline mt-2 inline-block">Baca Selengkapnya</a>
          </div>
        </div>
        <div className="text-center mt-6">
          <a href="/berita" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 inline-block">
            Lihat Semua Berita
          </a>
        </div>
      </section>

      <section className="my-8 text-center">
        <h3 className="text-3xl font-semibold text-blue-600 mb-6">Hubungi Kami</h3>
        <p className="text-lg text-gray-700 mb-4">
          Ada pertanyaan atau butuh bantuan? Jangan ragu untuk menghubungi kami.
        </p>
        <a href="/kontak" className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-700 transition-colors duration-300 inline-block">
          Kirim Pesan
        </a>
      </section>
    </div>
  );
};

export default Home;
