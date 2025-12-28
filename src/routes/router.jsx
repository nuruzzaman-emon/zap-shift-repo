import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout/RootLayout";
import Home from "../Pages/Home/Home/Home";
import Coverage from "../Pages/Coverage/Coverage";
import AboutUs from "../Pages/AboutUs/AboutUs";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Login from "../Pages/Auth/Login/Login";
import Register from "../Pages/Auth/Register/Register";
import AuthLayout from "../layouts/AuthLayout/AuthLayout";
import PrivateRoute from "./PrivateRoute";
import Rider from "../Pages/Rider/Rider";
import ForgotPassword from "../Pages/ForgotPassword/ForgotPassword";
import SendParcel from "../Pages/SendParcel/SendParcel";
import DashBoardLayout from "../layouts/DashBoardLayout/DashBoardLayout";
import MyParcels from "../Pages/MyParcels/MyParcels";
import Payment from "../Pages/Payment/Payment";
import PaymentSuccess from "../Pages/Payment/PaymentSuccess";
import PaymentCancelled from "../Pages/Payment/PaymentCancelled";
import PaymentHistory from "../layouts/DashBoardLayout/PaymentHistory/PaymentHistory";
import ApproveRiders from "../layouts/DashBoardLayout/ApproveRiders/ApproveRiders";
import UsersManagement from "../layouts/DashBoardLayout/UsersManagement/UsersManagement";
import AdminRoute from "./AdminRoute/AdminRoute";
import AssignRiders from "../layouts/DashBoardLayout/AssignRiders/AssignRiders";
import AssignedDeliveries from "../layouts/DashBoardLayout/AssignedDeliveries/AssignedDeliveries";
import RiderRoute from "./RiderRoute/RiderRoute";
import CompletedDeliveries from "../layouts/DashBoardLayout/CompletedDeliveries/CompletedDeliveries";
import ParcelTrack from "../Pages/ParcelTrack/ParcelTrack";
import DashboardHome from "../layouts/DashBoardLayout/DashboardHome/DashboardHome";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/coverage",
        Component: Coverage,
        loader: () => fetch("/warehouses.json").then((res) => res.json()),
      },
      {
        path: "/aboutus",
        Component: AboutUs,
      },
      {
        path: "forgotPassword",
        Component: ForgotPassword,
      },
      {
        path: "rider",
        element: (
          <PrivateRoute>
            <Rider></Rider>
          </PrivateRoute>
        ),
        loader: () => fetch("/warehouses.json").then((res) => res.json()),
      },
      {
        path: "send-parcel",
        element: (
          <PrivateRoute>
            <SendParcel></SendParcel>
          </PrivateRoute>
        ),
        loader: () => fetch("/warehouses.json").then((res) => res.json()),
      },
      {
        path: "*",
        Component: ErrorPage,
      },
      {
        path: "track-parcel/:trackingId",
        Component: ParcelTrack,
      },
    ],
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
  {
    path: "dashboard",
    element: (
      <PrivateRoute>
        <DashBoardLayout></DashBoardLayout>
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        Component: DashboardHome,
      },
      {
        path: "my-parcels",
        Component: MyParcels,
      },
      {
        path: "payment/:parcelId",
        Component: Payment,
      },
      {
        path: "payment-history",
        Component: PaymentHistory,
      },
      //rider only routes
      {
        path: "assigned-deliveries",
        element: (
          <RiderRoute>
            <AssignedDeliveries></AssignedDeliveries>
          </RiderRoute>
        ),
      },
      {
        path: "completed-deliveries",
        element: (
          <RiderRoute>
            <CompletedDeliveries></CompletedDeliveries>
          </RiderRoute>
        ),
      },

      //admin only routes
      {
        path: "approve-riders",

        element: (
          <AdminRoute>
            <ApproveRiders></ApproveRiders>
          </AdminRoute>
        ),
      },
      {
        path: "users-management",
        element: (
          <AdminRoute>
            <UsersManagement></UsersManagement>
          </AdminRoute>
        ),
      },
      {
        path: "assign-riders",
        element: (
          <AdminRoute>
            <AssignRiders></AssignRiders>
          </AdminRoute>
        ),
      },

      {
        path: "payment/success",
        Component: PaymentSuccess,
      },
      {
        path: "payment/cancelled",
        Component: PaymentCancelled,
      },
    ],
  },
]);
export default router;
