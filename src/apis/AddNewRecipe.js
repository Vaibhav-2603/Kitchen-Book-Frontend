import React, { useState, useEffect } from "react";
import Layout from "../components/Layout/Layout";

const AddNewRecipe = ({ uuid }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    ingredients: [{ name: "", quantity: "" }],
    instruction: "",
    time: "",
    difficulty: "Medium",
    user_user_id: 1,
    rating: {
      noOfRaters: 0,
      rating: 0,
    },
  });

  const [slideIn, setSlideIn] = useState(false);

  useEffect(() => {
    setSlideIn(true);
  }, []);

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

    const timeRegex = /^([0-2][0-3]):([0-5][0-9]):([0-5][0-9])$/;
    if (!timeRegex.test(formData.time)) {
      alert("Invalid time format. Please use HH:MM:SS format.");
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/recipe/testuser1`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Failed to submit recipe:", errorData);
        alert(`Failed to submit recipe: ${errorData.message || "Unknown error"}`);
        return;
      }

      const result = await response.json();
      console.log("Recipe submitted successfully:", result);
      alert("Recipe added successfully!");
    } catch (error) {
      console.error("Error submitting recipe:", error);
      alert("Failed to submit recipe. Please try again later.");
    }
  };

  return (
    <Layout>
      <div style={styles.backgroundWrapper}>
        <form
          onSubmit={handleSubmit}
          style={{
            ...styles.form,
            animation: slideIn ? "slideInFromLeft 0.6s ease forwards" : "none",
          }}
          className="pop-up-hover form-shine"
        >
          <h2 style={styles.header}>Add New Recipe</h2>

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
          <button type="button" onClick={handleAddIngredient} style={styles.addButton}>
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
            Time (in HH:MM:SS format):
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
            Submit Recipe
          </button>
        </form>
      </div>

      <style>{`
        @keyframes slideInFromLeft {
          0% {
            opacity: 0;
            transform: translateX(-100%);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .pop-up-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .pop-up-hover:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
          z-index: 10;
          cursor: pointer;
        }
        .form-shine {
          position: relative;
          overflow: hidden;
        }
        .form-shine::before {
          content: "";
          position: absolute;
          top: 0;
          left: -75%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            120deg,
            rgba(255, 255, 255, 0.1) 0%,
            rgba(255, 255, 255, 0.4) 50%,
            rgba(255, 255, 255, 0.1) 100%
          );
          transform: skewX(-20deg);
        }
        .form-shine:hover::before {
          animation: shineEffect 1s ease-in-out;
        }
        @keyframes shineEffect {
          0% {
            left: -75%;
          }
          100% {
            left: 125%;
          }
        }
      `}</style>
    </Layout>
  );
};

const styles = {
  backgroundWrapper: {
    minHeight: "100vh",
    padding: "40px 0",
    backgroundImage: "url('/KitchenBg1.jpg')",
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  form: {
    maxWidth: "600px",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    backgroundColor: "#f2c763", // off-white yellowish
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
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
  },
  textarea: {
    width: "100%",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  select: {
    width: "100%",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  ingredientRow: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    marginBottom: "10px",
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
  },
  submitButton: {
    marginTop: "20px",
    padding: "10px 15px",
    backgroundColor: "#007BFF",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  subHeader: {
    margin: "20px 0 10px",
    textDecoration: "underline",
  },
};

export default AddNewRecipe;
