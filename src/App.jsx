import React, { useState } from 'react';

// Data Mockup Awal (Array of Objects)
const INITIAL_DATA = [
  { id: "MNG-001", name: "Sistem Portal Layanan Cloud", category: "Software", stock: 14, status: "Aktif", date: "2026-05-10" },
  { id: "MNG-002", name: "Router Cisco ISR 4331 v2", category: "Hardware", stock: 5, status: "Aktif", date: "2026-05-12" },
  { id: "MNG-003", name: "Modul Pembelajaran Full-Stack Node.js", category: "E-Book", stock: 42, status: "Aktif", date: "2026-05-14" },
  { id: "MNG-004", name: "Docker Enterprise License", category: "Software", stock: 8, status: "Pending", date: "2026-05-15" },
  { id: "MNG-005", name: "Switch Catalyst 2960 Plus", category: "Hardware", stock: 3, status: "Non-Aktif", date: "2026-05-16" },
  { id: "MNG-006", name: "Panduan Arsitektur Database SQL", category: "E-Book", stock: 25, status: "Aktif", date: "2026-05-17" },
];

export default function App() {
  // State untuk Navigasi Tab (Overview, Catalog, Add Item)
  const [activeTab, setActiveTab] = useState('overview');
  
  // State untuk Manajemen Data
  const [items, setItems] = useState(INITIAL_DATA);
  
  // State untuk Pencarian dan Filter Kategori
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  
  // State untuk Mengontrol Drawer Menu Mobile
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // State untuk Form Input Data Baru
  const [newItem, setNewItem] = useState({ name: '', category: 'Software', stock: '', status: 'Aktif' });
  
  // State untuk Modal Detail Data
  const [selectedItemDetail, setSelectedItemDetail] = useState(null);

  // Handler Tambah Data Baru
  const handleAddItem = (e) => {
    e.preventDefault();
    if (!newItem.name || !newItem.stock) return alert('Mohon isi semua field!');
    
    const itemBaru = {
      id: `MNG-00${items.length + 1}`,
      name: newItem.name,
      category: newItem.category,
      stock: parseInt(newItem.stock),
      status: newItem.status,
      date: new Date().toISOString().split('T')[0]
    };

    setItems([itemBaru, ...items]);
    setNewItem({ name: '', category: 'Software', stock: '', status: 'Aktif' });
    setActiveTab('catalog'); // Otomatis pindah ke tab katalog setelah sukses menambah
  };

  // Filter Data Berdasarkan Search Bar dan Dropdown Kategori
  const filteredItems = items.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  // Hitung data ringkasan statistik secara dinamis
  const totalBarang = items.reduce((acc, curr) => acc + curr.stock, 0);
  const totalAsetAktif = items.filter(i => i.status === 'Aktif').length;
  const totalAsetPending = items.filter(i => i.status === 'Pending').length;

  return (
    <div className="flex h-screen bg-slate-50 text-slate-800 font-sans overflow-hidden">
      
      {/* ================= SIDEBAR (DESKTOP) ================= */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white p-5 justify-between transition-all duration-300">
        <div>
          <div className="flex items-center gap-3 px-2 py-4 border-b border-slate-800 mb-6">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </div>
            <span className="font-bold text-xl tracking-wider">NEXUS PORTAL</span>
          </div>
          
          <nav className="space-y-1">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'overview' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" /></svg>
              Overview Ringkasan
            </button>
            <button 
              onClick={() => setActiveTab('catalog')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'catalog' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
              Katalog & Data Aset
            </button>
            <button 
              onClick={() => setActiveTab('form')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${activeTab === 'form' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Tambah Data Baru
            </button>
          </nav>
        </div>
        
        <div className="bg-slate-800 p-4 rounded-xl text-center">
          <p className="text-xs text-slate-400">Login sebagai admin:</p>
          <p className="text-sm font-semibold text-indigo-400 mt-1">Mahasiswa Developer</p>
        </div>
      </aside>

      {/* ================= SIDEBAR DRAWER (MOBILE) ================= */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="relative flex flex-col w-64 bg-slate-900 text-white p-5 justify-between z-50 animate-slide-in">
            <div>
              <div className="flex items-center justify-between py-4 border-b border-slate-800 mb-6">
                <span className="font-bold text-lg tracking-wider text-indigo-400">NEXUS PORTAL</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400 hover:text-white">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <nav className="space-y-2">
                <button 
                  onClick={() => { setActiveTab('overview'); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm ${activeTab === 'overview' ? 'bg-indigo-600' : 'text-slate-400 hover:bg-slate-800'}`}
                >
                  Overview Ringkasan
                </button>
                <button 
                  onClick={() => { setActiveTab('catalog'); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm ${activeTab === 'catalog' ? 'bg-indigo-600' : 'text-slate-400 hover:bg-slate-800'}`}
                >
                  Katalog & Data Aset
                </button>
                <button 
                  onClick={() => { setActiveTab('form'); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm ${activeTab === 'form' ? 'bg-indigo-600' : 'text-slate-400 hover:bg-slate-800'}`}
                >
                  Tambah Data Baru
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* ================= MAIN CONTENT AREA ================= */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        
        {/* TOP NAVBAR */}
        <header className="bg-white border-b border-slate-200 shadow-xs px-6 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-slate-600 hover:text-slate-900 focus:outline-hidden">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 capitalize">{activeTab} Panel</h1>
              <p className="text-xs text-slate-500 hidden sm:block">Manajemen entitas frontend berbasis React & Tailwind CSS v4</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
              Sistem Online
            </span>
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs shadow-xs">
              M
            </div>
          </div>
        </header>

        {/* CONTAINER KONTEN UTAMA */}
        <main className="p-6 max-w-7xl w-full mx-auto space-y-6">
          
          {/* ================= TAB 1: OVERVIEW RINGKASAN ================= */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              {/* Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Total Stok Item Terdistribusi</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-1">{totalBarang} Pcs</h3>
                    <p className="text-xs text-emerald-600 font-semibold mt-2 flex items-center gap-1">
                      <span>↑ 12% bulan ini</span>
                    </p>
                  </div>
                  <div className="bg-blue-50 text-blue-600 p-4 rounded-xl">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Aset Berstatus Aktif</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-1">{totalAsetAktif} Entitas</h3>
                    <p className="text-xs text-slate-400 mt-2">Bisa diakses user umum</p>
                  </div>
                  <div className="bg-emerald-50 text-emerald-600 p-4 rounded-xl">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between sm:col-span-2 lg:col-span-1">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Menunggu Validasi (Pending)</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-1">{totalAsetPending} Item</h3>
                    <p className="text-xs text-amber-600 font-medium mt-2">Membutuhkan persetujuan superadmin</p>
                  </div>
                  <div className="bg-amber-50 text-amber-600 p-4 rounded-xl">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                </div>
              </div>

              {/* Tampilan Visual Grafik Sederhana & Informasi Tugas */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs lg:col-span-2">
                  <h4 className="text-md font-bold text-slate-900 mb-4">Grafik Sebaran Kategori Item</h4>
                  <div className="space-y-4 pt-2">
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Software</span>
                        <span>{items.filter(i=>i.category === 'Software').length} Items</span>
                      </div>
                      <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                        <div className="bg-indigo-600 h-full rounded-full" style={{width: `${(items.filter(i=>i.category === 'Software').length / items.length) * 100}%`}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>Hardware</span>
                        <span>{items.filter(i=>i.category === 'Hardware').length} Items</span>
                      </div>
                      <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{width: `${(items.filter(i=>i.category === 'Hardware').length / items.length) * 100}%`}}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs font-semibold mb-1">
                        <span>E-Book / Dokumen</span>
                        <span>{items.filter(i=>i.category === 'E-Book').length} Items</span>
                      </div>
                      <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                        <div className="bg-amber-500 h-full rounded-full" style={{width: `${(items.filter(i=>i.category === 'E-Book').length / items.length) * 100}%`}}></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-indigo-900 text-white p-6 rounded-2xl shadow-xs flex flex-col justify-between">
                  <div>
                    <h4 className="text-lg font-bold mb-2">Informasi Projek</h4>
                    <p className="text-xs text-indigo-200 leading-relaxed">
                      Sistem UI Dashboard ini dikembangkan dengan kerangka kerja React fungsional, memanfaatkan manajemen state lokal untuk manipulasi data katalog secara langsung di frontend.
                    </p>
                  </div>
                  <div className="mt-6 border-t border-indigo-800 pt-4">
                    <p className="text-xs text-indigo-300">Repository Pengumpulan:</p>
                    <p className="text-sm font-mono font-bold text-white mt-1">React-PDWF-Nim</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 2: KATALOG & DATA ASET ================= */}
          {activeTab === 'catalog' && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden animate-fade-in">
              
              {/* Filter & Toolbar Area */}
              <div className="p-5 border-b border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="relative w-full sm:w-72">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  </span>
                  <input 
                    type="text" 
                    placeholder="Cari ID atau nama aset..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-xl text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                  />
                </div>

                <div className="flex gap-2 w-full sm:w-auto justify-end">
                  {['Semua', 'Software', 'Hardware', 'E-Book'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${selectedCategory === cat ? 'bg-slate-900 text-white' : 'bg-white border border-slate-300 text-slate-600 hover:bg-slate-50'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Responsive Data Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider border-b border-slate-200">
                      <th className="px-6 py-4">ID Entitas</th>
                      <th className="px-6 py-4">Nama Barang / Aset</th>
                      <th className="px-6 py-4">Kategori</th>
                      <th className="px-6 py-4">Stok</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredItems.length > 0 ? (
                      filteredItems.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="px-6 py-4 font-mono text-xs font-semibold text-slate-600">{item.id}</td>
                          <td className="px-6 py-4 font-medium text-slate-900">{item.name}</td>
                          <td className="px-6 py-4">
                            <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-700">{item.category}</span>
                          </td>
                          <td className="px-6 py-4 text-slate-600">{item.stock} unit</td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                              item.status === 'Aktif' ? 'bg-emerald-50 text-emerald-700' :
                              item.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                            }`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button 
                              onClick={() => setSelectedItemDetail(item)}
                              className="text-indigo-600 hover:text-indigo-900 font-semibold text-xs inline-flex items-center gap-1 bg-indigo-50 px-2.5 py-1 rounded-md hover:bg-indigo-100"
                            >
                              Detail Inspeksi
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center py-10 text-slate-400 text-sm">
                          Tidak ada data yang cocok dengan kriteria pencarian Anda.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ================= TAB 3: FORM TAMBAH DATA BARU ================= */}
          {activeTab === 'form' && (
            <div className="max-w-xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 animate-fade-in">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900">Formulir Pendaftaran Entitas</h3>
                <p className="text-xs text-slate-500 mt-1">Gunakan form ini untuk menyisipkan baris objek baru ke dalam array state utama.</p>
              </div>

              <form onSubmit={handleAddItem} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">Nama Aset / Produk</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Contoh: Paket Server VPS Pro"
                    value={newItem.name}
                    onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">Kategori</label>
                    <select 
                      value={newItem.category}
                      onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                    >
                      <option value="Software">Software</option>
                      <option value="Hardware">Hardware</option>
                      <option value="E-Book">E-Book</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">Stok Awal</label>
                    <input 
                      type="number" 
                      required
                      min="1"
                      placeholder="Jumlah kuantitas"
                      value={newItem.stock}
                      onChange={(e) => setNewItem({...newItem, stock: e.target.value})}
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2">Status Awal</label>
                  <div className="flex gap-4 mt-1">
                    {['Aktif', 'Pending'].map((st) => (
                      <label key={st} className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                        <input 
                          type="radio" 
                          name="status" 
                          value={st} 
                          checked={newItem.status === st}
                          onChange={() => setNewItem({...newItem, status: st})}
                          className="w-4 h-4 text-indigo-600 focus:ring-indigo-500" 
                        />
                        {st}
                      </label>
                    ))}
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full mt-4 bg-indigo-600 text-white font-semibold text-sm py-3 rounded-xl hover:bg-indigo-700 transition-colors shadow-xs"
                >
                  Simpan ke Array State
                </button>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* ================= MODAL DETAI INTERAKTIF ================= */}
      {selectedItemDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl animate-scale-up">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h3 className="text-lg font-bold text-slate-900">Inspeksi Detail Data</h3>
              <button onClick={() => setSelectedItemDetail(null)} className="text-slate-400 hover:text-slate-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            
            <div className="mt-4 space-y-3">
              <div>
                <span className="text-xs font-semibold text-slate-400 block">ID Registrasi</span>
                <span className="text-sm font-mono font-bold bg-slate-100 px-2 py-0.5 rounded-sm text-slate-700">{selectedItemDetail.id}</span>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-400 block">Nama Entitas</span>
                <span className="text-sm font-semibold text-slate-900">{selectedItemDetail.name}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-xs font-semibold text-slate-400 block">Kategori</span>
                  <span className="text-sm font-medium text-slate-800">{selectedItemDetail.category}</span>
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-400 block">Jumlah Ketersediaan</span>
                  <span className="text-sm font-medium text-slate-800">{selectedItemDetail.stock} unit</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-xs font-semibold text-slate-400 block">Status Operasional</span>
                  <span className="text-sm font-semibold text-slate-800">{selectedItemDetail.status}</span>
                </div>
                <div>
                  <span className="text-xs font-semibold text-slate-400 block">Tanggal Input</span>
                  <span className="text-sm font-medium text-slate-600">{selectedItemDetail.date}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button 
                onClick={() => setSelectedItemDetail(null)}
                className="bg-slate-900 text-white text-xs font-semibold px-4 py-2 rounded-xl hover:bg-slate-800 transition-colors"
              >
                Tutup Jendela
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}