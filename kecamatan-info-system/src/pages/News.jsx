import React, { useState, useEffect } from 'react';

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch news
    const fetchNews = async () => {
      try {
        // In a real application, this would be an API call
        const mockNews = [
          {
            id: 1,
            title: "Rapat Koordinasi Tingkat Kecamatan",
            date: "1 November 2025",
            excerpt: "Rapat koordinasi rutin untuk membahas program kerja dan evaluasi kinerja perangkat kecamatan.",
            content: "Rapat koordinasi rutin untuk membahas program kerja dan evaluasi kinerja perangkat kecamatan. Hadir dalam rapat tersebut Camat beserta seluruh kepala seksi dan staf pelaksana. Agenda utama meliputi pembahasan program pembangunan infrastruktur jalan desa, peningkatan pelayanan kesehatan, dan pengembangan UMKM lokal.",
            image: "https://via.placeholder.com/400x250?text=Rapat+Koordinasi",
            category: "Pemerintahan"
          },
          {
            id: 2,
            title: "Sosialisasi Program UMKM",
            date: "25 Oktober 2025",
            excerpt: "Pemerintah kecamatan mengadakan sosialisasi untuk mendukung pengembangan UMKM lokal.",
            content: "Pemerintah kecamatan mengadakan sosialisasi untuk mendukung pengembangan UMKM lokal. Acara dihadiri oleh puluhan pelaku usaha mikro dan kecil di wilayah kecamatan. Sosialisasi mencakup informasi tentang akses permodalan, pelatihan keterampilan, dan pemasaran produk.",
            image: "https://via.placeholder.com/400x250?text=Sosialisasi+UMKM",
            category: "Ekonomi"
          },
          {
            id: 3,
            title: "Peluncuran Program Vaksinasi Massal",
            date: "15 Oktober 2025",
            excerpt: "Program vaksinasi massal untuk meningkatkan imunitas masyarakat terhadap berbagai penyakit.",
            content: "Program vaksinasi massal untuk meningkatkan imunitas masyarakat terhadap berbagai penyakit. Program ini bekerja sama dengan Dinas Kesehatan Kabupaten dan Puskesmas setempat. Vaksinasi mencakup vaksin COVID-19, Hepatitis, dan vaksin lainnya yang direkomendasikan oleh Kemenkes.",
            image: "https://via.placeholder.com/400x250?text=Vaksinasi+Massal",
            category: "Kesehatan"
          },
          {
            id: 4,
            title: "Pembangunan Jalan Desa Maju",
            date: "5 Oktober 2025",
            excerpt: "Proyek pembangunan jalan desa dengan anggaran dari APBD Kabupaten.",
            content: "Proyek pembangunan jalan desa dengan anggaran dari APBD Kabupaten. Jalan sepanjang 2 km ini menghubungkan Desa Maju dengan pusat kecamatan. Pembangunan menggunakan material berkualitas tinggi dan melibatkan tenaga kerja lokal.",
            image: "https://via.placeholder.com/400x250?text=Pembangunan+Jalan",
            category: "Infrastruktur"
          },
          {
            id: 5,
            title: "Festival Budaya Lokal",
            date: "20 September 2025",
            excerpt: "Festival budaya lokal menampilkan berbagai kesenian dan kuliner khas daerah.",
            content: "Festival budaya lokal menampilkan berbagai kesenian dan kuliner khas daerah. Acara ini diadakan di alun-alun kecamatan dan dihadiri oleh ribuan pengunjung. Berbagai pertunjukan seni, lomba kuliner, dan bazaar UMKM menjadi daya tarik utama festival.",
            image: "https://via.placeholder.com/400x250?text=Festival+Budaya",
            category: "Budaya"
          },
          {
            id: 6,
            title: "Penanaman Pohon Serentak",
            date: "10 September 2025",
            excerpt: "Kegiatan penanaman pohon serentak untuk meningkatkan kualitas lingkungan.",
            content: "Kegiatan penanaman pohon serentak untuk meningkatkan kualitas lingkungan. Ribuan bibit pohon ditanam di berbagai titik strategis di wilayah kecamatan. Kegiatan ini melibatkan seluruh elemen masyarakat mulai dari siswa sekolah hingga tokoh masyarakat.",
            image: "https://via.placeholder.com/400x250?text=Penanaman+Pohon",
            category: "Lingkungan"
          }
        ];
        setNews(mockNews);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching news:', error);
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const [selectedNews, setSelectedNews] = useState(null);

  const openNewsDetail = (newsItem) => {
    setSelectedNews(newsItem);
  };

  const closeNewsDetail = () => {
    setSelectedNews(null);
  };

  if (loading) {
    return (
      <div className="container mx-auto p-4">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p className="mt-2 text-gray-600">Memuat berita...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <section className="my-8">
        <h2 className="text-4xl font-bold text-blue-700 mb-4 text-center">Berita Terbaru</h2>
        <p className="text-lg text-gray-700 text-center mb-8">
          Informasi terkini mengenai kegiatan, program, dan perkembangan di kecamatan kami.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map(item => (
            <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">{item.category}</span>
                  <span className="text-gray-500 text-sm">{item.date}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4">{item.excerpt}</p>
                <button
                  onClick={() => openNewsDetail(item)}
                  className="text-blue-600 hover:text-blue-800 font-semibold"
                >
                  Baca Selengkapnya →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* News Detail Modal */}
      {selectedNews && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-2 py-1 rounded">{selectedNews.category}</span>
                  <h3 className="text-2xl font-bold text-gray-800 mt-2">{selectedNews.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{selectedNews.date}</p>
                </div>
                <button
                  onClick={closeNewsDetail}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
              <img src={selectedNews.image} alt={selectedNews.title} className="w-full h-64 object-cover rounded-lg mb-4" />
              <p className="text-gray-700 leading-relaxed">{selectedNews.content}</p>
            </div>
          </div>
        </div>
      )}

      <section className="my-12 bg-blue-50 p-8 rounded-lg shadow-inner text-center">
        <h3 className="text-3xl font-semibold text-blue-700 mb-4">Langganan Berita</h3>
        <p className="text-xl text-gray-800 mb-6">
          Dapatkan berita terbaru langsung ke email Anda.
        </p>
        <div className="max-w-md mx-auto">
          <input
            type="email"
            placeholder="Masukkan email Anda"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
          />
          <button className="w-full bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300">
            Langganan
          </button>
        </div>
      </section>
    </div>
  );
};

export default News;
