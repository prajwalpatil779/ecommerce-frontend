function ProductCard({ product }) {
  return (
    <li className="card">
      <h3>{product.name}</h3>
      <p className="price">₹{product.price}</p>
      <p className="muted">{product.category}</p>
    </li>
  );
}

export default ProductCard;
