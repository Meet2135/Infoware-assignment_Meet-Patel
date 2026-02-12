import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const OrderForm = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [selectedProduct, setSelectedProduct] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [uom, setUom] = useState('KG');
    const navigate = useNavigate();

    useEffect(() => {
        api.get('/products').then(res => setProducts(res.data));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/orders', {
                items: [{ productId: selectedProduct, quantity: Number(quantity), uom }]
            });
            alert('Order Placed Successfully!');
            navigate('/');
        } catch (err: any) {
            alert('Failed to place order: ' + (err.response?.data?.message || err.message));
        }
    };

    return (
        <div className="page-container">
            <h2>Place Order</h2>
            <form onSubmit={handleSubmit} className="form-container">
                <div className="form-group">
                    <label>Select Product</label>
                    <select value={selectedProduct} onChange={e => setSelectedProduct(e.target.value)} required>
                        <option value="">-- Select --</option>
                        {products.map(p => (
                            <option key={p.id} value={p.id}>{p.name} (Base: {p.baseUOM})</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Quantity</label>
                    <input type="number" min="0.1" step="any" value={quantity} onChange={e => setQuantity(Number(e.target.value))} required />
                </div>

                <div className="form-group">
                    <label>Unit (UOM)</label>
                    <select value={uom} onChange={e => setUom(e.target.value)}>
                        <option value="KG">KG</option>
                        <option value="GM">GM</option>
                        <option value="LITRE">LITRE</option>
                        <option value="ML">ML</option>
                        <option value="PIECE">PIECE</option>
                    </select>
                </div>

                <button type="submit" className="btn-primary">Submit Order</button>
            </form>
        </div>
    );
};

export default OrderForm;
