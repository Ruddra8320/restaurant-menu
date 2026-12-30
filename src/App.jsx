import { useState } from 'react'
import { categories } from './menu.js'
import { searchDishes } from './helpers.js'
import SearchBar from './components/SearchBar.jsx'
import DishCard from './components/DishCard.jsx'
import Cart from './components/Cart.jsx'

export default function App() {
  const [searchText, setSearchText] = useState('')

  const [quantities, setQuantities] = useState({})

  function changeQuantity(dishId, newQuantity) {
    setQuantities((old) => ({ ...old, [dishId]: newQuantity }))
  }

  const foundDishes = searchDishes(searchText)

  const visibleCategories = categories.filter((category) =>
    foundDishes.some((dish) => dish.category === category.id),
  )

  return (
    <>
      <header className="masthead">
        <div className="wrap">
          <h1>Veg Kitchen</h1>
          <p>North Indian grills, slow curries and good desserts.</p>
        </div>
      </header>

      <SearchBar
        searchText={searchText}
        onSearch={setSearchText}
        categories={visibleCategories}
      />

      <main className="wrap">
        <p className="visually-hidden" role="status">
          {searchText && `${foundDishes.length} dishes found`}
        </p>

        {visibleCategories.map((category) => (
          <section key={category.id} id={category.id}>
            <h2>{category.name}</h2>
            <ul className="dishes">
              {foundDishes
                .filter((dish) => dish.category === category.id)
                .map((dish) => (
                  <DishCard
                    key={dish.id}
                    dish={dish}
                    quantity={quantities[dish.id] || 0}
                    onChange={changeQuantity}
                  />
                ))}
            </ul>
          </section>
        ))}

        {foundDishes.length === 0 && (
          <div className="empty">
            <h2>No dishes match “{searchText}”</h2>
            <p>Check the spelling or try a simpler word, such as “paneer”.</p>
            <button type="button" className="secondary" onClick={() => setSearchText('')}>
              Show the full menu
            </button>
          </div>
        )}
      </main>

      <Cart
        quantities={quantities}
        onChange={changeQuantity}
        onEmpty={() => setQuantities({})}
      />
    </>
  )
}
