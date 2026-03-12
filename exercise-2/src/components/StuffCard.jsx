export default function StuffCard({ name, price }) {
  return (
    <div className="stuff">
      <p className="stuff-name">{name}</p>
      <p className="stuff-price">${price}</p>
    </div>
  );
}