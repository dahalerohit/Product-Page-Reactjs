import styles from "./productitem.module.css";

const Productitem = ({ product }) => {
    return (
        <article className={styles['product-card']}>
            <img src={product.image} alt={product.title} />
            <div className={styles['product-card-body']}>
                <h3>{product.title}</h3>
                <p className={styles['product-description']}>{product.description}</p>
                <p className={styles['product-price']}>Price: ${product.price}</p>
                <button type="button" className={styles['product-button']}>
                    Add to cart
                </button>
            </div>
        </article>
    );
};

export default Productitem;