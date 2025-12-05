import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from '../pages/auth/login/Login'
import SignUp from '../pages/auth/signup/SignUp'
import ProtectedRoute from '../components/common/ProtectedRoute'
import RoleBasedRoute from '../components/common/RoleBasedRoute'
import Dashboard from '../pages/customer/dashboard/Dashboard';
import StaffDashboard from '../pages/staff/staffDashboard/StaffDashboard';
import ManagerDashboard from '../pages/manager/managerDashboard/ManagerDashboard';
import AdminDashboard from '../pages/admin/adminDashboard/AdminDashboard';
import LandingPage from '../pages/landingPage/LandingPage'


const AppRoutes = () => {
    return (
        <div>
            <BrowserRouter>
                <Routes>

                    <Route path='/' element={<LandingPage />} />

                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="signup" element={<SignUp />} />


                    {/* Customer Routes */}
                    <Route
                        path="/customer/dashboard"
                        element={
                            <ProtectedRoute>
                                <RoleBasedRoute allowedRoles={["customer"]}>
                                    <Dashboard />
                                </RoleBasedRoute>
                            </ProtectedRoute>
                        }
                    />

                    {/* Delivery Staff Routes */}
                    <Route
                        path="/staff/dashboard"
                        element={
                            <ProtectedRoute>
                                <RoleBasedRoute allowedRoles={["delivery_staff"]}>
                                    <StaffDashboard />
                                </RoleBasedRoute>
                            </ProtectedRoute>
                        }
                    />

                    {/* Manager Routes */}
                    <Route
                        path="/manager/dashboard"
                        element={
                            <ProtectedRoute>
                                <RoleBasedRoute allowedRoles={["manager"]}>
                                    <ManagerDashboard />
                                </RoleBasedRoute>
                            </ProtectedRoute>
                        }
                    />

                    {/* Admin Routes */}
                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute>
                                <RoleBasedRoute allowedRoles={["admin"]}>
                                    <AdminDashboard />
                                </RoleBasedRoute>
                            </ProtectedRoute>
                        }
                    />

                    {/* Fallback */}
                    {/* <Route path="/" element={<LandingPage />}
                    /> */}
                    {/* {<div>Page Not Found</div>}  */}

                </Routes>
            </BrowserRouter>

        </div>
    )
}

export default AppRoutes


