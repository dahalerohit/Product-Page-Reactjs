import styles from "./ProductList.module.css";
import Productitem from "../../productitem";

const ProductsList = ({ products }) => {
    const isEmpty = products.length === 0;

    return (
        <div className={styles['product-list']}>
            {isEmpty ? (
                <p className={styles['product-list-empty']}>No products available.</p>
            ) : (
                products.map((item) => (
                    <Productitem product={item} key={item.id} />
                ))
            )}
        </div>
    );
};

export default ProductsList;