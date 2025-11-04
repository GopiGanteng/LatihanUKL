"use client";
import { useState } from "react";

export default function MenuPage() {
  const [jadwal, setJadwal] = useState([
    { id: 1, hari: "Senin", mapel: "Produktif", guru: "Pak Abidin", jam: "07.00 - 08.30" },
    { id: 2, hari: "Senin", mapel: "Bahasa Inggris", guru: "Pak Andre", jam: "08.30 - 10.00" },
    { id: 3, hari: "Selasa", mapel: "AI", guru: "Pak Arif", jam: "07.00 - 08.30" },
    { id: 4, hari: "Rabu", mapel: "Matematika", guru: "Ibu Feni", jam: "09.00 - 10.30" },
  ]);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Jadwal Pelajaran</h1>

      {/* Tombol tambah jadwal */}
      <div className="flex justify-end mb-4">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          + Tambah Jadwal
        </button>
      </div>

      {/* Tabel jadwal */}
      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left">Hari</th>
              <th className="p-3 text-left">Mata Pelajaran</th>
              <th className="p-3 text-left">Guru</th>
              <th className="p-3 text-left">Jam</th>
              <th className="p-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {jadwal.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.hari}</td>
                <td className="p-3">{item.mapel}</td>
                <td className="p-3">{item.guru}</td>
                <td className="p-3">{item.jam}</td>
                <td className="p-3 text-center space-x-2">
                  <button className="text-blue-600 hover:underline">Edit</button>
                  <button className="text-red-600 hover:underline">Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
