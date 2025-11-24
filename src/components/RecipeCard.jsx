import RecipeHeader from './RecipeHeader'
import PreparationTime from './PreparationTime'
import IngredientsList from './IngredientsList'
import InstructionsList from './InstructionsList'
import NutritionInfo from './NutritionInfo'
import omelette from '../assets/omelette.jpg'

export default function RecipeCard() {
  return (
    <div className="recipe-card">
      <img src={omelette} alt="Omelette" className="recipe-image" />
      <RecipeHeader />
      <PreparationTime />
      <IngredientsList />
      <InstructionsList />
      <NutritionInfo />
    </div>
  )
}
