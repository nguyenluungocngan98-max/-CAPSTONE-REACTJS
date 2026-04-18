import { useState } from "react";
import { actAuth } from "./slice";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function Auth() {
  const dispatch = useDispatch();
  const { loading, data, error } = useSelector((state) => state.authReducer);

  // state handle form login
  const [user, setUser] = useState({
    taiKhoan: "",
    matKhau: "",
  });

  // state handle validation form
  const [errors, setErrors] = useState({
    taiKhoan: "",
    matKhau: "",
  });

  // disable button login
  const isDisabled =
    !user.taiKhoan || !user.matKhau || errors.taiKhoan || errors.matKhau;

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

  const handleLogin = (event) => {
    // Chặn hành vi tải lại trang
    event.preventDefault();
    // dispatch gọi tới api login
    dispatch(actAuth(user));
  };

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

      //   case "matKhau":
      //     const letter =
      //       /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?!.*\s).{0,}$/;
      //     if (value.trim() && !value.match(letter)) {
      //       mess =
      //         "Mật khẩu phải chứa ít nhất 1 ký tự viết hoa, 1 ký tự viết thường, 1 chữ số và 1 ký tự đặc biệt";
      //     }
      //     break;

      default:
        break;
    }

    setErrors({
      ...errors,
      [name]: mess,
    });
  };

  /**
   * Kiểm tra nếu data tồn tại => chuyển hướng tới AdminTemplate
   */
  if (data) {
    return <Navigate to="/admin/dashboard" />;
  }

  if (loading) return <p>Loading...</p>;

  return (
    <form className="max-w-sm mx-auto" onSubmit={handleLogin}>
      {error && (
        <div
          className="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
          role="alert"
        >
          {error.response.data.content}
        </div>
      )}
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
      <button
        disabled={isDisabled}
        type="submit"
        className={`${isDisabled ? "disabled:opacity-50 text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" : "text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"}`}
      >
        Login
      </button>
    </form>
  );
}
