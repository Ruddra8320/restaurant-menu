import { formatPrice } from '../helpers.js'
import QuantityButtons from './QuantityButtons.jsx'

export default function DishCard({ dish, quantity, onChange }) {
  return (
    <li className="dish">
      <div className="dish-text">
        <h3>{dish.name}</h3>
        <p className="price">
          {formatPrice(dish.price)}
          <span className="size">{dish.size}</span>
          {dish.veg && <span className="veg">Veg</span>}
        </p>
        <p className="description">{dish.description}</p>
      </div>

      <div className="dish-side">
        <img src={`./photos/${dish.photo}`} alt="" loading="lazy" />
        <QuantityButtons dish={dish} quantity={quantity} onChange={onChange} />
      </div>
    </li>
  )
}
