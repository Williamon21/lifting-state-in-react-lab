// src/components/BurgerStack/BurgerStack.jsx
import Ingredient from "../Ingredient/Ingredient";

const BurgerStack = ({ stack, removeFromBurger }) => {
  return (
    <div>
      <h2>Burger Stack</h2>

      {stack.length === 0 ? (
        <p>No Ingredients</p>
      ) : (
        <ul>
          {stack.map((ingredient, index) => (
            <Ingredient
              key={index}
              ingredient={ingredient}
              onClick={() => removeFromBurger(ingredient)}
              isAvailIngredient={false}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default BurgerStack;