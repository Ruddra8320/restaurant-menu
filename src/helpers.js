import { categories, dishes } from './menu.js'

export function formatPrice(amount) {
  return '₹' + amount.toLocaleString('en-IN')
}

export function searchDishes(searchText) {
  const words = searchText.toLowerCase().trim().split(/\s+/)

  return dishes.filter((dish) => {
    const category = categories.find((item) => item.id === dish.category)
    const dishText = `${dish.name} ${dish.description} ${category.name}`.toLowerCase()
    return words.every((word) => dishText.includes(word))
  })
}
