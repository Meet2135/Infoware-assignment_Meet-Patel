import { useEffect, useState } from 'react';

const Dashboard = () => {
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            setUser(JSON.parse(userData));
        }
    }, []);

    if (!user) return <div>Loading...</div>;

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">Welcome, {user.role}</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded shadow">
                    <h3 className="text-xl font-semibold mb-2">Profile</h3>
                    <p>User ID: {user.userId}</p>
                    <p>Role: {user.role}</p>
                </div>

                {user.role === 'BUYER' && (
                    <div className="bg-white p-6 rounded shadow">
                        <h3 className="text-xl font-semibold mb-2">Quick Actions</h3>
                        <ul className="list-disc pl-5">
                            <li><a href="/products" className="text-blue-600">Browse Products</a></li>
                            <li><a href="/order" className="text-blue-600">Place New Order</a></li>
                        </ul>
                    </div>
                )}

                {user.role === 'ADMIN' && (
                    <div className="bg-white p-6 rounded shadow">
                        <h3 className="text-xl font-semibold mb-2">Admin Controls</h3>
                        <ul className="list-disc pl-5">
                            <li><a href="/admin/orders" className="text-blue-600">Review Orders</a></li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
