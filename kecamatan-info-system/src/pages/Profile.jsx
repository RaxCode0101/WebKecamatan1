import React from 'react';

const Profile = () => {
  return (
    <div className="container mx-auto p-4">
      <section className="my-8">
        <h2 className="text-4xl font-bold text-blue-700 mb-4 text-center">Profil Kecamatan</h2>
        <p className="text-lg text-gray-700 text-center mb-8">
          Informasi lengkap mengenai sejarah, visi, misi, dan struktur organisasi kecamatan kami.
        </p>

        <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
          <h3 className="text-3xl font-semibold text-blue-600 mb-4">Sejarah Singkat</h3>
          <p className="text-gray-700 leading-relaxed">
            Kecamatan ini didirikan pada tahun 19XX sebagai bagian dari upaya pemerintah daerah untuk meningkatkan pelayanan publik dan efisiensi administrasi. Sejak awal berdirinya, kecamatan ini telah mengalami berbagai perkembangan signifikan, baik dari segi infrastruktur maupun sosial ekonomi. Wilayah ini dikenal dengan kekayaan budaya dan potensi alamnya yang melimpah, menjadikannya pusat pertumbuhan yang strategis di daerah.
            <br /><br />
            Pada awalnya, struktur pemerintahan kecamatan masih sangat sederhana, namun seiring berjalannya waktu dan tuntutan masyarakat, berbagai inovasi dan perbaikan terus dilakukan. Pembangunan jalan, fasilitas pendidikan, dan layanan kesehatan menjadi prioritas utama untuk meningkatkan kualitas hidup penduduk. Partisipasi aktif masyarakat dalam setiap program pembangunan juga menjadi kunci keberhasilan yang telah dicapai hingga saat ini.
          </p>
        </div>

        <div className="bg-blue-50 p-8 rounded-lg shadow-inner mb-8">
          <h3 className="text-3xl font-semibold text-blue-600 mb-4">Visi dan Misi</h3>
          <h4 className="text-2xl font-bold text-gray-800 mb-2">Visi:</h4>
          <p className="text-gray-700 leading-relaxed mb-4">
            "Mewujudkan Kecamatan yang Maju, Sejahtera, dan Berbudaya dengan Pelayanan Publik yang Prima."
          </p>
          <h4 className="text-2xl font-bold text-gray-800 mb-2">Misi:</h4>
          <ul className="list-disc list-inside text-gray-700 leading-relaxed">
            <li>Meningkatkan kualitas pelayanan publik yang transparan, akuntabel, dan responsif.</li>
            <li>Mengembangkan potensi ekonomi lokal melalui pemberdayaan UMKM dan sektor pariwisata.</li>
            <li>Membangun infrastruktur yang merata dan berkelanjutan untuk mendukung aktivitas masyarakat.</li>
            <li>Melestarikan nilai-nilai budaya lokal dan kearifan lokal sebagai identitas kecamatan.</li>
            <li>Menciptakan lingkungan yang aman, nyaman, dan bersih bagi seluruh warga.</li>
            <li>Mendorong partisipasi aktif masyarakat dalam setiap proses pembangunan.</li>
            <li>Meningkatkan kapasitas sumber daya manusia aparatur kecamatan.</li>
            <li>Mengoptimalkan pemanfaatan teknologi informasi dalam tata kelola pemerintahan.</li>
          </ul>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h3 className="text-3xl font-semibold text-blue-600 mb-4">Struktur Organisasi</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Struktur organisasi kecamatan kami dirancang untuk memastikan efisiensi dan efektivitas dalam menjalankan tugas dan fungsi pemerintahan. Berikut adalah bagan sederhana dari struktur organisasi:
          </p>
          <div className="flex justify-center">
            <img src="https://via.placeholder.com/600x300?text=Struktur+Organisasi" alt="Struktur Organisasi Kecamatan" className="max-w-full h-auto rounded-lg shadow-md" />
          </div>
          <ul className="list-disc list-inside text-gray-700 leading-relaxed mt-6">
            <li>Camat: Pimpinan tertinggi di tingkat kecamatan, bertanggung jawab atas seluruh operasional.</li>
            <li>Sekretaris Kecamatan: Membantu Camat dalam koordinasi administrasi dan keuangan.</li>
            <li>Kepala Seksi Pemerintahan: Mengurus urusan pemerintahan umum dan kependudukan.</li>
            <li>Kepala Seksi Kesejahteraan Sosial: Menangani program-program sosial dan pemberdayaan masyarakat.</li>
            <li>Kepala Seksi Pelayanan Umum: Bertanggung jawab atas pelayanan perizinan dan non-perizinan.</li>
            <li>Kepala Seksi Pembangunan: Mengawasi pelaksanaan proyek pembangunan dan infrastruktur.</li>
            <li>Staf Pelaksana: Mendukung tugas-tugas di masing-masing seksi.</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Profile;
