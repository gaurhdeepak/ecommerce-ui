import {useState} from "react";
import {createProduct} from "../services/productService";

function productForm(){

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [name, setName] = useState("");
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [price,setPrice] = useState("");

    const saveProduct = async () => {
        await createProduct({
            name, price
        });

        alert("Saved");
    };

    return (
        <div>

            <h2>Add Product</h2>

            <input
                type="text"
                placeholder="Product Name"
                onChange={(e) => setName(e.target.value)}
            />

            <br />
            <br />

            <input
                type="number"
                placeholder="Price"
                onChange={(e) => setPrice(e.target.value)}
            />

            <br />
            <br />

            <button onClick={saveProduct}>
                Save
            </button>

        </div>
    );
}

export default productForm;