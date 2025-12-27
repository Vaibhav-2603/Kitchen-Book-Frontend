export const getAllRecipes = async () => {
    try {
      const response = await fetch('http://localhost:8080/recipe/getall');
      if (!response.ok) {
        throw new Error('Failed to retrieve all recipes');
      }
      const data = await response.json();
      console.log('All recipes:', data);
      return data;
    } catch (error) {
      console.error('Error retrieving all recipes:', error);
    }
  };
  