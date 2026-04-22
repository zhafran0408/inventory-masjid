import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem } from './store'; 

function App() {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');

  
  const items = useSelector((state) => state.inventory.items);
  const dispatch = useDispatch();

 
  const handleAdd = (e) => {
    e.preventDefault();
    if (name.trim() && quantity > 0) {
      dispatch(addItem({ 
        name, 
        quantity: parseInt(quantity) 
      }));
      
      setName('');
      setQuantity('');
    } else {
      alert("Mohon isi nama barang dan kuantitas yang valid!");
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ color: '#2c3e50' }}> Inventory Masjid</h1>
        <p style={{ color: '#7f8c8d' }}>Manajemen pendataan barang masuk</p>
      </header>

     
      <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginTop: 0 }}>Tambah Barang</h3>
        <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input 
            type="text" 
            placeholder="Nama Barang (misal: Sajadah)" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            style={{ padding: '10px', flex: '2', borderRadius: '4px', border: '1px solid #ddd' }}
          />
          <input 
            type="number" 
            placeholder="Jumlah" 
            value={quantity} 
            onChange={(e) => setQuantity(e.target.value)}
            style={{ padding: '10px', flex: '1', borderRadius: '4px', border: '1px solid #ddd' }}
          />
          <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            Simpan Barang
          </button>
        </form>
      </div>

     
      <div>
        <h3>Daftar Inventaris Saat Ini</h3>
        {items.length === 0 ? (
          <p style={{ fontStyle: 'italic', color: '#95a5a6' }}>Belum ada data barang tersedia.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ backgroundColor: '#2c3e50', color: 'white' }}>
                <th style={{ padding: '12px', textAlign: 'left' }}>Nama Barang</th>
                <th style={{ padding: '12px', textAlign: 'center' }}>Kuantitas</th>
                <th style={{ padding: '12px', textAlign: 'center' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={index} style={{ borderBottom: '1px solid #ddd' }}>
                  <td style={{ padding: '12px' }}>{item.name}</td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>{item.quantity}</td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>
                    <button 
                      onClick={() => dispatch(removeItem(index))}
                      style={{ padding: '6px 12px', backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;
