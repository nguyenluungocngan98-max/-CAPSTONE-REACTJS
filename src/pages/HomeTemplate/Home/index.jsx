import { useEffect } from "react";
import { fetchData, fetchBanner, fetchCinemaData } from "./slice";
import { useSelector, useDispatch } from "react-redux";
import Movie from "../Movie";
import Loader from "@components/Loader";
import CinemaHome from "../CinemaHome";


export default function Home() {
  const dispatch = useDispatch();
  const { loading, data, banners, cinemas } = useSelector((state) => state.homeReducer);

  useEffect(() => {
    dispatch(fetchData());
    dispatch(fetchBanner());
    dispatch(fetchCinemaData());
  }, [dispatch]);

  if (loading) return <Loader />;

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* banner */}
      <section className="relative w-full h-[500px] lg:h-[700px] bg-black">
        {banners?.[0] && (
          <div className="w-full h-full relative">
            <img src={banners[0].hinhAnh} className="w-full h-full object-cover opacity-60" alt="banner" />
            <div className="absolute inset-0 flex flex-col justify-center px-6 lg:px-24 text-white">
              <h1 className="text-5xl lg:text-7xl font-black italic tracking-tighter mb-4">MOVIENOW</h1>
              <p className="max-w-xl text-lg text-gray-300 mb-8">Đặt vé xem phim trực tuyến nhanh chóng, trải nghiệm không gian điện ảnh đẳng cấp tại các hệ thống rạp hàng đầu Việt Nam.</p>
              <button className="bg-orange-600 w-fit px-10 py-4 rounded-full font-bold text-lg hover:bg-orange-700 transition shadow-2xl">MUA VÉ NGAY</button>
            </div>
          </div>
        )}
      </section>

      {/* list movie */}
      <div className="container mx-auto py-20 px-4">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-black text-gray-800 border-l-8 border-orange-500 pl-4 uppercase">Đang Chiếu</h2>
          <div className="hidden md:flex gap-8 text-gray-400 font-bold">
            <span className="text-orange-600 cursor-pointer">SẮP CHIẾU</span>
            <span className="hover:text-orange-600 cursor-pointer transition">PHIM HOT</span>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {data?.map((movie) => (
            <Movie key={movie.maPhim} movie={movie} />
          ))}
        </div>
      </div>

      {/* cum rap, lich chieu */}
      <div className="container mx-auto pb-32 px-4">
        <h2 className="text-3xl font-black text-gray-800 border-l-8 border-green-500 pl-4 uppercase mb-12">Lịch Chiếu Hệ Thống</h2>
        <CinemaHome cinemas={cinemas} />
      </div>
    </div>
  );
}