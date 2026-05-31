import { useEffect, useState } from 'react';
import Header from '../../assets/componant/header/index.jsx'
import Productfilters from '../../assets/componant/header/Productfilter/index.jsx';
import ProductsList from '../../assets/componant/header/ProductList/index.jsx'; // 👈 Imported as ProductsList
import { api } from '../../assets/componant/Services/index.js';

const Productpage = () => {
    const [selectedFilter, setFilter] = useState("all");
    const [products, setproducts] = useState([]);
    const [status, setstatus] = useState("loading");

    const loadproduct = async () => {
        try {
            const res = await api({ endpoint: "/products" });
            setproducts(res);
            setstatus("success");
        } catch (err) {
            console.log(err);
            setstatus("error");
        }
    };

    useEffect(() => {
        loadproduct();
    }, []);

    const filteredProducts =
        selectedFilter === "all"
            ? products
            : products.filter(
                  (product) =>
                      product.category?.toLowerCase() === selectedFilter
              );

    const isLoading = status === "loading";
    const isError = status === "error";
    const isSuccess = status === "success";

    return (
        <div className="product-page">
            <Header />

            <h1 className="page-title">Latest Products</h1>
            {isLoading && (
                <p className="status-message">Loading products for you...</p>
            )}
            {isError && (
                <p className="status-message">
                    Something went wrong, please try again later.
                </p>
            )}

            {isSuccess && (
                <>
                    <Productfilters
                        setFilter={setFilter}
                        selectedFilter={selectedFilter}
                    />
                    <ProductsList products={filteredProducts} />
                </>
            )}
        </div>
    );
};

export default Productpage;