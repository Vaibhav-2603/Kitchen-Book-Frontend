import React, { useState, useEffect } from 'react';
import { getAllRecipes } from './GetAllRecipes'; // Importing API functions
import { addRecipe} from './AddNewRecipe'; // Importing API functions
import { getRecipe } from './GetRecipeById'; // Importing API functions

const RecipeApp = () => {
  const [recipes, setRecipes] = useState([]);
  const [newRecipe, setNewRecipe] = useState({ name: '', ingredients: [] });

  useEffect(() => {
    // Get all recipes when the component mounts
    const fetchRecipes = async () => {
      const data = await getAllRecipes();
      setRecipes(data);
    };

    fetchRecipes();
  }, []);

  const handleAddRecipe = async () => {
    const uuid = 'user-uuid'; // Replace with actual user UUID
    const addedRecipe = await addRecipe(newRecipe, uuid);
    setRecipes([...recipes, addedRecipe]); // Update state with the new recipe
  };

  const handleGetRecipe = async (id) => {
    const recipe = await getRecipe(id);
    console.log('Fetched recipe:', recipe);
  };

  return (
    <div>
      <h1>Recipe App</h1>

      <button onClick={handleAddRecipe}>Add Recipe</button>

      <button onClick={() => handleGetRecipe(1)}>Get Recipe with ID 1</button>

      <ul>
        {recipes.map((recipe) => (
          <li key={recipe.id}>{recipe.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default RecipeApp;
