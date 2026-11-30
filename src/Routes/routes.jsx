import { Navigate } from "react-router";
import AppLayout from "./AppLayout";
import Spinner from "../ui/Spinner";
import ProtectedRoute from "../ui/ProtectedRoute";
import ErrorFallback from "../ui/ErrorFallback";
import { useRouteError, isRouteErrorResponse } from "react-router";

const RouteError = () => {
  const error = useRouteError();

  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error?.message;

  return (
    <ErrorFallback
      error={{ message }}
      resetErrorBoundary={() => window.location.replace("/")}
    />
  );
};

const routes = [
  {
    element: <ProtectedRoute />,
    errorElement: <RouteError />,
    children: [
      {
        element: <AppLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="/dashboard" replace />,
          },
          {
            path: "/dashboard",
            lazy: async () => {
              const { default: Dashboard } = await import("../pages/Dashboard");
              return { Component: Dashboard };
            },
          },
          {
            path: "/bookings",
            lazy: async () => {
              const { default: Bookings } = await import("../pages/Bookings");
              return { Component: Bookings };
            },
          },
          {
            path: "/bookings/:bookingId",
            lazy: async () => {
              const { default: Booking } = await import("../pages/Booking");
              return { Component: Booking };
            },
          },
          {
            path: "/checkin/:bookingId",
            lazy: async () => {
              const { default: Checkin } = await import("../pages/Checkin");
              return { Component: Checkin };
            },
          },
          {
            path: "/cabins",
            lazy: async () => {
              const { default: Cabins } = await import("../pages/Cabins");
              return { Component: Cabins };
            },
          },
          {
            path: "/users",
            lazy: async () => {
              const { default: Users } = await import("../pages/Users");
              return { Component: Users };
            },
          },
          {
            path: "/settings",
            lazy: async () => {
              const { default: Settings } = await import("../pages/Settings");
              return { Component: Settings };
            },
          },
          {
            path: "/account",
            lazy: async () => {
              const { default: Account } = await import("../pages/Account");
              return { Component: Account };
            },
          },
        ],
      },
    ],
    HydrateFallback: () => <Spinner />,
  },
  {
    path: "/login",
    lazy: async () => {
      const { default: Login } = await import("../pages/Login");
      return { Component: Login };
    },
    HydrateFallback: () => <Spinner />,
    errorElement: <RouteError />,
  },
  {
    path: "*",
    lazy: async () => {
      const { default: PageNotFound } = await import("../pages/PageNotFound");
      return { Component: PageNotFound };
    },
    HydrateFallback: () => <Spinner />,
    errorElement: <RouteError />,
  },
];

export default routes;
