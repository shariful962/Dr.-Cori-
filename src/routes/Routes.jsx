import { createBrowserRouter, Navigate } from "react-router";
import Signin from '../pages/auth/Signin'
import ForgotPass from '../pages/auth/ForgotPass'
import Layout from '../layout/Layout'
import Error from '../pages/error/Error'
import Dashboard from "../pages/dashboard/Dashboard";
import MedicineOverview from "../pages/medicineOverview/MedicineOverview";
import UserManagement from "../pages/userManagement/UserManagement";

export const router = createBrowserRouter([
    {
        path:'/signin',
        Component: Signin
    },
       {
        path:'/forgotpass',
        Component: ForgotPass
    },
    {
        path: '/',
        Component: Layout,
        errorElement: <Error/>,
        children: [
            {index: true, element: <Navigate to='/signin' replace /> },
            {
                path: '/dashboard',
                Component: Dashboard
            },
            {
                path: '/overview',
                Component: MedicineOverview
            },
            {
                path: '/usermanage',
                Component: UserManagement
            }

        ]
    }

])