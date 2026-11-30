import {useEffect, useState} from "react";
import type {ProductModel} from "../../models/ProductModel.ts";
import {loadProducts} from "../../service/api.service.ts";

export const Products = () => {
    const [products, setProducts] = useState<ProductModel[]>([]);
    useEffect(() => {
        async function loadProductsAsync() {
            const allProducts = await loadProducts();
            setProducts(allProducts);
        }

        loadProductsAsync();
    }, []);

    return (
        <div>
            {products.map(product => (
                <div key={product.id}>
                    <img src={product.thumbnail} alt={product.title}/>
                    <h2>{product.title}</h2>
                    <p>{product.description}</p>
                    <p>Category: {product.category}</p>
                    <p>Price: {product.price}</p>
                    <p>Rating: {product.rating}</p>
                    <p>Brand: {product.brand}</p>
                    <p>{product.availabilityStatus}</p>
                </div>
            ))}
        </div>
    );
};