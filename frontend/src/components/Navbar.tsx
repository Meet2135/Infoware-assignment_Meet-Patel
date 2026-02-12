import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (!token) return null;

    return (
        <nav className="bg-blue-600 p-4 text-white shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold">OMS Portal</Link>
                <div className="flex gap-4">
                    <Link to="/" className="hover:text-blue-200">Dashboard</Link>
                    {user.role === 'BUYER' && <Link to="/products" className="hover:text-blue-200">Products</Link>}
                    {user.role === 'BUYER' && <Link to="/order" className="hover:text-blue-200">Place Order</Link>}
                    {user.role === 'ADMIN' && <Link to="/admin/orders" className="hover:text-blue-200">Manage Orders</Link>}
                    <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600">Logout</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
