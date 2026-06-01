import { useEffect, useState} from "react";
import { getProducts } from "../services/productService";

function ProductList() {

    const [products, setProducts] =useState([]);

    useEffect(() => {
        getProducts().then(response => {
            setProducts(response.data);
        } )
    }, []);

    return (

        <div>
            <h2>Products</h2>

            {
                products.map(product => (
                    <div key={product.id}>
                        <h3>{product.name}</h3>
                        <p>{product.price}</p>
                    </div>
                ))
            }

        </div>

    );

}

export default ProductList;