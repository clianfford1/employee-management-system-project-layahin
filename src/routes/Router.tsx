
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Center, Spinner } from '@chakra-ui/react'
import { useAuth } from '@/contexts/AuthContext'
import ProtectedLayout from '@/components/Layout/ProtectedLayout'
import Login from '@/pages/Authentication/Login'
import Dashboard from '@/pages/Protected/Dashboard'
import Employees from '@/pages/Protected/Employees'
import Users from '@/pages/Protected/Users'

function RequireAuth() {
    const { user, loading } = useAuth()

    if (loading) {
        return <Center minH="100vh"><Spinner /></Center>
    }

    return user ? <ProtectedLayout /> : <Navigate to="/login" replace />
}

function RequireAdmin({ children }: { children: React.ReactNode }) {
    const { role, loading } = useAuth()

    if (loading) {
        return <Center minH="100vh"><Spinner /></Center>
    }

    return role === 'admin'
        ? children
        : <Navigate to="/dashboard" replace />
}

export default function Router() {
    const { user } = useAuth()

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<Navigate to={user ? "/dashboard" : "/login"} replace />}
                />

                <Route
                    path="/login"
                    element={user ? <Navigate to="/dashboard" replace /> : <Login />}
                />

                <Route element={<RequireAuth />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/employees" element={<Employees />} />

                    <Route
                        path="/users"
                        element={
                            <RequireAdmin>
                                <Users />
                            </RequireAdmin>
                        }
                    />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    )
}