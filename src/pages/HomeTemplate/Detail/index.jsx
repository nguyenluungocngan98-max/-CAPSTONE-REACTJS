import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDetailMovie } from "./slice";
import Loader from "@components/Loader";
import moment from "moment";

export default function Detail() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  // 1. Lấy loading và data từ store
  const { loading, data } = useSelector((state) => state.detailMovieReducer);

  // 2. Bóc tách dữ liệu theo đúng cấu trúc từ slice.js
  const detail = data?.detail;
  const heThongRapChieu = data?.schedule?.heThongRapChieu;

  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    dispatch(fetchDetailMovie(id));
    window.scrollTo(0, 0);
  }, [id, dispatch]);

  // 3. Reset tab về 0 khi dữ liệu rạp tải xong
  useEffect(() => {
    if (heThongRapChieu?.length > 0) {
      setActiveTab(0);
    }
  }, [heThongRapChieu]);
  console.log("Dữ liệu toàn bộ data:", data);
  console.log("Kiểm tra mảng rạp:", data?.schedule?.heThongRapChieu);

  if (loading) return <Loader />;

  return (
    <div className="bg-[#0a2029] min-h-screen pt-24 pb-20 text-white">
      <div className="container mx-auto px-4 max-w-6xl">

        {/* thong tin phim ben tren*/}
        <div className="flex flex-col md:flex-row gap-10 items-start mb-10 bg-black/30 p-8 rounded-2xl border border-white/5">
          <div className="w-full md:w-72 h-[400px] flex-shrink-0">
            <img
              src={detail?.hinhAnh}
              alt={detail?.tenPhim}
              className="w-full h-full object-cover rounded-xl shadow-2xl border border-white/10"
            />
          </div>
          <div className="flex-1">
            <h1 className="text-4xl font-extrabold mb-4 text-white uppercase tracking-tighter">
              {detail?.tenPhim}
            </h1>
            <p className="text-red-500 font-bold mb-4 italic text-sm">
              * CHẾ ĐỘ PHIM DÀNH CHO KHÁN GIẢ TỪ 18 TUỔI TRỞ LÊN
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2 text-sm text-gray-300 mb-8">
              <p><span className="text-gray-500 w-24 inline-block">Ngày chiếu:</span> {moment(detail?.ngayKhoiChieu).format('DD.MM.YYYY')}</p>
              <p><span className="text-gray-500 w-24 inline-block">Đạo diễn:</span> Đang cập nhật</p>
              <p><span className="text-gray-500 w-24 inline-block">Diễn viên:</span> Đang cập nhật</p>
              <p><span className="text-gray-500 w-24 inline-block">Thể loại:</span> Action, Drama</p>
              <p><span className="text-gray-500 w-24 inline-block">Định dạng:</span> 2D/Digital</p>
              <p><span className="text-gray-500 w-24 inline-block">Quốc gia:</span> Hàn Quốc</p>
            </div>

            <div className="flex gap-4">
              <button className="bg-[#4a90e2] hover:bg-blue-600 text-white px-8 py-2.5 rounded font-bold transition-all text-sm uppercase shadow-lg">
                Xem Trailer
              </button>
              <button className="bg-[#8bc34a] hover:bg-green-600 text-white px-8 py-2.5 rounded font-bold transition-all text-sm uppercase shadow-lg">
                Mua vé ngay
              </button>
            </div>
          </div>
        </div>

        {/* lich chieu */}
        <div className="bg-white rounded-sm shadow-2xl overflow-hidden min-h-[500px]">

          {/* tab chon day */}
          <div className="flex border-b border-gray-200 overflow-x-auto bg-white">
            {Array.from({ length: 7 }).map((_, idx) => (
              <button
                key={idx}
                className={`flex-shrink-0 px-8 py-3 text-center border-b-2 transition-all ${idx === 0 ? "border-pink-500 text-pink-500" : "border-transparent text-gray-400 hover:text-gray-600"}`}
              >
                <div className="text-xs font-bold uppercase">Thứ {idx + 2 === 8 ? "Nhật" : idx + 2}</div>
                <div className="text-xl font-bold">{15 + idx}</div>
              </button>
            ))}
          </div>

          <div className="flex flex-col md:flex-row">
            {/* logo he thong rap*/}
            <div className="w-full md:w-24 bg-white flex md:flex-col border-r border-gray-100">
              {heThongRapChieu?.map((htr, index) => (
                <button
                  key={htr.maHeThongRap}
                  onClick={() => setActiveTab(index)}
                  className={`p-4 transition-all flex justify-center border-b border-gray-50 ${activeTab === index
                      ? "opacity-100 bg-gray-50 border-l-4 border-pink-500"
                      : "opacity-30 hover:opacity-100"
                    }`}
                >
                  <img src={htr.logo} className="w-12 h-12" alt="logo-rap" />
                </button>
              ))}
            </div>

            {/* danh sach cum rap va suat chieu */}
            <div className="flex-1 text-black bg-white overflow-y-auto max-h-[650px]">
              {heThongRapChieu?.[activeTab]?.cumRapChieu ? (
                heThongRapChieu[activeTab].cumRapChieu.map((cum) => (
                  <div key={cum.maCumRap} className="p-6 border-b border-gray-100 last:border-0">
                    <div className="mb-5 flex items-start gap-3">
                      <img src={heThongRapChieu[activeTab].logo} className="w-8 h-8 mt-1" alt="mini-logo" />
                      <div>
                        <h4 className="text-md font-bold text-gray-800">
                          <span className="text-green-600 uppercase">{cum.tenCumRap.split("-")[0]}</span>
                          - {cum.tenCumRap.split("-")[1]}
                        </h4>
                        <p className="text-xs text-gray-400">{cum.diaChi || "Địa chỉ rạp đang được cập nhật..."}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      {cum.lichChieuPhim?.slice(0, 12).map((lich) => (
                        <button
                          key={lich.maLichChieu}
                          onClick={() => navigate(`/checkout/${lich.maLichChieu}`)}
                          className="bg-gray-50 border border-gray-200 px-4 py-2 rounded hover:bg-white hover:border-green-500 transition-all group w-[110px]"
                        >
                          <div className="flex items-center justify-center gap-1">
                            <span className="text-gray-400 text-[10px] font-bold">2D</span>
                            <span className="text-green-600 font-bold text-lg group-hover:text-green-700">
                              {moment(lich.ngayChieuGioChieu).format("HH:mm")}
                            </span>
                          </div>
                          <div className="text-[10px] text-gray-400 text-center leading-none">
                            ~ {moment(lich.ngayChieuGioChieu).add(2, 'hours').format("HH:mm")}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-20 text-center text-gray-400 italic">
                  Hiện tại chưa có lịch chiếu cho hệ thống rạp này.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}