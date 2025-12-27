import React, { useEffect, useState } from "react";
import Layout from "../components/Layout/Layout";

const SearchRecipe = () => {
  const [recipeName, setRecipeName] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setAnimate(true);
    }, 100);
  }, []);

  const convertToMinutes = (timeStr) => {
    if (!timeStr) return "N/A";
    const parts = timeStr.split(":");
    if (parts.length !== 2) return "N/A";
    const hours = parseInt(parts[0], 10);
    const minutes = parseInt(parts[1], 10);
    if (isNaN(hours) || isNaN(minutes)) return "N/A";
    return hours * 60 + minutes;
  };

  const handleSearch = async () => {
    if (!recipeName.trim()) {
      alert("Please enter a recipe name");
      return;
    }

    setLoading(true);
    setError("");
    setRecipes([]);

    try {
      const response = await fetch(
        `http://localhost:8080/recipe/searchByName/${encodeURIComponent(
          recipeName.trim()
        )}`
      );

      if (!response.ok) {
        throw new Error("Recipe not found");
      }

      const data = await response.json();

      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("No recipes found");
      }

      // Filter valid recipes and remove duplicates
      const validRecipes = data.filter(
        (r) => r.id !== undefined && r.id !== null
      );

      const uniqueRecipes = Array.from(
        new Map(
          validRecipes.map((recipe) => [
            recipe.title.toLowerCase(),
            recipe,
          ])
        ).values()
      );

      setRecipes(uniqueRecipes);
    } catch (err) {
      console.error("Error fetching recipe:", err);
      setError("Recipe not Exist Please Add Your Recipe First :-)");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div style={styles.wrapper}>
        <div
          style={{
            ...styles.container,
            ...(animate ? styles.slideIn : styles.hidden),
          }}
        >
          <div style={styles.shineOverlay}></div>

          <h2 style={styles.header}>Search Recipe</h2>
          <label style={styles.label}>
            Enter Recipe Name:
            <input
              type="text"
              placeholder="Enter recipe name"
              value={recipeName}
              onChange={(e) => setRecipeName(e.target.value)}
              style={styles.input}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
            />
          </label>
          <button
            onClick={handleSearch}
            style={styles.searchButton}
            disabled={loading}
          >
            {loading ? "Searching..." : "Search"}
          </button>

          {error && <div style={styles.error}>{error}</div>}

          {recipes.length > 0 && (
            <div>
              <h3 style={styles.subHeader}>Recipe Results</h3>
              {recipes.map((recipe, index) => (
                <div key={recipe.id || index} style={styles.recipeDetails}>
                  <p>
                    <strong>Title:</strong> {recipe.title || "N/A"}
                  </p>
                  <p>
                    <strong>Description:</strong> {recipe.description || "N/A"}
                  </p>
                  <p>
                    <strong>Instruction:</strong> {recipe.instruction || "N/A"}
                  </p>
                  <p>
                    <strong>Time:</strong> {convertToMinutes(recipe.time)}{" "}
                    minutes
                  </p>
                  <p>
                    <strong>Difficulty:</strong> {recipe.difficulty || "N/A"}
                  </p>

                  <h4>Ingredients:</h4>
                  {Array.isArray(recipe.ingredients) &&
                  recipe.ingredients.length > 0 ? (
                    <ul>
                      {recipe.ingredients.map((ingredient, i) => (
                        <li key={i}>
                          {ingredient.name || "Unknown"} -{" "}
                          {ingredient.quantity || "N/A"}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No ingredients available</p>
                  )}

                  <h4>Rating:</h4>
                  <p>Number of Raters: {recipe.rating?.noOfRaters ?? "N/A"}</p>
                  <p>Rating: {recipe.rating?.rating ?? "N/A"}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: "20px",
    overflow: "hidden",
  },
  container: {
    position: "relative",
    maxWidth: "600px",
    width: "100%",
    padding: "20px",
    backgroundColor: "rgba(208, 208, 208, 0.95)",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
    transform: "translateY(-100px)",
    opacity: 0,
    transition: "transform 1s ease, opacity 1s ease",
    overflow: "hidden",
    height: "auto",
  },
  slideIn: {
    transform: "translateY(0)",
    opacity: 1,
  },
  hidden: {
    transform: "translateY(-100px)",
    opacity: 0,
  },
  shineOverlay: {
    position: "absolute",
    top: 0,
    left: "-75%",
    width: "50%",
    height: "100%",
    background:
      "linear-gradient(120deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0.2) 100%)",
    transform: "skewX(-20deg)",
    animation: "shine 2s infinite",
    pointerEvents: "none",
  },
  header: {
    textAlign: "center",
    marginBottom: "20px",
    zIndex: 1,
    position: "relative",
  },
  label: {
    display: "block",
    marginBottom: "10px",
    fontWeight: "bold",
    zIndex: 1,
    position: "relative",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    zIndex: 1,
    position: "relative",
  },
  searchButton: {
    padding: "10px 15px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    width: "100%",
    marginTop: "10px",
    zIndex: 1,
    position: "relative",
  },
  error: {
    color: "red",
    marginTop: "20px",
    textAlign: "center",
  },
  recipeDetails: {
    marginTop: "20px",
    padding: "20px",
    backgroundColor: "#fff",
    borderRadius: "10px",
    border: "1px solid #ddd",
  },
  subHeader: {
    marginBottom: "10px",
    textDecoration: "underline",
  },
};

// Inject shine animation once
if (typeof window !== "undefined") {
  const styleSheet = document.styleSheets[0];
  const keyframes = `@keyframes shine {
      0% { left: -75%; }
      100% { left: 125%; }
    }`;
  if (![...styleSheet.cssRules].some((rule) => rule.name === "shine")) {
    styleSheet.insertRule(keyframes, styleSheet.cssRules.length);
  }
}

export default SearchRecipe;
