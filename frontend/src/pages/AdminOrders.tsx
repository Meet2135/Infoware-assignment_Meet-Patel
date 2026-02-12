import { useEffect, useState } from 'react';
import api from '../services/api';

const AdminOrders = () => {
    const [orders, setOrders] = useState<any[]>([]);

    const fetchOrders = () => {
        api.get('/orders').then(res => setOrders(res.data));
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateStatus = async (id: string, status: string) => {
        try {
            await api.patch(`/orders/${id}/status`, { status });
            fetchOrders();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="page-container">
            <h2>Manage Orders</h2>
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Buyer</th>
                        <th>Status</th>
                        <th>Items</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map(o => (
                        <tr key={o.id}>
                            <td>{o.id.substring(0, 8)}...</td>
                            <td>{o.buyerId}</td>
                            <td><span className={`status-badge status-${o.status.toLowerCase()}`}>{o.status}</span></td>
                            <td>
                                {o.items.map((i: any) => (
                                    <div key={i.id}>{i.product?.name} - {i.quantity} {i.uom}</div>
                                ))}
                            </td>
                            <td>
                                {o.status === 'PENDING' && (
                                    <>
                                        <button onClick={() => updateStatus(o.id, 'APPROVED')}>Approve</button>
                                        <button onClick={() => updateStatus(o.id, 'CANCELLED')}>Reject</button>
                                    </>
                                )}
                                {o.status === 'APPROVED' && (
                                    <button onClick={() => updateStatus(o.id, 'FULFILLED')}>Fulfull</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminOrders;
