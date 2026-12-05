/* ==================== CATEGORIES DATA ==================== */
// Array of meal categories used for category cards, navigation links, and filtering
const CATEGORIES = [ // Begins CATEGORIES array
  { slug: "seasonal", name: "Seasonal", description: "Recipes tuned to the weather outside and the holidays ahead." }, // Category 1
  { slug: "vegan", name: "Vegan", description: "Plant-based meals and clever swaps that never taste like compromise." }, // Category 2
  { slug: "desserts", name: "Desserts", description: "Sweet treats, cakes and pastries worth the extra spoon." }, // Category 3
  { slug: "lunch", name: "Lunch", description: "Quick mid-day meals and meal-prep that reheats beautifully." }, // Category 4
  { slug: "dinner", name: "Dinner", description: "Hearty mains and family dinners for the end of the day." }, // Category 5
  { slug: "breakfast", name: "Breakfast", description: "Pancakes, egg dishes and smoothies to start things right." }, // Category 6
  { slug: "snacks", name: "Snacks", description: "Bite-sized treats and finger food for in-between moments." }, // Category 7
  { slug: "healthy", name: "Healthy", description: "High-protein bowls, fresh seafood and balanced plates." } // Category 8
]; // Ends CATEGORIES array

/* ==================== RECIPES DATA (1 PER CATEGORY TO START) ==================== */
// Master list of recipes; each recipe object automatically powers cards, search, filters, and its own recipe detail view
const DEFAULT_RECIPES = [ // Begins DEFAULT_RECIPES array
  { // Recipe 1: Dinner (also featured in Hero by default)
    id: "miso-butter-salmon", // Unique ID used in URLs (#recipe=miso-butter-salmon) and for removing recipes
    title: "Miso Butter Salmon", // Main recipe title
    category: "dinner", // Matches a category slug in CATEGORIES
    tags: ["#Dinner", "#Quick", "#Placeholder"], // Tag pills shown on card and detail page
    prepTime: "5 min", // Prep time display value
    cookTime: "12 min", // Cook time display value
    difficulty: "Easy", // Difficulty label
    baseServings: 4, // Default serving count for ingredient scaling
    image: "assets/miso-butter-salmon.jpg", // Image stored in /assets folder
    summary: "Caramelised miso glaze on a blushing salmon fillet, ready in fifteen minutes. Weeknight-fast, restaurant-good, and easy to follow.", // Short description
    ingredients: [ // Ingredient objects with numeric amount + unit + item so serving scaling works accurately
      { amount: 4, unit: "", item: "salmon fillets (placeholder)" }, // Ingredient 1
      { amount: 2, unit: "tbsp", item: "white miso paste (placeholder)" }, // Ingredient 2
      { amount: 2, unit: "tbsp", item: "unsalted butter (placeholder)" }, // Ingredient 3
      { amount: 1, unit: "tbsp", item: "honey or maple syrup (placeholder)" } // Ingredient 4
    ], // Ends ingredients array
    steps: [ // Step-by-step cooking instructions
      "Placeholder step 1: Whisk miso paste, melted butter, and honey in a small bowl.", // Step 1
      "Placeholder step 2: Sear salmon fillets in a skillet over medium-high heat until golden.", // Step 2
      "Placeholder step 3: Spoon glaze over the salmon during the final 2 minutes and serve warm." // Step 3
    ] // Ends steps array
  }, // Ends Recipe 1
  { // Recipe 2: Breakfast
    id: "shakshuka-with-feta", // Unique ID
    title: "Shakshuka with Feta", // Title
    category: "breakfast", // Category slug
    tags: ["#Breakfast", "#One-pan", "#Placeholder"], // Tags
    prepTime: "10 min", // Prep time
    cookTime: "25 min", // Cook time
    difficulty: "Medium", // Difficulty
    baseServings: 4, // Base servings
    image: "assets/shakshuka-feta.jpg", // Asset image path
    summary: "Eggs poached in a spiced tomato-pepper sauce, topped with creamy feta and fresh herbs (placeholder recipe).", // Summary
    ingredients: [ // Ingredients list
      { amount: 4, unit: "", item: "large eggs (placeholder)" }, // Ingredient 1
      { amount: 2, unit: "cups", item: "crushed tomatoes (placeholder)" }, // Ingredient 2
      { amount: 1, unit: "", item: "red bell pepper, diced (placeholder)" }, // Ingredient 3
      { amount: 80, unit: "g", item: "feta cheese, crumbled (placeholder)" } // Ingredient 4
    ], // Ends ingredients
    steps: [ // Method steps
      "Placeholder step 1: Sauté diced pepper and aromatics in olive oil until softened.", // Step 1
      "Placeholder step 2: Pour in crushed tomatoes and simmer until slightly thickened.", // Step 2
      "Placeholder step 3: Make small wells, crack in eggs, cover until set, and top with feta." // Step 3
    ] // Ends steps
  }, // Ends Recipe 2
  { // Recipe 3: Lunch
    id: "green-goddess-crunch-salad", // Unique ID
    title: "Green Goddess Crunch Salad", // Title
    category: "lunch", // Category slug
    tags: ["#Lunch", "#Meal-prep", "#Placeholder"], // Tags
    prepTime: "15 min", // Prep time
    cookTime: "0 min", // Cook time
    difficulty: "Easy", // Difficulty
    baseServings: 4, // Base servings
    image: "assets/green-goddess-salad.jpg", // Asset image path
    summary: "Crisp greens, cucumber, and fresh herbs tossed in a bright, creamy dressing for easy lunches (placeholder recipe).", // Summary
    ingredients: [ // Ingredients list
      { amount: 4, unit: "cups", item: "chopped greens and cabbage (placeholder)" }, // Ingredient 1
      { amount: 1, unit: "", item: "cucumber, diced (placeholder)" }, // Ingredient 2
      { amount: 1, unit: "", item: "ripe avocado, sliced (placeholder)" }, // Ingredient 3
      { amount: 0.5, unit: "cup", item: "herb dressing (placeholder)" } // Ingredient 4
    ], // Ends ingredients
    steps: [ // Method steps
      "Placeholder step 1: Prep and chop all crisp vegetables and greens into bite-sized pieces.", // Step 1
      "Placeholder step 2: Toss base ingredients together in a large mixing bowl.", // Step 2
      "Placeholder step 3: Drizzle with dressing right before serving so everything stays crunchy." // Step 3
    ] // Ends steps
  }, // Ends Recipe 3
  { // Recipe 4: Seasonal
    id: "roasted-tomato-basil-soup", // Unique ID
    title: "Roasted Tomato & Basil Soup", // Title
    category: "seasonal", // Category slug
    tags: ["#Seasonal", "#Cozy", "#Placeholder"], // Tags
    prepTime: "10 min", // Prep time
    cookTime: "45 min", // Cook time
    difficulty: "Easy", // Difficulty
    baseServings: 4, // Base servings
    image: "assets/roasted-tomato-soup.jpg", // Asset image path
    summary: "Slow-roasted tomatoes blended smooth with sweet basil for cozy weather days (placeholder recipe).", // Summary
    ingredients: [ // Ingredients list
      { amount: 8, unit: "", item: "roma tomatoes, halved (placeholder)" }, // Ingredient 1
      { amount: 3, unit: "cups", item: "vegetable or chicken broth (placeholder)" }, // Ingredient 2
      { amount: 0.5, unit: "cup", item: "fresh basil leaves (placeholder)" }, // Ingredient 3
      { amount: 2, unit: "tbsp", item: "olive oil (placeholder)" } // Ingredient 4
    ], // Ends ingredients
    steps: [ // Method steps
      "Placeholder step 1: Toss halved tomatoes with olive oil and roast until caramelized.", // Step 1
      "Placeholder step 2: Transfer roasted tomatoes and broth to a pot and simmer gently.", // Step 2
      "Placeholder step 3: Stir in basil and blend until velvety smooth before serving." // Step 3
    ] // Ends steps
  }, // Ends Recipe 4
  { // Recipe 5: Vegan
    id: "crispy-avocado-toast-bowl", // Unique ID
    title: "Crispy Avocado & Seed Toast", // Title
    category: "vegan", // Category slug
    tags: ["#Vegan", "#Plant-based", "#Placeholder"], // Tags
    prepTime: "8 min", // Prep time
    cookTime: "5 min", // Cook time
    difficulty: "Easy", // Difficulty
    baseServings: 2, // Base servings
    image: "assets/avocado-toast.jpg", // Asset image path
    summary: "Toasted rustic bread topped with smashed avocado, lemon, and toasted seeds (placeholder recipe).", // Summary
    ingredients: [ // Ingredients list
      { amount: 2, unit: "slices", item: "thick crusty bread (placeholder)" }, // Ingredient 1
      { amount: 1, unit: "", item: "ripe avocado (placeholder)" }, // Ingredient 2
      { amount: 1, unit: "tbsp", item: "lemon juice (placeholder)" }, // Ingredient 3
      { amount: 2, unit: "tbsp", item: "mixed toasted seeds (placeholder)" } // Ingredient 4
    ], // Ends ingredients
    steps: [ // Method steps
      "Placeholder step 1: Toast bread slices until golden and crisp.", // Step 1
      "Placeholder step 2: Mash avocado with lemon juice, salt, and pepper.", // Step 2
      "Placeholder step 3: Spread over toast and finish with toasted seeds." // Step 3
    ] // Ends steps
  }, // Ends Recipe 5
  { // Recipe 6: Desserts
    id: "dark-chocolate-berry-bark", // Unique ID
    title: "Dark Chocolate & Berry Bark", // Title
    category: "desserts", // Category slug
    tags: ["#Desserts", "#Sweet", "#Placeholder"], // Tags
    prepTime: "10 min", // Prep time
    cookTime: "5 min", // Cook time
    difficulty: "Easy", // Difficulty
    baseServings: 6, // Base servings
    image: "assets/chocolate-bark.jpg", // Asset image path
    summary: "Melted dark chocolate swirled and topped with fresh berries and sea salt (placeholder recipe).", // Summary
    ingredients: [ // Ingredients list
      { amount: 200, unit: "g", item: "dark chocolate, chopped (placeholder)" }, // Ingredient 1
      { amount: 1, unit: "cup", item: "fresh strawberries or raspberries (placeholder)" }, // Ingredient 2
      { amount: 1, unit: "tsp", item: "flaky sea salt (placeholder)" } // Ingredient 3
    ], // Ends ingredients
    steps: [ // Method steps
      "Placeholder step 1: Melt chopped chocolate gently until smooth and glossy.", // Step 1
      "Placeholder step 2: Spread thinly onto parchment paper and scatter sliced berries on top.", // Step 2
      "Placeholder step 3: Chill until firm, sprinkle sea salt, and break into pieces." // Step 3
    ] // Ends steps
  }, // Ends Recipe 6
  { // Recipe 7: Snacks
    id: "fluffy-honey-oat-pancakes", // Unique ID
    title: "Mini Cinnamon Oat Bites", // Title
    category: "snacks", // Category slug
    tags: ["#Snacks", "#Grab-and-go", "#Placeholder"], // Tags
    prepTime: "10 min", // Prep time
    cookTime: "10 min", // Cook time
    difficulty: "Easy", // Difficulty
    baseServings: 4, // Base servings
    image: "assets/banana-pancakes.jpg", // Asset image path
    summary: "Quick bite-sized snacks with warm cinnamon and tender texture for afternoon cravings (placeholder recipe).", // Summary
    ingredients: [ // Ingredients list
      { amount: 1.5, unit: "cups", item: "rolled oats (placeholder)" }, // Ingredient 1
      { amount: 2, unit: "", item: "ripe bananas (placeholder)" }, // Ingredient 2
      { amount: 1, unit: "tsp", item: "ground cinnamon (placeholder)" } // Ingredient 3
    ], // Ends ingredients
    steps: [ // Method steps
      "Placeholder step 1: Mash bananas and combine with oats and cinnamon in a bowl.", // Step 1
      "Placeholder step 2: Shape into bite-sized rounds on a lined baking sheet or skillet.", // Step 2
      "Placeholder step 3: Cook until golden and set, then cool slightly before serving." // Step 3
    ] // Ends steps
  }, // Ends Recipe 7
  { // Recipe 8: Healthy
    id: "morning-berry-protein-bowl", // Unique ID
    title: "Morning Berry Protein Bowl", // Title
    category: "healthy", // Category slug
    tags: ["#Healthy", "#High-protein", "#Placeholder"], // Tags
    prepTime: "7 min", // Prep time
    cookTime: "0 min", // Cook time
    difficulty: "Easy", // Difficulty
    baseServings: 2, // Base servings
    image: "assets/berry-smoothie.jpg", // Asset image path
    summary: "Thick, refreshing berry bowl topped with fresh fruit and crunchy seeds (placeholder recipe).", // Summary
    ingredients: [ // Ingredients list
      { amount: 1.5, unit: "cups", item: "mixed berries (placeholder)" }, // Ingredient 1
      { amount: 1, unit: "cup", item: "thick yogurt or high-protein base (placeholder)" }, // Ingredient 2
      { amount: 2, unit: "tbsp", item: "chia or hemp seeds (placeholder)" } // Ingredient 3
    ], // Ends ingredients
    steps: [ // Method steps
      "Placeholder step 1: Blend or stir the base with most of the berries until thick and smooth.", // Step 1
      "Placeholder step 2: Spoon into bowls and arrange remaining berries on top.", // Step 2
      "Placeholder step 3: Sprinkle seeds over the top and enjoy immediately." // Step 3
    ] // Ends steps
  } // Ends Recipe 8
]; // Ends DEFAULT_RECIPES array

/* ==================== ABOUT US DATA (GINA, MOM, MARTIN) ==================== */
// Stacked in exact requested order: Gina (The Owner), Mom (The Muse), Martin (The IT Guy)
const ABOUT_TEAM = [ // Begins ABOUT_TEAM array
  { // Person 1: Gina
    id: "gina", // Unique identifier
    heading: "About Me — Gina", // Heading text
    roleBadge: "The Owner", // Role label
    photo: "assets/about-gina.jpg", // Placeholder image in /assets
    bio: "Placeholder bio for Gina, the owner behind the kitchen and recipes. Edit this text anytime with Gina's story, cooking style, and favorite dishes.", // Bio text
    placeholderRecipeId: "miso-butter-salmon" // Linked placeholder recipe ID (edit later)
  }, // Ends Gina
  { // Person 2: Mom
    id: "mom", // Unique identifier
    heading: "Mom — The Muse", // Heading text
    roleBadge: "The Muse / The Inspiration", // Role label
    photo: "assets/about-mom.jpg", // Placeholder image in /assets
    bio: "Placeholder bio for Mom, the muse and inspiration who sparked the flavors, family table traditions, and warmth behind every meal.", // Bio text
    placeholderRecipeId: "roasted-tomato-basil-soup" // Linked placeholder recipe ID (edit later)
  }, // Ends Mom
  { // Person 3: Martin
    id: "martin", // Unique identifier
    heading: "Martin — The IT Guy", // Heading text
    roleBadge: "The IT Guy", // Role label
    photo: "assets/about-martin.jpg", // Placeholder image in /assets
    bio: "Placeholder bio for Martin, the IT guy handling the site build, layout, performance, and keeping all the recipe code running smoothly.", // Bio text
    placeholderRecipeId: "shakshuka-with-feta" // Linked placeholder recipe ID (edit later)
  } // Ends Martin
]; // Ends ABOUT_TEAM array

/* ==================== APPLICATION STATE ==================== */
const STORAGE_KEY = "scrumptious_recipes_v1"; // Key used to save edited/added/removed recipes in browser localStorage

let recipes = loadRecipesFromStorage(); // Active array of recipes currently rendered by the site
let activeCategory = "all"; // Currently selected category slug ("all" means no category filter)
let searchQuery = ""; // Current search box text (lowercased & trimmed)
let currentRecipeServings = 4; // Tracks serving count on the open recipe detail page

/* ==================== FAST ADD & REMOVE HELPERS ==================== */
/**
 * Saves the current `recipes` array into browser localStorage and re-renders the UI.
 */
function saveAndRefresh() { // Updates storage and refreshes visible views
  try { // Protects against storage quota/private mode errors
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes)); // Serializes recipes array to JSON string
  } catch (err) { // Logs error if storage is blocked
    console.warn("Could not save recipes to localStorage:", err); // Non-blocking warning
  } // Ends try/catch
  renderAll(); // Re-renders homepage/detail UI with updated recipes
} // Ends saveAndRefresh

/**
 * Fast helper to ADD a recipe from JS or browser console.
 * Example:
 * addRecipe({
 *   title: "Garlic Butter Shrimp",
 *   category: "dinner",
 *   prepTime: "5 min",
 *   cookTime: "8 min",
 *   difficulty: "Easy",
 *   image: "assets/shrimp.jpg",
 *   summary: "Fast skillet shrimp in garlic butter.",
 *   ingredients: [{ amount: 1, unit: "lb", item: "peeled shrimp" }],
 *   steps: ["Sear shrimp in garlic butter for 3-4 minutes until pink."]
 * });
 */
function addRecipe(newRecipeInput) { // Adds a recipe object quickly with sensible defaults
  const slugBase = (newRecipeInput.title || "recipe") // Uses provided title or fallback word
    .toLowerCase() // Converts to lowercase
    .trim() // Removes leading/trailing spaces
    .replace(/[^a-z0-9]+/g, "-") // Replaces spaces/punctuation with hyphens
    .replace(/^-+|-+$/g, ""); // Trims leading/trailing hyphens

  const uniqueId = newRecipeInput.id || `${slugBase}-${Date.now().toString().slice(-4)}`; // Ensures unique ID

  const recipeToAdd = { // Builds normalized recipe object
    id: uniqueId, // Unique recipe ID
    title: newRecipeInput.title || "Untitled Recipe", // Recipe title
    category: (newRecipeInput.category || "dinner").toLowerCase(), // Category slug
    tags: Array.isArray(newRecipeInput.tags) && newRecipeInput.tags.length > 0 // Uses custom tags if provided
      ? newRecipeInput.tags // Custom tags array
      : [`#${capitalizeWord(newRecipeInput.category || "Dinner")}`], // Fallback tag from category
    prepTime: newRecipeInput.prepTime || "10 min", // Default prep time
    cookTime: newRecipeInput.cookTime || "15 min", // Default cook time
    difficulty: newRecipeInput.difficulty || "Easy", // Default difficulty
    baseServings: Number(newRecipeInput.baseServings) || 4, // Default serving count
    image: newRecipeInput.image || "assets/miso-butter-salmon.jpg", // Default image in /assets
    summary: newRecipeInput.summary || "Delicious homemade recipe.", // Default summary
    ingredients: Array.isArray(newRecipeInput.ingredients) ? newRecipeInput.ingredients : [], // Ingredients array
    steps: Array.isArray(newRecipeInput.steps) ? newRecipeInput.steps : [] // Steps array
  }; // Ends recipeToAdd

  recipes.unshift(recipeToAdd); // Adds new recipe at the start of the list so it shows right away
  saveAndRefresh(); // Saves and updates page
  return recipeToAdd; // Returns created recipe object
} // Ends addRecipe

/**
 * Fast helper to REMOVE a recipe by its `id` (or by exact `title`).
 * Example: removeRecipe("miso-butter-salmon") or removeRecipe("Miso Butter Salmon")
 */
function removeRecipe(idOrTitle) { // Removes matching recipe from array
  const target = String(idOrTitle).toLowerCase().trim(); // Normalizes lookup string
  const initialLength = recipes.length; // Records count before removal

  recipes = recipes.filter( // Keeps every recipe that does NOT match id or title
    (item) => item.id.toLowerCase() !== target && item.title.toLowerCase() !== target // Comparison rule
  ); // Ends filter

  if (recipes.length < initialLength) { // True if at least one recipe was deleted
    saveAndRefresh(); // Saves updated list and refreshes UI
    return true; // Indicates deletion succeeded
  } // Ends if
  return false; // Indicates no matching recipe was found
} // Ends removeRecipe

/**
 * Resets recipes back to DEFAULT_RECIPES (clears localStorage overrides).
 */
function resetDefaultRecipes() { // Restores initial seed list
  localStorage.removeItem(STORAGE_KEY); // Removes saved edits from localStorage
  recipes = DEFAULT_RECIPES.map((r) => ({ ...r })); // Copies default recipes fresh
  renderAll(); // Re-renders page
} // Ends resetDefaultRecipes

// Expose helpers on window so you can call addRecipe(...) or removeRecipe(...) right in DevTools console
window.addRecipe = addRecipe; // Exposes addRecipe globally
window.removeRecipe = removeRecipe; // Exposes removeRecipe globally
window.resetDefaultRecipes = resetDefaultRecipes; // Exposes resetDefaultRecipes globally

/* ==================== STORAGE & UTILITY FUNCTIONS ==================== */
function loadRecipesFromStorage() { // Loads saved recipes if present, else default recipes
  try { // Safely reads localStorage
    const raw = localStorage.getItem(STORAGE_KEY); // Fetches JSON string
    if (!raw) return DEFAULT_RECIPES.map((r) => ({ ...r })); // Returns copy of defaults when empty
    const parsed = JSON.parse(raw); // Parses JSON string into array
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_RECIPES.map((r) => ({ ...r })); // Validates array
  } catch (err) { // Fallback if JSON is corrupted
    return DEFAULT_RECIPES.map((r) => ({ ...r })); // Returns default recipes
  } // Ends try/catch
} // Ends loadRecipesFromStorage

function capitalizeWord(str) { // Capitalizes first letter of a word
  if (!str) return ""; // Handles empty string safely
  return str.charAt(0).toUpperCase() + str.slice(1); // Uppercases index 0 + rest of string
} // Ends capitalizeWord

function formatScaledAmount(amount, scaleFactor) { // Scales ingredient quantities cleanly
  const scaled = amount * scaleFactor; // Multiplies base amount by serving ratio
  if (Number.isInteger(scaled)) return String(scaled); // Whole number returned directly (e.g., "4")
  const rounded = Math.round(scaled * 4) / 4; // Rounds to nearest quarter (0.25) for kitchen measurements
  return Number.isInteger(rounded) ? String(rounded) : String(rounded); // Returns formatted number
} // Ends formatScaledAmount

function escapeHtml(text) { // Prevents accidental HTML injection when inserting text strings
  const div = document.createElement("div"); // Temporary off-screen element
  div.textContent = text; // Assigns raw text safely
  return div.innerHTML; // Returns escaped HTML string
} // Ends escapeHtml

/* ==================== RENDERING FUNCTIONS ==================== */
function renderHero() { // Populates "Recipe of the week" hero section
  const featured = recipes[0] || DEFAULT_RECIPES[0]; // Uses first recipe in array as featured recipe
  if (!featured) return; // Guard if recipes array is completely empty

  document.getElementById("heroTitle").textContent = featured.title; // Sets hero title
  document.getElementById("heroSummary").textContent = featured.summary; // Sets hero summary
  document.getElementById("heroPrep").textContent = featured.prepTime; // Sets prep time
  document.getElementById("heroCook").textContent = featured.cookTime; // Sets cook time
  document.getElementById("heroDifficulty").textContent = featured.difficulty; // Sets difficulty

  const heroImg = document.getElementById("heroImage"); // Selects hero <img>
  heroImg.src = featured.image; // Points to image in /assets
  heroImg.alt = featured.title; // Sets accessible alt text

  const cookBtn = document.getElementById("heroCookBtn"); // "Cook this recipe" CTA button
  cookBtn.onclick = () => openRecipePage(featured.id); // Opens dedicated detail view for featured recipe
} // Ends renderHero

function renderCategories() { // Renders "Find your next meal" category cards
  const grid = document.getElementById("categoryGrid"); // Target container
  grid.innerHTML = ""; // Clears previous cards before re-rendering

  CATEGORIES.forEach((cat) => { // Loops through each category
    const card = document.createElement("button"); // Creates clickable card button
    card.type = "button"; // Prevents form submit behavior
    card.className = `category-card ${activeCategory === cat.slug ? "active" : ""}`; // Highlights active category
    card.innerHTML = `
      <span class="category-name">${escapeHtml(cat.name)}</span>
      <span class="category-desc">${escapeHtml(cat.description)}</span>
    `; // Populates category title and description
    card.addEventListener("click", () => { // Filtering behavior when clicked
      activeCategory = activeCategory === cat.slug ? "all" : cat.slug; // Toggles filter on/off
      showHomeView(); // Ensures homepage view is displayed
      renderRecipesGrid(); // Updates recipe cards
      renderCategories(); // Updates active card highlight
      document.getElementById("recipes-section").scrollIntoView({ behavior: "smooth" }); // Scrolls to filtered recipes
    }); // Ends click listener
    grid.appendChild(card); // Appends category card to grid
  }); // Ends CATEGORIES.forEach
} // Ends renderCategories

function getFilteredRecipes() { // Filters recipes by activeCategory and searchQuery
  return recipes.filter((recipe) => { // Returns recipes matching both filters
    const matchesCategory = activeCategory === "all" || recipe.category === activeCategory; // Category check
    if (!matchesCategory) return false; // Excludes non-matching category

    if (!searchQuery) return true; // If no search text, keep recipe
    const haystack = [ // Combined searchable fields
      recipe.title, // Title
      recipe.category, // Category
      recipe.summary, // Summary
      ...(recipe.tags || []), // Tags
      ...(recipe.ingredients || []).map((ing) => ing.item) // Ingredient names
    ]
      .join(" ") // Joins fields into single string
      .toLowerCase(); // Case-insensitive search

    return haystack.includes(searchQuery); // True if search term appears anywhere in recipe text
  }); // Ends filter
} // Ends getFilteredRecipes

function renderRecipesGrid() { // Renders "Fresh from the kitchen" recipe cards
  const grid = document.getElementById("recipeGrid"); // Target container
  const banner = document.getElementById("filterBanner"); // Filter status banner
  const filterText = document.getElementById("activeFilterText"); // Active filter label
  const filterCount = document.getElementById("activeFilterCount"); // Match count label

  const filtered = getFilteredRecipes(); // Gets matching recipes
  const hasFilter = activeCategory !== "all" || searchQuery.length > 0; // Checks if any filter is active

  if (hasFilter) { // Shows filter bar when filtering/searching
    banner.classList.remove("hidden"); // Unhides banner
    const catObj = CATEGORIES.find((c) => c.slug === activeCategory); // Finds category object if set
    const parts = []; // Builds descriptive filter label
    if (catObj) parts.push(`Category: ${catObj.name}`); // Adds category name
    if (searchQuery) parts.push(`Search: "${searchQuery}"`); // Adds search term
    filterText.textContent = parts.join(" • ") || "Filtered Recipes"; // Displays active filter summary
    filterCount.textContent = `(${filtered.length} ${filtered.length === 1 ? "recipe" : "recipes"})`; // Displays count
  } else { // Hides banner when showing unfiltered recipes
    banner.classList.add("hidden"); // Hides banner
  } // Ends if/else

  grid.innerHTML = ""; // Clears existing cards

  if (filtered.length === 0) { // Empty state when nothing matches
    grid.innerHTML = `
      <div class="empty-state">
        <h3>No matching recipes found</h3>
        <p>Try clearing your search or switching to another category.</p>
        <button type="button" class="btn btn-primary btn-sm" id="emptyResetBtn">Reset filters</button>
      </div>
    `; // Renders empty message
    const emptyBtn = document.getElementById("emptyResetBtn"); // Reset button inside empty state
    if (emptyBtn) emptyBtn.addEventListener("click", clearAllFilters); // Attaches reset handler
    return; // Stops here since there are no cards to loop through
  } // Ends empty state check

  filtered.forEach((recipe) => { // Loops through matching recipes
    const card = document.createElement("article"); // Semantic article card
    card.className = "recipe-card"; // Card class
    card.setAttribute("tabindex", "0"); // Makes card keyboard-focusable
    card.setAttribute("role", "button"); // Announces card as interactive
    card.setAttribute("aria-label", `Open ${recipe.title} recipe`); // Screen reader label

    const tagsHtml = (recipe.tags || []) // Maps tags into pill spans
      .map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`) // Single tag pill
      .join(""); // Joins tag pills

    card.innerHTML = `
      <div class="recipe-card-img-wrap">
        <img src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipe.title)}" class="recipe-card-img" loading="lazy" />
      </div>
      <div class="recipe-card-body">
        <div class="tag-list">${tagsHtml}</div>
        <h3 class="recipe-card-title">${escapeHtml(recipe.title)}</h3>
        <p class="recipe-card-desc">${escapeHtml(recipe.summary)}</p>
        <div class="recipe-card-meta">
          <span>Prep: ${escapeHtml(recipe.prepTime)}</span>
          <span>Cook: ${escapeHtml(recipe.cookTime)}</span>
          <span>${escapeHtml(recipe.difficulty)}</span>
        </div>
      </div>
    `; // Populates card HTML

    const openDetail = () => openRecipePage(recipe.id); // Opens this recipe's detail view
    card.addEventListener("click", openDetail); // Click opens detail page
    card.addEventListener("keydown", (e) => { // Keyboard Enter/Space opens detail page
      if (e.key === "Enter" || e.key === " ") { // Checks activation keys
        e.preventDefault(); // Prevents page scroll on Space
        openDetail(); // Opens detail view
      } // Ends key check
    }); // Ends keydown listener

    grid.appendChild(card); // Appends card to grid
  }); // Ends filtered.forEach
} // Ends renderRecipesGrid

function renderAboutSection() { // Renders stacked About Us cards (Gina, Mom, Martin)
  const stack = document.getElementById("aboutStack"); // Target container
  stack.innerHTML = ""; // Clears existing cards

  ABOUT_TEAM.forEach((member) => { // Loops through Gina, Mom, and Martin in order
    const linkedRecipe = // Finds placeholder recipe linked to this person
      recipes.find((r) => r.id === member.placeholderRecipeId) || recipes[0]; // Fallback to first recipe

    const card = document.createElement("article"); // Card element for team member
    card.className = "about-card"; // Applies stacked bio card styling

    card.innerHTML = `
      <img src="${escapeHtml(member.photo)}" alt="${escapeHtml(member.heading)}" class="about-photo" loading="lazy" />
      <div class="about-content">
        <span class="about-role-badge">${escapeHtml(member.roleBadge)}</span>
        <h3 class="about-name">${escapeHtml(member.heading)}</h3>
        <p class="about-bio">${escapeHtml(member.bio)}</p>
        ${
          linkedRecipe
            ? `<button type="button" class="about-recipe-link" data-recipe-id="${escapeHtml(linkedRecipe.id)}">
                 Placeholder recipe: ${escapeHtml(linkedRecipe.title)} &rarr;
               </button>`
            : ""
        }
      </div>
    `; // Populates bio card HTML

    const recipeBtn = card.querySelector(".about-recipe-link"); // Selects linked placeholder recipe button
    if (recipeBtn) { // Attaches click handler to open linked placeholder recipe
      recipeBtn.addEventListener("click", () => openRecipePage(recipeBtn.dataset.recipeId)); // Opens recipe view
    } // Ends if

    stack.appendChild(card); // Appends member card to vertical stack
  }); // Ends ABOUT_TEAM.forEach
} // Ends renderAboutSection

function renderFooterCategories() { // Populates category links in the footer columns
  const col1 = document.getElementById("footerCategoriesCol1"); // First footer category list
  const col2 = document.getElementById("footerCategoriesCol2"); // Second footer category list
  col1.innerHTML = ""; // Clears col 1
  col2.innerHTML = ""; // Clears col 2

  const midpoint = Math.ceil(CATEGORIES.length / 2); // Splits categories evenly across two columns

  CATEGORIES.forEach((cat, index) => { // Loops through categories with index
    const li = document.createElement("li"); // List item
    const link = document.createElement("a"); // Category link
    link.href = "#recipes-section"; // Jumps to recipes section
    link.textContent = cat.name; // Category name
    link.addEventListener("click", (e) => { // Filters by clicked category
      e.preventDefault(); // Prevents default jump before setting filter
      activeCategory = cat.slug; // Sets active category
      showHomeView(); // Shows homepage
      renderRecipesGrid(); // Updates recipe cards
      renderCategories(); // Updates active state
      document.getElementById("recipes-section").scrollIntoView({ behavior: "smooth" }); // Scrolls to grid
    }); // Ends click listener
    li.appendChild(link); // Puts link inside li
    if (index < midpoint) { // First half goes to col 1
      col1.appendChild(li); // Appends to column 1
    } else { // Second half goes to col 2
      col2.appendChild(li); // Appends to column 2
    } // Ends if/else
  }); // Ends CATEGORIES.forEach
} // Ends renderFooterCategories

/* ==================== SINGLE RECIPE PAGE / DETAIL VIEW ==================== */
function openRecipePage(recipeId) { // Loads a single recipe into the detail view
  const recipe = recipes.find((r) => r.id === recipeId) || recipes[0]; // Finds matching recipe
  if (!recipe) return; // Guard if none exist

  currentRecipeServings = recipe.baseServings || 4; // Resets serving count to recipe default
  window.location.hash = `recipe=${encodeURIComponent(recipe.id)}`; // Updates URL hash so recipe has its own link

  document.getElementById("homeView").classList.add("hidden"); // Hides homepage view
  document.getElementById("recipeDetailView").classList.remove("hidden"); // Shows recipe detail view

  document.getElementById("detailBreadcrumbTitle").textContent = recipe.title; // Breadcrumb title
  document.getElementById("detailTitle").textContent = recipe.title; // Main recipe heading
  document.getElementById("detailDescription").textContent = recipe.summary; // Recipe summary
  document.getElementById("detailPrep").textContent = recipe.prepTime; // Prep time
  document.getElementById("detailCook").textContent = recipe.cookTime; // Cook time
  document.getElementById("detailDifficulty").textContent = recipe.difficulty; // Difficulty

  const catObj = CATEGORIES.find((c) => c.slug === recipe.category); // Looks up category object
  document.getElementById("detailCategory").textContent = catObj ? catObj.name : capitalizeWord(recipe.category); // Category pill

  const detailImg = document.getElementById("detailImage"); // Detail photo element
  detailImg.src = recipe.image; // Sets image path
  detailImg.alt = recipe.title; // Sets alt text

  const tagsContainer = document.getElementById("detailTags"); // Tag pills container
  tagsContainer.innerHTML = (recipe.tags || []) // Renders recipe tags
    .map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`) // Pill span
    .join(""); // Joins tags

  renderIngredientsAndSteps(recipe); // Renders scalable ingredients and numbered steps
  renderRelatedRecipes(recipe); // Renders "You might also like" cards
  window.scrollTo({ top: 0, behavior: "smooth" }); // Scrolls smoothly to top of recipe page
} // Ends openRecipePage

function renderIngredientsAndSteps(recipe) { // Populates scaled ingredients and method steps
  const baseServings = recipe.baseServings || 4; // Original serving count
  const scaleFactor = currentRecipeServings / baseServings; // Multiplier for ingredient amounts

  document.getElementById("servingCount").textContent = String(currentRecipeServings); // Displays current servings
  document.getElementById("servingNote").textContent = // Updates serving helper caption
    `Quantities scale automatically. Originally written for ${baseServings} servings.`; // Caption string

  const ingList = document.getElementById("detailIngredients"); // Ingredients <ul>
  ingList.innerHTML = ""; // Clears old list items

  (recipe.ingredients || []).forEach((ing, idx) => { // Loops through ingredients
    const scaledAmt = formatScaledAmount(ing.amount, scaleFactor); // Calculates scaled quantity
    const unitPart = ing.unit ? ` ${escapeHtml(ing.unit)}` : ""; // Adds unit with space if present
    const formattedLine = `${scaledAmt}${unitPart} ${escapeHtml(ing.item)}`.trim(); // Full ingredient string

    const li = document.createElement("li"); // List item
    const label = document.createElement("label"); // Clicking label checks/unchecks ingredient
    label.className = "ingredient-item"; // Row style

    const checkbox = document.createElement("input"); // Checkbox input
    checkbox.type = "checkbox"; // Checkbox type
    checkbox.className = "ingredient-checkbox"; // Checkbox style
    checkbox.id = `ing-${recipe.id}-${idx}`; // Unique checkbox ID

    const span = document.createElement("span"); // Ingredient text span
    span.className = "ingredient-text"; // Text style
    span.textContent = formattedLine; // Sets scaled ingredient text

    checkbox.addEventListener("change", () => { // Strikes through text when checked
      span.classList.toggle("checked", checkbox.checked); // Toggles strike-through class
    }); // Ends change listener

    label.appendChild(checkbox); // Adds checkbox to label
    label.appendChild(span); // Adds ingredient text to label
    li.appendChild(label); // Adds label to li
    ingList.appendChild(li); // Adds li to ul
  }); // Ends ingredients loop

  const methodList = document.getElementById("detailMethod"); // Method <ol>
  methodList.innerHTML = ""; // Clears old steps

  (recipe.steps || []).forEach((stepText, index) => { // Loops through steps
    const li = document.createElement("li"); // Step list item
    li.className = "method-step"; // Step card class
    li.innerHTML = `
      <span class="step-badge">${index + 1}</span>
      <p class="step-text">${escapeHtml(stepText)}</p>
    `; // Step number badge + instruction text
    methodList.appendChild(li); // Appends step to <ol>
  }); // Ends steps loop

  // Wire serving stepper buttons for the currently open recipe
  document.getElementById("decreaseServingsBtn").onclick = () => { // Decrement servings handler
    if (currentRecipeServings > 1) { // Prevents going below 1 serving
      currentRecipeServings -= 1; // Decreases count by 1
      renderIngredientsAndSteps(recipe); // Re-scales ingredients immediately
    } // Ends min check
  }; // Ends decrease handler

  document.getElementById("increaseServingsBtn").onclick = () => { // Increment servings handler
    currentRecipeServings += 1; // Increases count by 1
    renderIngredientsAndSteps(recipe); // Re-scales ingredients immediately
  }; // Ends increase handler
} // Ends renderIngredientsAndSteps

function renderRelatedRecipes(currentRecipe) { // Renders up to 3 "You might also like" cards
  const relatedGrid = document.getElementById("relatedGrid"); // Target container
  relatedGrid.innerHTML = ""; // Clears previous cards

  const candidates = recipes.filter((r) => r.id !== currentRecipe.id).slice(0, 3); // Picks up to 3 other recipes

  candidates.forEach((item) => { // Builds card for each related recipe
    const card = document.createElement("article"); // Card element
    card.className = "recipe-card"; // Reuses main recipe-card styling
    card.innerHTML = `
      <div class="recipe-card-img-wrap">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="recipe-card-img" loading="lazy" />
      </div>
      <div class="recipe-card-body">
        <h3 class="recipe-card-title">${escapeHtml(item.title)}</h3>
        <p class="recipe-card-desc">${escapeHtml(item.summary)}</p>
        <div class="recipe-card-meta">
          <span>Prep: ${escapeHtml(item.prepTime)}</span>
          <span>Cook: ${escapeHtml(item.cookTime)}</span>
          <span>${escapeHtml(item.difficulty)}</span>
        </div>
      </div>
    `; // Populates related card HTML
    card.addEventListener("click", () => openRecipePage(item.id)); // Opens clicked related recipe
    relatedGrid.appendChild(card); // Appends to related grid
  }); // Ends candidates.forEach
} // Ends renderRelatedRecipes

/* ==================== VIEW NAVIGATION & FILTERS ==================== */
function showHomeView() { // Switches back from recipe detail view to homepage view
  document.getElementById("recipeDetailView").classList.add("hidden"); // Hides detail view
  document.getElementById("homeView").classList.remove("hidden"); // Shows homepage view
  if (window.location.hash.startsWith("#recipe=")) { // Cleans recipe hash when going home
    history.replaceState(null, "", "#home"); // Updates hash without reloading page
  } // Ends hash check
} // Ends showHomeView

function clearAllFilters() { // Resets category filter and search box
  activeCategory = "all"; // Clears category filter
  searchQuery = ""; // Clears search query
  const searchInput = document.getElementById("searchInput"); // Search input element
  if (searchInput) searchInput.value = ""; // Empties input box
  renderCategories(); // Updates category active states
  renderRecipesGrid(); // Re-renders full recipe grid
} // Ends clearAllFilters

function renderAll() { // Master render function called on startup and after add/remove
  renderHero(); // Updates hero section
  renderCategories(); // Updates category cards
  renderRecipesGrid(); // Updates recipe cards grid
  renderAboutSection(); // Updates Gina, Mom, and Martin cards
  renderFooterCategories(); // Updates footer category links
} // Ends renderAll

/* ==================== INITIALIZATION & EVENT LISTENERS ==================== */
function initSite() { // Runs once DOM is ready
  document.getElementById("currentYear").textContent = String(new Date().getFullYear()); // Sets current year in footer

  // Search box live filtering
  document.getElementById("searchInput").addEventListener("input", (e) => { // Fires on every keystroke
    searchQuery = e.target.value.trim().toLowerCase(); // Normalizes search text
    showHomeView(); // Ensures grid is visible while searching
    renderRecipesGrid(); // Updates matching cards in real time
  }); // Ends search input listener

  // Clear filter & "See everything" buttons
  document.getElementById("clearFilterBtn").addEventListener("click", clearAllFilters); // Filter banner reset button
  document.getElementById("seeEverythingBtn").addEventListener("click", () => { // "See everything ->" button
    clearAllFilters(); // Shows all recipes
    document.getElementById("recipes-section").scrollIntoView({ behavior: "smooth" }); // Scrolls to grid
  }); // Ends seeEverythingBtn listener

  document.getElementById("heroBrowseBtn").addEventListener("click", () => { // Hero "Browse all recipes" button
    clearAllFilters(); // Resets any filter
    document.getElementById("recipes-section").scrollIntoView({ behavior: "smooth" }); // Scrolls to recipe cards
  }); // Ends heroBrowseBtn listener

  // Back button inside recipe detail page
  document.getElementById("backToHomeBtn").addEventListener("click", () => { // Returns to homepage
    showHomeView(); // Switches view
    document.getElementById("recipes-section").scrollIntoView({ behavior: "smooth" }); // Scrolls to recipe cards
  }); // Ends backToHomeBtn listener

  // Brand logo click returns to home
  document.getElementById("brandLogo").addEventListener("click", (e) => { // Logo click handler
    e.preventDefault(); // Prevents default anchor jump
    clearAllFilters(); // Resets filters
    showHomeView(); // Shows homepage
    window.scrollTo({ top: 0, behavior: "smooth" }); // Scrolls to top
  }); // Ends brandLogo listener

  // Support direct hash links like #recipe=shakshuka-with-feta on page load or browser back/forward
  const handleHashChange = () => { // Syncs view with URL hash
    const hash = window.location.hash || ""; // Reads current hash
    if (hash.startsWith("#recipe=")) { // Checks if URL points to a recipe
      const recipeId = decodeURIComponent(hash.replace("#recipe=", "")); // Extracts recipe ID
      openRecipePage(recipeId); // Opens that recipe detail page
    } else { // Any other hash or empty hash
      showHomeView(); // Displays homepage
    } // Ends if/else
  }; // Ends handleHashChange

  window.addEventListener("hashchange", handleHashChange); // Listens for browser back/forward hash changes
  renderAll(); // Initial page render
  handleHashChange(); // Opens recipe page immediately if URL already has #recipe=...
} // Ends initSite

document.addEventListener("DOMContentLoaded", initSite); // Starts app once HTML document is parsed