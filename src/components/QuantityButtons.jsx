export default function QuantityButtons({ dish, quantity, onChange }) {
  if (quantity === 0) {
    return (
      <div className="quantity">
        <button
          type="button"
          aria-label={`Add ${dish.name} to cart`}
          onClick={() => onChange(dish.id, 1)}
        >
          Add
        </button>
      </div>
    )
  }

  return (
    <div className="quantity active">
      <button
        type="button"
        aria-label={`Remove one ${dish.name}`}
        onClick={() => onChange(dish.id, quantity - 1)}
      >
        −
      </button>
      <span className="count">{quantity}</span>
      <button
        type="button"
        aria-label={`Add one more ${dish.name}`}
        onClick={() => onChange(dish.id, quantity + 1)}
      >
        +
      </button>
    </div>
  )
}
