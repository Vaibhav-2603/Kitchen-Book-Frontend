import React, { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";

const UpdateRecipe = ({ uuid, recipeId }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    ingredients: [{ name: "", quantity: "" }],
    instruction: "",
    time: "",
    difficulty: "Medium",
    rating: {
      noOfRaters: 0,
      rating: 0,
    },
  });

  const [slideIn, setSlideIn] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/recipe/${uuid}/${recipeId}`
        );
        if (!response.ok) throw new Error("Failed to fetch recipe data");
        const data = await response.json();
        setFormData(data);
      } catch (error) {
        console.error("Error fetching recipe:", error);
        alert("Error fetching recipe data.");
      }
    };

    if (recipeId) {
      fetchRecipe();
    }

    setSlideIn(true);
  }, [uuid, recipeId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleIngredientChange = (index, e) => {
    const { name, value } = e.target;
    const updatedIngredients = formData.ingredients.map((ingredient, i) =>
      i === index ? { ...ingredient, [name]: value } : ingredient
    );
    setFormData({ ...formData, ingredients: updatedIngredients });
  };

  const handleAddIngredient = () => {
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, { name: "", quantity: "" }],
    });
  };

  const handleRemoveIngredient = (index) => {
    const updatedIngredients = formData.ingredients.filter((_, i) => i !== index);
    setFormData({ ...formData, ingredients: updatedIngredients });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const timeRegex = /^([0-2][0-9]):([0-5][0-9]):([0-5][0-9])$/;
    if (!timeRegex.test(formData.time)) {
      alert("Invalid time format. Please use HH:MM:SS format.");
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/recipe/${uuid}/${recipeId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Failed to update recipe:", errorData);
        alert(`Failed to update recipe: ${errorData.message || "Unknown error"}`);
        return;
      }

      alert("Recipe updated successfully!");
    } catch (error) {
      console.error("Error updating recipe:", error);
      alert("Failed to update recipe. Please try again later.");
    }
  };

  return (
    <Layout>
      <div style={styles.pageWrapper}>
        <div style={styles.container}>
          <div
            style={{
              ...styles.formContainer,
              ...(!slideIn ? styles.formHidden : styles.formVisible),
              ...(isHovered ? styles.formHover : {}),
              position: "relative",
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div style={styles.shineOverlay}></div>
            <form onSubmit={handleSubmit} style={styles.form}>
              <h2 style={styles.header}>Update Recipe</h2>

              <label style={styles.label}>
                Title:
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter recipe title"
                  style={styles.input}
                />
              </label>

              <label style={styles.label}>
                Description:
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter recipe description"
                  style={styles.textarea}
                />
              </label>

              <h3 style={styles.subHeader}>Ingredients</h3>
              {formData.ingredients.map((ingredient, index) => (
                <div key={index} style={styles.ingredientRow}>
                  <label style={styles.label}>
                    Ingredient Name:
                    <input
                      type="text"
                      name="name"
                      value={ingredient.name}
                      onChange={(e) => handleIngredientChange(index, e)}
                      placeholder="Enter ingredient name"
                      style={styles.input}
                    />
                  </label>
                  <label style={styles.label}>
                    Quantity:
                    <input
                      type="text"
                      name="quantity"
                      value={ingredient.quantity}
                      onChange={(e) => handleIngredientChange(index, e)}
                      placeholder="Enter quantity"
                      style={styles.input}
                    />
                  </label>
                  {formData.ingredients.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveIngredient(index)}
                      style={styles.removeButton}
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddIngredient}
                style={styles.addButton}
              >
                Add Ingredient
              </button>

              <label style={styles.label}>
                Instruction:
                <textarea
                  name="instruction"
                  value={formData.instruction}
                  onChange={handleChange}
                  placeholder="Enter cooking instructions"
                  style={styles.textarea}
                />
              </label>

              <label style={styles.label}>
                Time (in format HH:MM:SS):
                <input
                  type="text"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  placeholder="Enter preparation time"
                  style={styles.input}
                />
              </label>

              <label style={styles.label}>
                Difficulty:
                <select
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleChange}
                  style={styles.select}
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </label>

              <h3 style={styles.subHeader}>Rating</h3>
              <label style={styles.label}>
                Number of Raters:
                <input
                  type="number"
                  name="noOfRaters"
                  value={formData.rating.noOfRaters}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      rating: {
                        ...formData.rating,
                        noOfRaters: e.target.value,
                      },
                    })
                  }
                  style={styles.input}
                />
              </label>
              <label style={styles.label}>
                Rating:
                <input
                  type="number"
                  name="rating"
                  value={formData.rating.rating}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      rating: {
                        ...formData.rating,
                        rating: e.target.value,
                      },
                    })
                  }
                  style={styles.input}
                />
              </label>

              <button type="submit" style={styles.submitButton}>
                Update Recipe
              </button>
            </form>
          </div>

          <div style={{ ...styles.imageContainer, position: "relative" }}>
            <div style={styles.shineOverlay}></div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

const styles = {
  pageWrapper: {
    position: "relative",
    overflow: "hidden",
  },
  container: {
    display: "flex",
    minHeight: "100vh",
    position: "relative",
    zIndex: 20,
  },
  formContainer: {
    flex: 0.4,
    padding: "40px",
    backgroundColor: "#5E5E5E",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "transform 0.3s ease, box-shadow 0.3s ease, opacity 0.6s ease-out",
    cursor: "pointer",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  formHidden: {
    transform: "translateY(100px)",
    opacity: 0,
  },
  formVisible: {
    transform: "translateY(0)",
    opacity: 1,
  },
  formHover: {
    transform: "scale(1.05)",
    boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
  },
  form: {
    maxWidth: "100%",
    width: "100%",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    backgroundColor: "#D3D3D3",
  },
  imageContainer: {
    flex: 0.6,
    backgroundImage: "url('/kitchenbg7.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderRadius: "0 10px 10px 0",
  },
  header: {
    textAlign: "center",
    marginBottom: "20px",
  },
  label: {
    display: "block",
    marginBottom: "10px",
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  select: {
    width: "100%",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px",
  },
  ingredientRow: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    marginBottom: "10px",
    flexWrap: "wrap",
  },
  addButton: {
    display: "block",
    marginTop: "10px",
    padding: "10px 15px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  removeButton: {
    padding: "5px 10px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    height: "40px",
  },
  submitButton: {
    marginTop: "20px",
    padding: "10px 15px",
    backgroundColor: "#007BFF",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "18px",
  },
  subHeader: {
    margin: "20px 0 10px",
    textDecoration: "underline",
  },
  shineOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background:
      "linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.03), transparent)",
    animation: "shineMove 15s infinite",
    zIndex: 5,
    pointerEvents: "none",
    borderRadius: "10px",
  },
};

// Inject shine animation keyframes
const injectKeyframes = () => {
  if (typeof window !== "undefined") {
    const styleId = "shine-keyframes";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.innerHTML = `
        @keyframes shineMove {
          0% {
            transform: translateX(-100%);
          }
          50% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
      `;
      document.head.appendChild(style);
    }
  }
};

injectKeyframes();

export default UpdateRecipe;
