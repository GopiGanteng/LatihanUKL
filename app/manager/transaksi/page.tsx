"use client";
import { useState } from "react";

export default function TransaksiPage() {
  const [presensi, setPresensi] = useState([
    {
      id: 1,
      tanggal: "2025-11-03",
      nama: "Zaky",
      kelas: "XI RPL 5",
      jamMasuk: "07:12",
      status: "Hadir",
    },
    {
      id: 2,
      tanggal: "2025-11-03",
      nama: "Kevin",
      kelas: "XI RPL 5",
      jamMasuk: "07:25",
      status: "Izin",
    },
    {
      id: 3,
      tanggal: "2025-11-02",
      nama: "Dewa",
      kelas: "XI RPL 5",
      jamMasuk: "07:15",
      status: "Hadir",
    },
    {
      id: 4,
      tanggal: "2025-11-02",
      nama: "Bahtiar",
      kelas: "XI RPL 5",
      jamMasuk: "-",
      status: "Alpha",
    },
  ]);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Riwayat Presensi</h1>

      {/* Filter tanggal (dummy, nanti bisa pakai state) */}
      <div className="flex justify-between items-center mb-4">
        <input
          type="date"
          className="border rounded-md px-3 py-2"
          placeholder="Filter tanggal"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          Filter
        </button>
      </div>

      {/* Tabel presensi */}
      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left">Tanggal</th>
              <th className="p-3 text-left">Nama</th>
              <th className="p-3 text-left">Kelas</th>
              <th className="p-3 text-left">Jam Masuk</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {presensi.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.tanggal}</td>
                <td className="p-3">{item.nama}</td>
                <td className="p-3">{item.kelas}</td>
                <td className="p-3">{item.jamMasuk}</td>
                <td
                  className={`p-3 font-medium ${
                    item.status === "Hadir"
                      ? "text-green-600"
                      : item.status === "Izin"
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}
                >
                  {item.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
