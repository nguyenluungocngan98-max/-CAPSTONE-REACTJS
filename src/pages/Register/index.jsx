
import { useState } from "react";
import { useDispatch,useSelector } from "react-redux";
import { registerUser } from "./slice";
export default function Register() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.registerReducer);
  // state handle form register
  const [user, setUser] = useState({
    taiKhoan: "",
    matKhau: "",
    nhapLaiMatKhau: "",
    email: "",
    maNhom: "GP04",
    soDt: "",
    hoTen: "",
  });

  // state handle validation form
  const [errors, setErrors] = useState({
    taiKhoan: "",
    matKhau: "",
    nhapLaiMatKhau: "",
  });

  // disable button login
  const isDisabled =
    !user.taiKhoan || !user.matKhau || !user.nhapLaiMatKhau || errors.taiKhoan || errors.matKhau || errors.nhapLaiMatKhau;

  const handleOnchange = (event) => {
    /**
     * event.target (input): đại diện cho thẻ input đang được thao tác
     */

    const { name, value } = event.target;
    setUser({
      ...user, // giữ lại các giá trị cũ của user
      [name]: value, // cập nhật lại giá trị mới cho thuộc tính có tên là name
    });
  };

  const handleAddUser = (event) => {
    // Chặn hành vi tải lại trang
    event.preventDefault();
    dispatch(registerUser(user));
  };
  if (loading) {
    return <div>Loading...</div>;
  }

  const validateForm = (event) => {
    const { name, value } = event.target;
    let mess = value.trim() === "" ? `Vui lòng nhập trường ${name}` : "";

    // handle validate taiKhoan; matKhau
    switch (name) {
      case "taiKhoan":
        if (value.trim() && value.trim().length < 4) {
          mess = "Tài khoản phải có ít nhất 4 ký tự";
        }
        break;

      case "matKhau":
        const letter =
          /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?!.*\s).{0,}$/;
        if (value.trim() && !value.match(letter)) {
          mess =
            "Mật khẩu phải chứa ít nhất 1 ký tự viết hoa, 1 ký tự viết thường, 1 chữ số và 1 ký tự đặc biệt";
        }
        break;
      case "nhapLaiMatKhau":
        if (value !== user.matKhau) {
          mess = "Mật khẩu nhập lại không khớp";
        }
        break;

      default:
        break;
    }

    setErrors({
      ...errors,
      [name]: mess,
    });
  };

  return (
    <form className="max-w-sm mx-auto mt-5" onSubmit={handleAddUser}>
      <div className="mb-5">
        <label
          htmlFor=""
          className="block mb-2.5 text-sm font-medium text-heading"
        >
          Tài khoản
        </label>
        <input
          onBlur={validateForm}
          onChange={handleOnchange}
          name="taiKhoan"
          type="text"
          className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
          placeholder="Nhập tài khoản"
        />
        {errors.taiKhoan && (
          <div
            className="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            {errors.taiKhoan}
          </div>
        )}
      </div>
      <div className="mb-5">
        <label
          htmlFor=""
          className="block mb-2.5 text-sm font-medium text-heading"
        >
          Mật khẩu
        </label>
        <input
          onBlur={validateForm}
          onChange={handleOnchange}
          name="matKhau"
          type="password"
          className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
          placeholder="Nhập mật khẩu"
        />
        {errors.matKhau && (
          <div
            className="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            {errors.matKhau}
          </div>
        )}
      </div>
      <div className="mb-5">
        <label
          htmlFor=""
          className="block mb-2.5 text-sm font-medium text-heading"
        >
          Nhập lại mật khẩu
        </label>
        <input
          onBlur={validateForm}
          onChange={handleOnchange}
          name="nhapLaiMatKhau"
          type="password"
          className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
          placeholder="Nhập lại mật khẩu"
        />
        {errors.nhapLaiMatKhau && (
          <div
            className="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            {errors.nhapLaiMatKhau}
          </div>
        )}
      </div>
      <div className="mb-5">
        <label
          htmlFor=""
          className="block mb-2.5 text-sm font-medium text-heading"
        >
          Họ tên
        </label>
        <input
          onBlur={validateForm}
          onChange={handleOnchange}
          name="hoTen"
          type="text"
          className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
          placeholder="Nhập họ tên"
        />
        {errors.hoTen && (
          <div
            className="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            {errors.hoTen}
          </div>
        )}
      </div>
      <div className="mb-5">
        <label
          htmlFor=""
          className="block mb-2.5 text-sm font-medium text-heading"
        >
          Email
        </label>
        <input
          onBlur={validateForm}
          onChange={handleOnchange}
          name="email"
          type="email"
          className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
          placeholder="Nhập email"
        />
        {errors.email && (
          <div
            className="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            {errors.email}
          </div>
        )}
      </div>
      <div className="mb-5">
        <label
          htmlFor=""
          className="block mb-2.5 text-sm font-medium text-heading"
        >
          Số điện thoại
        </label>
        <input
          onBlur={validateForm}
          onChange={handleOnchange}
          name="soDt"
          type="tel"
          className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
          placeholder="Nhập số điện thoại"
        />
        {errors.soDt && (
          <div
            className="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
            role="alert"
          >
            {errors.soDt}
          </div>
        )}
      </div>
      <button
        disabled={isDisabled}
        type="submit"
        className={`${isDisabled ? "disabled:opacity-50 text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" : "text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"}`}
      >
        Đăng ký
      </button>
    </form>
  );
}
