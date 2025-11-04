"use client";
import { useState } from "react";
import ManagerTemplate from "@/component/managerTemplate";


export default function UserPage() {
  const [siswa, setSiswa] = useState([
    { id: 1, nama: "Ahmad Fikri", nis: "1001", kelas: "X IPA 1", status: "Aktif" },
    { id: 2, nama: "Siti Aminah", nis: "1002", kelas: "X IPS 2", status: "Aktif" },
    { id: 3, nama: "Rina Agustin", nis: "1003", kelas: "XI IPA 1", status: "Nonaktif" },
    { id: 4, nama: "Dwi Santoso", nis: "1004", kelas: "XII IPS 1", status: "Aktif" },
  ]);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Data Siswa</h1>

      {/* Tombol tambah (belum berfungsi, nanti untuk modal form) */}
      <div className="flex justify-end mb-4">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
          + Tambah Siswa
        </button>
      </div>

      {/* Tabel data siswa */}
      <div className="bg-white p-6 rounded-xl shadow">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left">NIS</th>
              <th className="p-3 text-left">Nama</th>
              <th className="p-3 text-left">Kelas</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {siswa.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{item.nis}</td>
                <td className="p-3">{item.nama}</td>
                <td className="p-3">{item.kelas}</td>
                <td
                  className={`p-3 font-medium ${
                    item.status === "Aktif" ? "text-green-600" : "text-gray-500"
                  }`}
                >
                  {item.status}
                </td>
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
