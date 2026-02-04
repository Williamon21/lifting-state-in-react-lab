// src/components/IngredientList/IngredientList.jsx
import Ingredient from '../Ingredient/Ingredient.jsx'

const IngredientList = ({availableIngredients, addToBurgers}) => {
  return (
    <div>
      <ul>
        <h2>Available Ingredients</h2>
        {availableIngredients.map((ingredient, index) => (
          <Ingredient key={index} ingredient={ingredient} onClick={() => addToBurgers(ingredient)} isAvailIngredient={true} />
        ))}
      </ul>
    </div>
  )
};

export default IngredientList;