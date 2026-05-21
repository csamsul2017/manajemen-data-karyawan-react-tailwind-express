import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/karyawan';

function App() {
  const [karyawan, setKaryawan] = useState([]);
  const [formData, setFormData] = useState({ id: '', nik: '', nama: '', jabatan: '', email: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch Data
  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setKaryawan(response.data);
      setError('');
    } catch (err) {
      setError('Gagal mengambil data dari server');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Submit (Create / Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.nik || !formData.nama || !formData.jabatan || !formData.email) {
      setError('Semua field harus diisi!');
      return;
    }

    try {
      if (isEditing) {
        await axios.put(`${API_URL}/${formData.id}`, formData);
      } else {
        await axios.post(API_URL, formData);
      }
      setFormData({ id: '', nik: '', nama: '', jabatan: '', email: '' });
      setIsEditing(false);
      fetchData();
    } catch (err) {
      setError(err.response?.data?.error || 'Terjadi kesalahan saat menyimpan data');
      console.error(err);
    }
  };

  // Handle Edit Button
  const handleEdit = (data) => {
    setFormData(data);
    setIsEditing(true);
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Delete Button
  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus data ini?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchData();
      } catch (err) {
        setError('Gagal menghapus data');
        console.error(err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">Manajemen Data Karyawan</h1>
          <p className="text-gray-600 mt-2">Aplikasi CRUD menggunakan React, Express, dan Prisma</p>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
            <span className="block sm:inline">{error}</span>
            <button className="absolute top-0 bottom-0 right-0 px-4 py-3" onClick={() => setError('')}>
              <span className="text-red-500 font-bold">X</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-lg shadow-md p-6 h-fit">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              {isEditing ? 'Update Data Karyawan' : 'Tambah Karyawan Baru'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">NIK</label>
                <input
                  type="text"
                  name="nik"
                  value={formData.nik}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan NIK"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  name="nama"
                  value={formData.nama}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan Nama Lengkap"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Jabatan</label>
                <input
                  type="text"
                  name="jabatan"
                  value={formData.jabatan}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan Jabatan"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan Email"
                />
              </div>
              <div className="pt-2 flex gap-2">
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
                >
                  {isEditing ? 'Update Data' : 'Simpan Data'}
                </button>
                {isEditing && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setFormData({ id: '', nik: '', nama: '', jabatan: '', email: '' });
                    }}
                    className="w-full bg-gray-400 text-white py-2 px-4 rounded-md hover:bg-gray-500 transition duration-300"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Table Section */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-6 overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-700">Daftar Karyawan</h2>
              <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full border border-blue-200">
                Total: {karyawan.length} Data
              </span>
            </div>
            {loading ? (
              <div className="text-center py-8 text-gray-500">Memuat data...</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider border-b">
                      <th className="py-3 px-4">NIK</th>
                      <th className="py-3 px-4">Nama</th>
                      <th className="py-3 px-4">Jabatan</th>
                      <th className="py-3 px-4">Email</th>
                      <th className="py-3 px-4 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {karyawan.length > 0 ? (
                      karyawan.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50 transition duration-150">
                          <td className="py-3 px-4 text-sm text-gray-800">{item.nik}</td>
                          <td className="py-3 px-4 text-sm font-medium text-gray-800">{item.nama}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{item.jabatan}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{item.email}</td>
                          <td className="py-3 px-4 text-sm font-medium text-center space-x-2">
                            <button
                              onClick={() => handleEdit(item)}
                              className="text-blue-600 hover:text-blue-900 bg-blue-100 hover:bg-blue-200 px-3 py-1 rounded-md transition duration-200"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(item.id)}
                              className="text-red-600 hover:text-red-900 bg-red-100 hover:bg-red-200 px-3 py-1 rounded-md transition duration-200"
                            >
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="py-8 text-center text-gray-500">
                          Tidak ada data karyawan.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
