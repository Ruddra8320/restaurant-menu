import { useRef, useState } from 'react'
import { dishes } from '../menu.js'
import { formatPrice } from '../helpers.js'
import QuantityButtons from './QuantityButtons.jsx'

export default function Cart({ quantities, onChange, onEmpty }) {
  const cartWindow = useRef(null)

  const [isOrdered, setIsOrdered] = useState(false)

  const cartDishes = dishes.filter((dish) => quantities[dish.id] > 0)

  let itemCount = 0
  let total = 0
  for (const dish of cartDishes) {
    itemCount += quantities[dish.id]
    total += dish.price * quantities[dish.id]
  }
  const itemText = itemCount === 1 ? '1 item' : `${itemCount} items`

  function openCart() {
    setIsOrdered(false)
    cartWindow.current.showModal()
  }

  function orderNow() {
    setIsOrdered(true)
    onEmpty()
  }

  function handleTap(event) {
    if (event.target === cartWindow.current) cartWindow.current.close()
  }

  return (
    <>
      {itemCount > 0 && (
        <div className="cart-bar">
          <button type="button" onClick={openCart}>
            <span>View cart, {itemText}</span>
            <strong>{formatPrice(total)}</strong>
          </button>
        </div>
      )}

      <dialog ref={cartWindow} className="cart" aria-label="Your cart" onClick={handleTap}>
        <div className="cart-panel">
          <div className="cart-head">
            <h2>Your cart</h2>
            <button type="button" className="secondary" onClick={() => cartWindow.current.close()}>
              Close
            </button>
          </div>

          {isOrdered && (
            <div className="thank-you" role="status">
              <h3>Thank you!</h3>
              <p>Your order is placed. Enjoy your food.</p>
            </div>
          )}

          {!isOrdered && itemCount === 0 && (
            <p className="cart-empty">Your cart is empty. Add a dish from the menu to start.</p>
          )}

          {itemCount > 0 && (
            <>
              <ul className="cart-lines">
                {cartDishes.map((dish) => (
                  <li key={dish.id}>
                    <div className="line-text">
                      <h3>{dish.name}</h3>
                      <p>{dish.size}, {formatPrice(dish.price)} each</p>
                    </div>
                    <QuantityButtons
                      dish={dish}
                      quantity={quantities[dish.id]}
                      onChange={onChange}
                    />
                    <strong className="line-total">
                      {formatPrice(dish.price * quantities[dish.id])}
                    </strong>
                  </li>
                ))}
              </ul>

              <div className="cart-foot">
                <p className="total" aria-live="polite">
                  <span>Total for {itemText}</span>
                  <strong>{formatPrice(total)}</strong>
                </p>
                <div className="cart-buttons">
                  <button type="button" className="secondary" onClick={onEmpty}>
                    Empty cart
                  </button>
                  <button type="button" className="order" onClick={orderNow}>
                    Order now
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  )
}
