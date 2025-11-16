import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, this would send the data to a server
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="container mx-auto p-4">
      <section className="my-8">
        <h2 className="text-4xl font-bold text-blue-700 mb-4 text-center">Hubungi Kami</h2>
        <p className="text-lg text-gray-700 text-center mb-8">
          Kami siap membantu Anda. Silakan hubungi kami melalui informasi di bawah ini atau kirim pesan.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-blue-600 mb-6">Informasi Kontak</h3>

            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <i className="fas fa-map-marker-alt text-blue-600"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Alamat</h4>
                  <p className="text-gray-600">
                    Jl. Raya Kecamatan No. 123<br />
                    Kecamatan Maju, Kabupaten Sejahtera<br />
                    Provinsi Harmoni, 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <i className="fas fa-phone text-blue-600"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Telepon</h4>
                  <p className="text-gray-600">(021) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <i className="fas fa-envelope text-blue-600"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Email</h4>
                  <p className="text-gray-600">info@kecamatan.go.id</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <i className="fas fa-clock text-blue-600"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Jam Kerja</h4>
                  <p className="text-gray-600">
                    Senin - Jumat: 08:00 - 16:00<br />
                    Sabtu: 08:00 - 12:00<br />
                    Minggu: Tutup
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="font-semibold text-gray-800 mb-4">Temukan Kami</h4>
              <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Peta Lokasi Kecamatan</p>
                {/* In a real application, you would embed a Google Maps iframe here */}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold text-blue-600 mb-6">Kirim Pesan</h3>

            {submitted && (
              <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
                Terima kasih! Pesan Anda telah dikirim. Kami akan segera menghubungi Anda.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan nama lengkap Anda"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan alamat email Anda"
                />
              </div>

              <div className="mb-4">
                <label htmlFor="subject" className="block text-gray-700 font-semibold mb-2">Subjek</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Subjek pesan"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">Pesan</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors duration-300"
              >
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="my-12 bg-blue-50 p-8 rounded-lg shadow-inner">
        <h3 className="text-3xl font-semibold text-blue-700 mb-6 text-center">Pertanyaan Umum</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h4 className="font-semibold text-gray-800 mb-2">Bagaimana cara mengajukan surat pengantar?</h4>
            <p className="text-gray-600">Datang langsung ke kantor kecamatan dengan membawa persyaratan yang diperlukan. Tim kami akan membantu proses pengajuannya.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h4 className="font-semibold text-gray-800 mb-2">Apakah ada layanan online?</h4>
            <p className="text-gray-600">Saat ini beberapa layanan sudah tersedia secara online. Kunjungi halaman Layanan untuk informasi lebih detail.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h4 className="font-semibold text-gray-800 mb-2">Berapa lama proses pembuatan KTP?</h4>
            <p className="text-gray-600">Proses pembuatan KTP biasanya memakan waktu 7-14 hari kerja tergantung kelengkapan berkas.</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h4 className="font-semibold text-gray-800 mb-2">Bagaimana cara mengadukan pelayanan?</h4>
            <p className="text-gray-600">Anda dapat mengirim pengaduan melalui formulir di atas atau datang langsung ke kantor kecamatan.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
