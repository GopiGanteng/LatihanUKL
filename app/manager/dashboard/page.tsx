"use client";
import { ReactNode, useState } from "react";

export default function DashboardPage() {
    const [tanggal, setTanggal] = useState("2025-11-03"); 
    const [data, setData] = useState({
        Siswa: 36,
        hadirHariini: 28,
        Izin: 4,
        sakit: 2,
        alpha: 2,
    });
    
    const [Presensi, setPresensi] = useState([
        { nama: "Zaky", Kelas: "XI RPL 5", waktu: "05:40", status: "Hadir" },
        { nama: "Dewa", Kelas: "XI RPL 5", waktu: "-", status: "Izin" },
        { nama: "Kevin", Kelas: "XI RPL 5", waktu: "-", status: "Sakit" },
        { nama: "Bahtiar", Kelas: "XI RPL 5", waktu: "06:10", status: "Hadir" },
    ]);

    const handleTanggalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTanggal(e.target.value);

    return (<div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Dashboard Presensi</h1>

        {/* Input tanggal */}
        <div className="flex items-center space-x-2">
          <label className="text-sm text-gray-600">Tanggal:</label>
          <input
            type="date"
            value={tanggal}
            onChange={handleTanggalChange}
            className="border rounded-md px-3 py-2"
          />
        </div>
      </div>
    </div>
    )
    };
    
      

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-black text-center">Dashboard Presensi</h1>

        {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 "></div>
                <div className="bg-blue-400 p-5 rounded-lg shadow-2xl text-center">
                    <p className="text-white font-sans"> Siswa</p>
                    <p className="text-3xl font-bold text-white">{data.Siswa}</p>
            </div>
            <div className="bg-blue-400 p-5 rounded-xl shadow-2xl text-center">
                    <p className="text-white font-sans">Hadir Hari Ini</p>
                    <p className="text-3xl font-bold text-white">{data.hadirHariini}</p>
             </div>
             <div className="bg-blue-400 p-5 rounded-xl shadow-2xl text-center">
                    <p className="text-white font-sans">Izin</p>
            <p className="text-3xl font-bold text-white">{data.Izin}</p>
            </div>
            <div className="bg-blue-400 p-5 rounded-xl shadow-2xl text-center">
                    <p className="text-white font-sans">Alpha</p>
                    <p className="text-3xl font-bold text-white">{data.alpha}</p>
            </div>

            {/* Presensi terbaru */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-lg font-semibold mb-4 text-black">Presensi</h2>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left text-black">Nama</th>
              <th className="p-3 text-left text-black">Kelas</th>
              <th className="p-3 text-left text-black">Waktu</th>
              <th className="p-3 text-left text-black">Status</th>
            </tr>
          </thead>
          <tbody>
            {Presensi.map((item, i) => (
              <tr key={i} className="border-b hover:bg-gray-50">
                <td className="p-3 text-black">{item.nama}</td>
                <td className="p-3 text-black">{item.Kelas}</td>
                <td className="p-3 text-black">{item.waktu}</td>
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