import { Link } from "react-router-dom";

export default function Movie({ movie }) {
  return (
    <div className="bg-neutral-primary-soft block max-w-sm border border-default rounded-base shadow-xs">
      <a href="#">
        <img
          className="rounded-t-base"
          src={movie.hinhAnh}
          alt={movie.tenPhim}
        />
      </a>
      <div className="p-6 text-center">
        <a href="#">
          <h5 className="mt-3 mb-6 text-2xl font-semibold tracking-tight text-heading">
            {movie.tenPhim}
          </h5>
        </a>

        <Link
          to={`/detail/${movie.maPhim}`}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
}
