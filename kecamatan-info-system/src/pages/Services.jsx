import React from 'react';

const Services = () => {
  const servicesList = [
    {
      id: 1,
      title: "Pelayanan Administrasi Kependudukan",
      description: "Mengurus berbagai dokumen kependudukan seperti KTP, Kartu Keluarga, Akta Kelahiran, dan Akta Kematian. Proses cepat dan persyaratan jelas.",
      icon: "fas fa-users",
      details: [
        "Penerbitan KTP Elektronik",
        "Perubahan Data Kartu Keluarga",
        "Pencatatan Akta Kelahiran",
        "Pencatatan Akta Kematian",
        "Surat Pindah Datang"
      ]
    },
    {
      id: 2,
      title: "Pelayanan Perizinan dan Non-Perizinan",
      description: "Memfasilitasi pengajuan berbagai jenis izin usaha dan non-izin yang diperlukan oleh masyarakat dan pelaku usaha.",
      icon: "fas fa-file-alt",
      details: [
        "Izin Usaha Mikro Kecil (IUMK)",
        "Surat Keterangan Usaha (SKU)",
        "Izin Mendirikan Bangunan (IMB) skala kecil",
        "Surat Izin Praktik (SIP) Bidan/Perawat",
        "Surat Keterangan Domisili Usaha"
      ]
    },
    {
      id: 3,
      title: "Pelayanan Sosial dan Pemberdayaan Masyarakat",
      description: "Program-program untuk meningkatkan kesejahteraan sosial dan memberdayakan masyarakat melalui pelatihan dan bantuan.",
      icon: "fas fa-hand-holding-heart",
      details: [
        "Program Bantuan Sosial",
        "Pelatihan Keterampilan UMKM",
        "Penyuluhan Kesehatan Masyarakat",
        "Pendampingan Kelompok Tani",
        "Program Lingkungan Bersih"
      ]
    },
    {
      id: 4,
      title: "Informasi Pembangunan dan Infrastruktur",
      description: "Menyediakan data dan informasi terkini mengenai proyek pembangunan, rencana tata ruang, dan infrastruktur di wilayah kecamatan.",
      icon: "fas fa-building",
      details: [
        "Data Proyek Pembangunan Jalan",
        "Informasi Rencana Tata Ruang Wilayah",
        "Laporan Progres Pembangunan Fasilitas Umum",
        "Peta Infrastruktur Kecamatan",
        "Pengaduan Kerusakan Infrastruktur"
      ]
    },
    {
      id: 5,
      title: "Pengaduan Masyarakat",
      description: "Saluran resmi bagi masyarakat untuk menyampaikan keluhan, saran, dan masukan terkait pelayanan publik dan kinerja pemerintah kecamatan.",
      icon: "fas fa-comments",
      details: [
        "Formulir Pengaduan Online",
        "Status Tindak Lanjut Pengaduan",
        "FAQ Pengaduan",
        "Kontak Pusat Pengaduan",
        "Kebijakan Privasi Pengaduan"
      ]
    },
    {
      id: 6,
      title: "Data Statistik Kecamatan",
      description: "Menyajikan data statistik demografi, ekonomi, pendidikan, dan kesehatan sebagai dasar perencanaan pembangunan.",
      icon: "fas fa-chart-bar",
      details: [
        "Data Demografi Penduduk",
        "Statistik Ekonomi Lokal",
        "Data Pendidikan dan Kesehatan",
        "Indeks Pembangunan Manusia (IPM)",
        "Laporan Tahunan Statistik"
      ]
    }
  ];

  return (
    <div className="container mx-auto p-4">
      <section className="my-8">
        <h2 className="text-4xl font-bold text-blue-700 mb-4 text-center">Layanan Kami</h2>
        <p className="text-lg text-gray-700 text-center mb-8">
          Kami berkomitmen untuk menyediakan berbagai layanan publik yang mudah diakses, transparan, dan efisien bagi seluruh warga kecamatan.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map(service => (
            <div key={service.id} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <div className="text-center mb-4">
                <i className={`${service.icon} text-5xl text-blue-500`}></i>
              </div>
              <h3 className="text-2xl font-bold text-blue-600 mb-3 text-center">{service.title}</h3>
              <p className="text-gray-700 mb-4 flex-grow">{service.description}</p>
              <div className="mt-auto">
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Detail Layanan:</h4>
                <ul className="list-disc list-inside text-gray-600">
                  {service.details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="my-12 bg-blue-100 p-8 rounded-lg shadow-inner text-center">
        <h3 className="text-3xl font-semibold text-blue-700 mb-4">Butuh Bantuan Lebih Lanjut?</h3>
        <p className="text-xl text-gray-800 mb-6">
          Tim kami siap membantu Anda. Jangan ragu untuk menghubungi kami melalui kontak yang tersedia.
        </p>
        <a href="/kontak" className="bg-blue-600 text-white px-8 py-4 rounded-lg text-xl font-bold hover:bg-blue-700 transition-colors duration-300 inline-block">
          Hubungi Kami
        </a>
      </section>
    </div>
  );
};

export default Services;
