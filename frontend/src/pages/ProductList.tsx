import { useEffect, useState } from 'react';
import api from '../services/api';

const ProductList = () => {
    const [products, setProducts] = useState<any[]>([]);

    useEffect(() => {
        api.get('/products')
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="page-container">
            <h2>Product Catalog</h2>
            <div className="product-grid">
                {products.map(p => (
                    <div key={p.id} className="card">
                        <h3>{p.name}</h3>
                        <p>{p.description}</p>
                        <p className="price">Price: ${p.price} / {p.baseUOM}</p>
                        <p>Stock: {p.inventory?.quantity}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
