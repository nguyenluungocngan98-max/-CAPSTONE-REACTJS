import { Route } from "react-router-dom";
import { lazy } from "react";

const routes = [
  {
    path: "",
    element: lazy(() => import("./../pages/HomeTemplate")),
    nested: [
      {
        path: "",
        element: lazy(() => import("./../pages/HomeTemplate/Home")),
      },
      {
        path: "login",
        element: lazy(() => import("./../pages/HomeTemplate/Login")),
      },
      {
        path: "register",
        element: lazy(() => import("./../pages/HomeTemplate/Register")),
      },

      {
        path: "detail/:id",
        element: lazy(() => import("./../pages/HomeTemplate/Detail")),
      },
      {
        path: "checkout/:maLichChieu",
        element: lazy(() => import("./../pages/HomeTemplate/Checkout")),
      }
    ],
  },
  {
    path: "admin",
    element: lazy(() => import("./../pages/AdminTemplate")),
    nested: [
      {
        path: "dashboard",
        element: lazy(() => import("./../pages/AdminTemplate/Dashboard")),
      },
      {
        path: "add-user",
        element: lazy(() => import("./../pages/AdminTemplate/AddUser")),
      },
    ],
  },
  {
    path: "auth",
    element: lazy(() => import("./../pages/AdminTemplate/Auth")),
  },
  {
    path: "another",
    element: lazy(() => import("./../pages/Another")),
  },
  {
    path: "*",
    element: lazy(() => import("./../pages/PageNotFound")),
  },
];

// dynamic render routes
export const renderRoutes = () => {
  return routes.map((route) => {
    if (route.nested) {
      // HomeTemplate, AdminTemplate
      return (
        <Route key={route.path} path={route.path} element={<route.element />}>
          {route.nested.map((item) => (
            <Route
              key={item.path}
              path={item.path}
              element={<item.element />}
            />
          ))}
        </Route>
      );
    } else {
      return (
        <Route key={route.path} path={route.path} element={<route.element />} />
      );
    }
  });
};
