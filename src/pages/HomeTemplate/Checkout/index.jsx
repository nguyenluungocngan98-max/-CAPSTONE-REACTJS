import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchListTicket } from "./slice";
import Loader from "@components/Loader";


export default function Checkout() {
    const { maLichChieu } = useParams();
    const dispatch = useDispatch();

    const [danhSachGheDangDat, setDanhSachGheDangDat] = useState([]);

    //lay du lieu tu store
    const { loading, data } = useSelector((state) => state.listTicketReducer);

    useEffect(() => {
        if (maLichChieu) {
            dispatch(fetchListTicket(maLichChieu));
        }
    }, [maLichChieu, dispatch]);

    // boc tach du lieu tu data
    const danhSachGhe = data?.ticket?.danhSachGhe;
    const thongTinPhim = data?.ticket?.thongTinPhim;

    const handleDatGhe = (ghe) => {
        const index = danhSachGheDangDat.findIndex(g => g.maGhe === ghe.maGhe);
        if (index !== -1) {
            setDanhSachGheDangDat(danhSachGheDangDat.filter(g => g.maGhe !== ghe.maGhe));
        } else {
            setDanhSachGheDangDat([...danhSachGheDangDat, ghe]);
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="bg-[#0f172a] min-h-screen pt-20 pb-10 px-4 font-sans"
            style={{ backgroundImage: `linear-gradient(to bottom, rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 1)), url(${thongTinPhim?.hinhAnh})`, backgroundSize: 'cover' }}>

            <div className="container mx-auto flex flex-col lg:flex-row gap-8 bg-black/40 backdrop-blur-md p-8 rounded-xl border border-white/10 shadow-2xl">

                {/* so do ghe */}
                <div className="flex-1 flex flex-col items-center">
                    
                    <div className="w-4/5 h-2 bg-orange-400 shadow-[0_0_20px_rgba(251,146,60,0.8)] mb-4 rounded-full"></div>
                    <p className="text-gray-400 text-sm mb-12">Màn hình</p>

                    {/* luoi ghe */}
                    <div className="grid grid-cols-15 gap-5">
                        {danhSachGhe?.map((ghe) => {
                            let classGhe = "bg-gray-700 hover:bg-gray-600"; // Ghế thường
                            if (ghe.loaiGhe === "Vip") classGhe = "bg-orange-600/80 hover:bg-orange-500"; // Ghế VIP

                            const isDangChon = danhSachGheDangDat.find(g => g.maGhe === ghe.maGhe);
                            if (isDangChon) classGhe = "bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)] animate-pulse";

                            if (ghe.daDat) classGhe = "bg-gray-400 opacity-50 cursor-not-allowed";

                            return (
                                <button
                                    key={ghe.maGhe}
                                    disabled={ghe.daDat}
                                    onClick={() => handleDatGhe(ghe)}
                                    className={`${classGhe} w-8 h-8 md:w-10 md:h-10 rounded-md transition-all duration-300 flex items-center justify-center text-[10px] text-white font-bold`}
                                >
                                    {ghe.daDat ? <span className="text-xs">✕</span> : ghe.stt}
                                </button>
                            );
                        })}
                    </div>

                    {/* cac hang ghe */}
                    <div className="mt-12 flex flex-wrap justify-center gap-6 text-xs text-gray-300 border-t border-white/10 pt-6 w-full">
                        <div className="flex items-center gap-2"><div className="w-5 h-5 bg-gray-700 rounded"></div> Ghế thường</div>
                        <div className="flex items-center gap-2"><div className="w-5 h-5 bg-orange-600 rounded"></div> Ghế VIP</div>
                        <div className="flex items-center gap-2"><div className="w-5 h-5 bg-green-500 rounded"></div> Ghế đang chọn</div>
                        <div className="flex items-center gap-2"><div className="w-5 h-5 bg-gray-400 opacity-50 rounded"></div> Ghế đã đặt</div>
                    </div>
                </div>

                {/* thanh toan */}
                <div className="w-full lg:w-[400px] border-l border-white/10 pl-0 lg:pl-8 flex flex-col text-gray-200">
                    {/* <h2 className="text-4xl text-center font-bold text-green-400 mb-8 border-b border-white/10 pb-4">
                        {danhSachGheDangDat.reduce((tong, ghe) => tong + ghe.giaVe, 0).toLocaleString()} đ
                    </h2> */}
                    <div className="text-4xl text-center font-bold text-white mb-8 border-b border-white/10 pb-4">
                        <h2 className="text-xl font-bold text-white uppercase">{thongTinPhim?.tenPhim}</h2>
                    </div>

                    <div className="space-y-4 text-sm">
                        <div className="flex justify-between border-b border-white/5 pb-4">
                            <span className="text-gray-400">Ngày chiếu giờ chiếu</span>
                            <span className="text-orange-400 font-bold">{thongTinPhim?.ngayChieu} - {thongTinPhim?.gioChieu}</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-4">
                            <span className="text-gray-400">Cụm rạp</span>
                            <span className="text-green-400 font-bold">{thongTinPhim?.tenCumRap}</span>
                        </div>
                        <div className="flex justify-between border-b border-white/5 pb-4">
                            <span className="text-gray-400">Rạp</span>
                            <span className="text-white font-bold">{thongTinPhim?.tenRap}</span>
                        </div>
                        <div className="flex flex-wrap justify-between items-center border-b border-white/5 pb-4">
                            <span className="text-red-500 font-bold">Ghế chọn</span>
                            <div className="flex flex-wrap gap-1">
                                {danhSachGheDangDat.map(g => (
                                    <span key={g.maGhe} className="text-green-400 font-bold">Ghế:{g.stt},</span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto pt-10">
                        <div className="flex flex-wrap justify-between border-b border-white/5 pb-4">
                            <p>Ưu đãi : </p>
                            <h2 className="text-white font-bold">
                                0%
                            </h2>
                        </div>
                        <div className="flex flex-wrap justify-between border-b border-white/5 pb-4">
                            <p>Tổng tiền : </p>
                            <h2 className="text-white font-bold">
                                {danhSachGheDangDat.reduce((tong, ghe) => tong + ghe.giaVe, 0).toLocaleString()} đ
                            </h2>
                        </div>
                        <button className="w-full py-4 rounded-lg bg-gradient-to-r from-orange-500 to-red-600 text-white font-extrabold text-xl shadow-lg hover:shadow-orange-500/20 transition-all uppercase tracking-widest active:scale-95 mt-4">
                            Đặt Vé
                        </button>
                    </div>
                </div>

            </div>
        </div>
    )
}
