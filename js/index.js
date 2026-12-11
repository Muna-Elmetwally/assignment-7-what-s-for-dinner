// (Array of Objects)
var recipes = [
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    rating: 4.8,
    reviews: 234,
    difficulty: "Easy",
    category: "Italian",
  image: "images/download (2).jpg",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: ["400g spaghetti pasta", "3 eggs", "100g pecorino cheese", "150g pancetta"],
    steps: [
      "Boil the pasta in salted water",
      "Fry the pancetta until crispy",
      "Whisk eggs with grated cheese",
      "Toss pasta with pancetta, then add the egg mixture off the heat"
    ],
    nutrition: { calories: 520, protein: 28, carbs: 62, fat: 18, fiber: 3, sodium: 680 },
    tips: ["Use room temperature eggs for a smoother sauce consistency"]
  },
  {
    name: "Lemon Herb Roast Chicken",
    description: "Juicy chicken roasted with lemon, garlic and fresh herbs",
    rating: 4.6,
    reviews: 118,
    difficulty: "Medium",
    category: "Mediterranean",
  image: "images/download (1).jpg",
    prepTime: 50,
    cookTime: 60,
    servings: 4,
    ingredients: ["1 whole chicken", "2 lemons", "4 garlic cloves", "Fresh rosemary and thyme", "Salt and pepper"],
    steps: [
      "Season the chicken with salt, pepper and herbs",
      "Stuff the chicken with lemon and garlic",
      "Roast at 200°C until golden and cooked through"
    ],
    nutrition: { calories: 480, protein: 42, carbs: 4, fat: 30, fiber: 1, sodium: 520 },
    tips: ["Let the chicken rest for 10 minutes before carving"]
  },
  {
    name: "Vegetable Stir Fry",
    description: "Quick and colorful vegetables tossed in savory soy sauce",
    rating: 4.5,
    reviews: 89,
    difficulty: "Easy",
    category: "Asian",
  image: "images/Grilled Zucchini and Feta Chickpea Wrap with Herbed Yogurt.jpg",
    prepTime: 10,
    cookTime: 10,
    servings: 2,
    ingredients: ["1 bell pepper", "1 carrot", "1 cup broccoli", "2 tbsp soy sauce", "1 tbsp oil"],
    steps: [
      "Chop the vegetables",
      "Heat oil in a pan over high heat",
      "Stir fry the vegetables for 5 minutes",
      "Add soy sauce and serve hot"
    ],
    nutrition: { calories: 180, protein: 6, carbs: 22, fat: 8, fiber: 5, sodium: 890 },
    tips: ["Keep the heat high so the vegetables stay crisp"]
  }
];

// choose random recipe
function getRandomRecipe() {
  var index = Math.floor(Math.random() * recipes.length);
  return recipes[index];
}

// recipe
function showRecipe(recipe) {
  // image of food and reviews
  document.getElementById("foodImage").src = recipe.image;
  document.getElementById("foodImage").alt = recipe.name;
  document.getElementById("ratingAverage").textContent = recipe.rating;
  document.getElementById("ratingQuantity").textContent = "(" + recipe.reviews + " reviews)";

  //basic info
  document.getElementById("prepTime").textContent = recipe.prepTime + " min";
  document.getElementById("cookTime").textContent = recipe.cookTime + " min";
  document.getElementById("servings").textContent = recipe.servings + " people";
  document.getElementById("difficulty").textContent = recipe.difficulty;
  document.getElementById("category").textContent = recipe.category;
  document.getElementById("recipeName").textContent = recipe.name;
  document.getElementById("recipeDescription").textContent = recipe.description;

  // warning
  var warning = document.getElementById("timeWarning");
  if (recipe.prepTime > 45) {
    warning.classList.remove("d-none");
  } else {
    warning.classList.add("d-none");
  }

  
  var ingredientsHTML = "";
  for (var i = 0; i < recipe.ingredients.length; i++) {
    ingredientsHTML += '<li class="d-flex align-items-start mb-3">' +
      '<span class="num-circle me-3">' + (i + 1) + '</span>' +
      '<span class="text-dark">' + recipe.ingredients[i] + '</span>' +
      '</li>';
  }
  document.getElementById("ingredientsList").innerHTML = ingredientsHTML;

  // steps
  var stepsHTML = "";
  for (var j = 0; j < recipe.steps.length; j++) {
    stepsHTML += '<li class="d-flex align-items-start mb-4">' +
      '<span class="step-circle me-3">' + (j + 1) + '</span>' +
      '<p class="mb-0 pt-2 text-dark">' + recipe.steps[j] + '</p>' +
      '</li>';
  }
  document.getElementById("instructionsList").innerHTML = stepsHTML;

  // value of food
  document.getElementById("calories").textContent = recipe.nutrition.calories + " kcal";
  document.getElementById("protein").textContent = recipe.nutrition.protein + "g";
  document.getElementById("carbs").textContent = recipe.nutrition.carbs + "g";
  document.getElementById("fat").textContent = recipe.nutrition.fat + "g";
  document.getElementById("fiber").textContent = recipe.nutrition.fiber + "g";
  document.getElementById("sodium").textContent = recipe.nutrition.sodium + "mg";

  // advices
  var tipsHTML = "";
  for (var k = 0; k < recipe.tips.length; k++) {
    tipsHTML += '<div class="alert alert-warning d-flex align-items-start">' +
      '<i class="fa-solid fa-check-circle me-3 mt-1"></i>' +
      '<p class="mb-0">' + recipe.tips[k] + '</p>' +
      '</div>';
  }
  document.getElementById("tipsList").innerHTML = tipsHTML;
}

// button to: "Try Another Recipe" 
document.getElementById("tryAnotherBtn").addEventListener("click", function () {
  showRecipe(getRandomRecipe());
});

// awl  l page ma tft7 akhtar recepie randomly
showRecipe(getRandomRecipe());