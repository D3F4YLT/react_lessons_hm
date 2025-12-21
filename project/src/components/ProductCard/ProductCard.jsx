import styles from "./ProductCard.module.css";

function ProductCard({ title, price, image, inStock }) {
  return (
    <div className={styles.card} style={{ border: "1px solid #ddd" }}>
      <img src={image} alt={title} className={styles.image} />

      <h3 className={styles.title}>{title}</h3>
      <p className={styles.price}>${price}</p>

      <p className={inStock ? styles.inStock : styles.outOfStock}>
        {inStock ? "В наличии" : "Нет в наличии"}
      </p>
    </div>
  );
}

export default ProductCard;
