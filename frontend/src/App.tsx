import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import ProductList from './pages/ProductList';
import OrderForm from './pages/OrderForm';
import AdminOrders from './pages/AdminOrders';
import Navbar from './components/Navbar';

function App() {
    const isAuthenticated = !!localStorage.getItem('token');

    return (
        <Router>
            <Navbar />
            <div className="container mx-auto p-4">
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/"
                        element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="/products"
                        element={isAuthenticated ? <ProductList /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="/order"
                        element={isAuthenticated ? <OrderForm /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="/admin/orders"
                        element={isAuthenticated ? <AdminOrders /> : <Navigate to="/login" />}
                    />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
