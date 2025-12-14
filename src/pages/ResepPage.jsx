import { useEffect, useState } from "react";
import axios from "axios";

export default function ResepPage() {
  const [reseps, setReseps] = useState([]);
  const [form, setForm] = useState({
    nama_resep: "",
    deskripsi: "",
    bahan: "",
    langkah: "",
    kategori: "",
    waktu_masak: "",
  });
  const [editId, setEditId] = useState(null);
  const [selectedResep, setSelectedResep] = useState(null);

  const fetchData = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/resep");
      setReseps(res.data);
    } catch (err) {
      console.error("Error fetch data:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://127.0.0.1:8000/api/resep/${editId}`, form);
      } else {
        await axios.post("http://127.0.0.1:8000/api/resep", form);
      }
      setForm({
        nama_resep: "",
        deskripsi: "",
        bahan: "",
        langkah: "",
        kategori: "",
        waktu_masak: "",
      });
      setEditId(null);
      fetchData();
    } catch (err) {
      console.error("Error submit resep:", err);
      alert("Gagal menambahkan resep");
    }
  };

  const handleEdit = (resep) => {
    setForm(resep);
    setEditId(resep.id);
  };

  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus resep ini?")) return;
    try {
      await axios.delete(`http://127.0.0.1:8000/api/resep/${id}`);
      if (selectedResep?.id === id) setSelectedResep(null);
      fetchData();
    } catch (err) {
      console.error("Error delete resep:", err);
    }
  };

  return (
    <div className="container-fluid mt-4">
      <h2 className="mb-4 text-center">📘 Manajemen Resep</h2>

      {/* FORM */}
      <div className="card mb-4">
        <div className="card-body">
          <h4>{editId ? "Edit Resep" : "Tambah Resep"}</h4>
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label>Nama Resep</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.nama_resep}
                  onChange={(e) => setForm({ ...form, nama_resep: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-6 mb-3">
                <label>Kategori</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.kategori}
                  onChange={(e) => setForm({ ...form, kategori: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="mb-3">
              <label>Deskripsi</label>
              <textarea
                className="form-control"
                value={form.deskripsi}
                onChange={(e) => setForm({ ...form, deskripsi: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <label>Bahan</label>
              <textarea
                className="form-control"
                value={form.bahan}
                onChange={(e) => setForm({ ...form, bahan: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <label>Langkah</label>
              <textarea
                className="form-control"
                value={form.langkah}
                onChange={(e) => setForm({ ...form, langkah: e.target.value })}
                required
              />
            </div>
            <div className="mb-3">
              <label>Waktu Masak</label>
              <input
                type="text"
                className="form-control"
                value={form.waktu_masak}
                onChange={(e) => setForm({ ...form, waktu_masak: e.target.value })}
                required
              />
            </div>

            <button className="btn btn-primary" type="submit">
              {editId ? "Update" : "Tambah"}
            </button>
            {editId && (
              <button
                type="button"
                className="btn btn-secondary ms-2"
                onClick={() => {
                  setEditId(null);
                  setForm({
                    nama_resep: "",
                    deskripsi: "",
                    bahan: "",
                    langkah: "",
                    kategori: "",
                    waktu_masak: "",
                  });
                }}
              >
                Batal
              </button>
            )}
          </form>
        </div>
      </div>

      {/* TABLE */}
      <div className="card mb-4">
        <div className="card-body table-responsive">
          <table className="table table-bordered table-striped table-hover w-100">
            <thead>
              <tr>
                <th>Nama</th>
                <th>Kategori</th>
                <th>Waktu Masak</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {reseps.map((r) => (
                <tr key={r.id}>
                  <td>{r.nama_resep}</td>
                  <td>{r.kategori}</td>
                  <td>{r.waktu_masak}</td>
                  <td>
                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(r)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-info btn-sm me-2"
                      onClick={() => setSelectedResep(r)}
                    >
                      Lihat
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(r.id)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
              {reseps.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center">
                    Belum ada data resep
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DETAIL RESEP */}
      {selectedResep && (
        <div className="card mb-4">
          <div className="card-body">
            <h4>{selectedResep.nama_resep}</h4>
            <p><strong>Kategori:</strong> {selectedResep.kategori}</p>
            <p><strong>Waktu Masak:</strong> {selectedResep.waktu_masak}</p>
            <p><strong>Deskripsi:</strong> {selectedResep.deskripsi}</p>
            <p><strong>Bahan:</strong></p>
            <ul>
              {selectedResep.bahan.split("\n").map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            <p><strong>Langkah:</strong></p>
            <ol>
              {selectedResep.langkah.split("\n").map((l, i) => (
                <li key={i}>{l}</li>
              ))}
            </ol>
            <button
              className="btn btn-secondary"
              onClick={() => setSelectedResep(null)}
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
