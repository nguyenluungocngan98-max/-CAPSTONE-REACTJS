import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function AdminTemplate() {
  const { data } = useSelector((state) => state.authReducer);

  /**
   * Nếu data là null thì đá về trang /auth
   */
  if (!data) {
    return <Navigate to="/auth" />;
  }

  return (
    <div>
      Header
      <Outlet />
      Footer
    </div>
  );
}
