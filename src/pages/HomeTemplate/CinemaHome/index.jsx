import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function CinemaHome({ cinemas }) {
    const navigate = useNavigate();
    // quản lý tab hệ thống rạp (logo) và tab cụm rạp
    const [activeHTR, setActiveHTR] = useState(0);
    const [activeCum, setActiveCum] = useState(0);

    if (!cinemas || cinemas.length === 0) return <div className="p-10 text-center">Đang tải lịch chiếu...</div>;

    const currentHTR = cinemas[activeHTR];
    const currentCum = currentHTR?.lstCumRap[activeCum];

    return (
        <div className="flex flex-col md:flex-row border border-gray-200 rounded-xl shadow-2xl bg-white overflow-hidden h-[700px]">

            <div className="w-full md:w-20 bg-gray-50 flex md:flex-col border-r border-gray-200">
                {cinemas.map((htr, index) => (
                    <button
                        key={htr.maHeThongRap}
                        onClick={() => { setActiveHTR(index); setActiveCum(0); }}
                        className={`p-4 transition-all border-b md:border-b-0 md:border-r-4 flex justify-center ${activeHTR === index ? "bg-white border-orange-500 opacity-100" : "opacity-40 hover:opacity-100 border-transparent"
                            }`}
                    >
                        <img src={htr.logo} className="w-12 h-12 min-w-[48px]" alt="logo" />
                    </button>
                ))}
            </div>

            <div className="w-full md:w-1/3 border-r border-gray-200 overflow-y-auto bg-white custom-scrollbar">
                {currentHTR?.lstCumRap.map((cum, index) => (
                    <div
                        key={cum.maCumRap}
                        onClick={() => setActiveCum(index)}
                        className={`p-4 border-b cursor-pointer transition-all ${activeCum === index ? "bg-orange-50" : "hover:bg-gray-50"
                            }`}
                    >
                        <h4 className={`font-bold uppercase text-sm ${activeCum === index ? "text-orange-600" : "text-green-700"}`}>
                            {cum.tenCumRap}
                        </h4>
                        <p className="text-gray-400 text-xs mt-1 truncate">{cum.diaChi}</p>
                        <span className="text-orange-400 text-[10px]">[Chi tiết]</span>
                    </div>
                ))}
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-white custom-scrollbar">
                {currentCum?.danhSachPhim.map((phim) => (
                    <div key={phim.maPhim} className="flex gap-4 mb-10 pb-6 border-b border-gray-100 last:border-0">
                        <img
                            src={phim.hinhAnh}
                            className="w-24 h-36 object-cover rounded shadow-lg flex-shrink-0"
                            alt={phim.tenPhim}
                        />
                        <div className="flex-1">
                            <h5 className="font-bold text-lg text-gray-800 mb-3">
                                <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded mr-2">C18</span>
                                {phim.tenPhim}
                            </h5>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                                {phim.lstLichChieuTheoPhim.slice(0, 12).map((lich) => (
                                    <button
                                        key={lich.maLichChieu}
                                        onClick={() => navigate(`/checkout/${lich.maLichChieu}`)}
                                        className="bg-gray-50 border border-gray-200 py-2 rounded text-green-600 font-bold hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all text-sm shadow-sm"
                                    >
                                        {new Date(lich.ngayChieuGioChieu).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
                {(!currentCum || currentCum.danhSachPhim.length === 0) && (
                    <div className="text-center text-gray-400 mt-20 italic">Hiện tại chưa có lịch chiếu cho cụm rạp này.</div>
                )}
            </div>
        </div>
    );
}