/* ==================== CATEGORIES DATA ==================== */
// Categories used across the navbar, All Recipes filter pills, Homepage cards, and Footer columns
const CATEGORIES = [ // Begins CATEGORIES array
  { slug: "seasonal", name: "Seasonal", footerLabel: "Seasonal", description: "Recipes tuned to the weather outside and the holidays ahead." }, // Category 1
  { slug: "vegan", name: "Vegan", footerLabel: "Vegan", description: "Plant-based meals and clever swaps that never taste like compromise." }, // Category 2
  { slug: "desserts", name: "Desserts", footerLabel: "Desserts", description: "Sweet treats, cakes and pastries worth the extra spoon." }, // Category 3
  { slug: "lunch", name: "Lunch", footerLabel: "Lunch", description: "Quick mid-day meals and meal-prep that reheats beautifully." }, // Category 4
  { slug: "dinner", name: "Dinner", footerLabel: "Dinner", description: "Hearty mains and family dinners for the end of the day." }, // Category 5
  { slug: "breakfast", name: "Breakfast", footerLabel: "Breakfast", description: "Pancakes, egg dishes and smoothies to start things right." }, // Category 6
  { slug: "snacks", name: "Snacks", footerLabel: "Snacks", description: "Bite-sized treats and finger food for in-between moments." }, // Category 7
  { slug: "healthy", name: "Healthy", footerLabel: "Healthy & Protein", description: "High-protein bowls, fresh seafood and balanced plates." } // Category 8
]; // Ends CATEGORIES array

/* ==================== RECIPES DATA (1 PLACEHOLDER PER CATEGORY) ==================== */
// Master list of recipes: every recipe automatically gets its own dedicated page (#recipe=<id>)
const DEFAULT_RECIPES = [ // Begins DEFAULT_RECIPES array
  { // Recipe 1: Dinner (featured on Home hero)
    id: "miso-butter-salmon", // Unique URL slug (#recipe=miso-butter-salmon)
    title: "Miso Butter Salmon", // Recipe title
    category: "dinner", // Matches category slug
    tags: ["#Dinner", "#Quick", "#Placeholder"], // Tag pills
    prepTime: "5 min", // Prep time
    cookTime: "12 min", // Cook time
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    baseServings: 4, // Default serving count for ingredient scaling
    image: "assets/pancakes.WEBP", // Temporary shared recipe photo in assets/
    summary: "Caramelised miso glaze on a blushing salmon fillet, ready in fifteen minutes. Weeknight-fast, restaurant-good, and easy to follow.", // Summary
    ingredients: [ // Scalable ingredient list
      { amount: 4, unit: "", item: "salmon fillets (placeholder)" }, // Ingredient 1
      { amount: 2, unit: "tbsp", item: "white miso paste (placeholder)" }, // Ingredient 2
      { amount: 2, unit: "tbsp", item: "unsalted butter (placeholder)" }, // Ingredient 3
      { amount: 1, unit: "tbsp", item: "honey or maple syrup (placeholder)" } // Ingredient 4
    ], // Ends ingredients
    steps: [ // Numbered cooking steps
      "Placeholder step 1: Whisk miso paste, melted butter, and honey in a small bowl.", // Step 1
      "Placeholder step 2: Sear salmon fillets in a skillet over medium-high heat until golden.", // Step 2
      "Placeholder step 3: Spoon glaze over the salmon during the final 2 minutes and serve warm." // Step 3
    ] // Ends steps
  }, // Ends Recipe 1
  { // Recipe 2: Breakfast
    id: "shakshuka-with-feta", // Unique URL slug
    title: "Shakshuka with Feta", // Title
    category: "breakfast", // Category slug
    tags: ["#Breakfast", "#One-pan", "#Placeholder"], // Tags
    prepTime: "10 min", // Prep time
    cookTime: "25 min", // Cook time
    difficulty: "Medium", // Difficulty
    baseServings: 4, // Servings
    image: "assets/pancakes.WEBP", // Temporary shared recipe photo in assets/
    summary: "Eggs poached in a spiced tomato-pepper sauce, topped with creamy feta and fresh herbs (placeholder recipe).", // Summary
    ingredients: [ // Ingredients
      { amount: 4, unit: "", item: "large eggs (placeholder)" }, // Ingredient 1
      { amount: 2, unit: "cups", item: "crushed tomatoes (placeholder)" }, // Ingredient 2
      { amount: 1, unit: "", item: "red bell pepper, diced (placeholder)" }, // Ingredient 3
      { amount: 80, unit: "g", item: "feta cheese, crumbled (placeholder)" } // Ingredient 4
    ], // Ends ingredients
    steps: [ // Steps
      "Placeholder step 1: Sauté diced pepper and aromatics in olive oil until softened.", // Step 1
      "Placeholder step 2: Pour in crushed tomatoes and simmer until slightly thickened.", // Step 2
      "Placeholder step 3: Make small wells, crack in eggs, cover until set, and top with feta." // Step 3
    ] // Ends steps
  }, // Ends Recipe 2
  { // Recipe 3: Lunch
    id: "green-goddess-crunch-salad", // Unique URL slug
    title: "Green Goddess Crunch Salad", // Title
    category: "lunch", // Category slug
    tags: ["#Lunch", "#Meal-prep", "#Placeholder"], // Tags
    prepTime: "15 min", // Prep time
    cookTime: "0 min", // Cook time
    difficulty: "Easy", // Difficulty
    baseServings: 4, // Servings
    image: "assets/pancakes.WEBP", // Temporary shared recipe photo in assets/
    summary: "Crisp greens, cucumber, and fresh herbs tossed in a bright, creamy dressing for easy lunches (placeholder recipe).", // Summary
    ingredients: [ // Ingredients
      { amount: 4, unit: "cups", item: "chopped greens and cabbage (placeholder)" }, // Ingredient 1
      { amount: 1, unit: "", item: "cucumber, diced (placeholder)" }, // Ingredient 2
      { amount: 1, unit: "", item: "ripe avocado, sliced (placeholder)" }, // Ingredient 3
      { amount: 0.5, unit: "cup", item: "herb dressing (placeholder)" } // Ingredient 4
    ], // Ends ingredients
    steps: [ // Steps
      "Placeholder step 1: Prep and chop all crisp vegetables and greens into bite-sized pieces.", // Step 1
      "Placeholder step 2: Toss base ingredients together in a large mixing bowl.", // Step 2
      "Placeholder step 3: Drizzle with dressing right before serving so everything stays crunchy." // Step 3
    ] // Ends steps
  }, // Ends Recipe 3
  { // Recipe 4: Seasonal
    id: "roasted-tomato-basil-soup", // Unique URL slug
    title: "Roasted Tomato & Basil Soup", // Title
    category: "seasonal", // Category slug
    tags: ["#Seasonal", "#Cozy", "#Placeholder"], // Tags
    prepTime: "10 min", // Prep time
    cookTime: "45 min", // Cook time
    difficulty: "Easy", // Difficulty
    baseServings: 4, // Servings
    image: "assets/pancakes.WEBP", // Temporary shared recipe photo in assets/
    summary: "Slow-roasted tomatoes blended smooth with sweet basil for cozy weather days (placeholder recipe).", // Summary
    ingredients: [ // Ingredients
      { amount: 8, unit: "", item: "roma tomatoes, halved (placeholder)" }, // Ingredient 1
      { amount: 3, unit: "cups", item: "vegetable or chicken broth (placeholder)" }, // Ingredient 2
      { amount: 0.5, unit: "cup", item: "fresh basil leaves (placeholder)" }, // Ingredient 3
      { amount: 2, unit: "tbsp", item: "olive oil (placeholder)" } // Ingredient 4
    ], // Ends ingredients
    steps: [ // Steps
      "Placeholder step 1: Toss halved tomatoes with olive oil and roast until caramelized.", // Step 1
      "Placeholder step 2: Transfer roasted tomatoes and broth to a pot and simmer gently.", // Step 2
      "Placeholder step 3: Stir in basil and blend until velvety smooth before serving." // Step 3
    ] // Ends steps
  }, // Ends Recipe 4
  { // Recipe 5: Vegan
    id: "crispy-avocado-toast-bowl", // Unique URL slug
    title: "Crispy Avocado & Seed Toast", // Title
    category: "vegan", // Category slug
    tags: ["#Vegan", "#Plant-based", "#Placeholder"], // Tags
    prepTime: "8 min", // Prep time
    cookTime: "5 min", // Cook time
    difficulty: "Easy", // Difficulty
    baseServings: 2, // Servings
    image: "assets/pancakes.WEBP", // Temporary shared recipe photo in assets/
    summary: "Toasted rustic bread topped with smashed avocado, lemon, and toasted seeds (placeholder recipe).", // Summary
    ingredients: [ // Ingredients
      { amount: 2, unit: "slices", item: "thick crusty bread (placeholder)" }, // Ingredient 1
      { amount: 1, unit: "", item: "ripe avocado (placeholder)" }, // Ingredient 2
      { amount: 1, unit: "tbsp", item: "lemon juice (placeholder)" }, // Ingredient 3
      { amount: 2, unit: "tbsp", item: "mixed toasted seeds (placeholder)" } // Ingredient 4
    ], // Ends ingredients
    steps: [ // Steps
      "Placeholder step 1: Toast bread slices until golden and crisp.", // Step 1
      "Placeholder step 2: Mash avocado with lemon juice, salt, and pepper.", // Step 2
      "Placeholder step 3: Spread over toast and finish with toasted seeds." // Step 3
    ] // Ends steps
  }, // Ends Recipe 5
  { // Recipe 6: Desserts
    id: "dark-chocolate-berry-bark", // Unique URL slug
    title: "Dark Chocolate & Berry Bark", // Title
    category: "desserts", // Category slug
    tags: ["#Desserts", "#Sweet", "#Placeholder"], // Tags
    prepTime: "10 min", // Prep time
    cookTime: "5 min", // Cook time
    difficulty: "Easy", // Difficulty
    baseServings: 6, // Servings
    image: "assets/pancakes.WEBP", // Temporary shared recipe photo in assets/
    summary: "Melted dark chocolate swirled and topped with fresh berries and sea salt (placeholder recipe).", // Summary
    ingredients: [ // Ingredients
      { amount: 200, unit: "g", item: "dark chocolate, chopped (placeholder)" }, // Ingredient 1
      { amount: 1, unit: "cup", item: "fresh strawberries or raspberries (placeholder)" }, // Ingredient 2
      { amount: 1, unit: "tsp", item: "flaky sea salt (placeholder)" } // Ingredient 3
    ], // Ends ingredients
    steps: [ // Steps
      "Placeholder step 1: Melt chopped chocolate gently until smooth and glossy.", // Step 1
      "Placeholder step 2: Spread thinly onto parchment paper and scatter sliced berries on top.", // Step 2
      "Placeholder step 3: Chill until firm, sprinkle sea salt, and break into pieces." // Step 3
    ] // Ends steps
  }, // Ends Recipe 6
  { // Recipe 7: Snacks
    id: "mini-cinnamon-oat-bites", // Unique URL slug
    title: "Mini Cinnamon Oat Bites", // Title
    category: "snacks", // Category slug
    tags: ["#Snacks", "#Grab-and-go", "#Placeholder"], // Tags
    prepTime: "10 min", // Prep time
    cookTime: "10 min", // Cook time
    difficulty: "Easy", // Difficulty
    baseServings: 4, // Servings
    image: "assets/pancakes.WEBP", // Temporary shared recipe photo in assets/
    summary: "Quick bite-sized snacks with warm cinnamon and tender texture for afternoon cravings (placeholder recipe).", // Summary
    ingredients: [ // Ingredients
      { amount: 1.5, unit: "cups", item: "rolled oats (placeholder)" }, // Ingredient 1
      { amount: 2, unit: "", item: "ripe bananas (placeholder)" }, // Ingredient 2
      { amount: 1, unit: "tsp", item: "ground cinnamon (placeholder)" } // Ingredient 3
    ], // Ends ingredients
    steps: [ // Steps
      "Placeholder step 1: Mash bananas and combine with oats and cinnamon in a bowl.", // Step 1
      "Placeholder step 2: Shape into bite-sized rounds on a lined baking sheet or skillet.", // Step 2
      "Placeholder step 3: Cook until golden and set, then cool slightly before serving." // Step 3
    ] // Ends steps
  }, // Ends Recipe 7
  { // Recipe 8: Healthy
    id: "morning-berry-protein-bowl", // Unique URL slug
    title: "Morning Berry Protein Bowl", // Title
    category: "healthy", // Category slug
    tags: ["#Healthy", "#High-protein", "#Placeholder"], // Tags
    prepTime: "7 min", // Prep time
    cookTime: "0 min", // Cook time
    difficulty: "Easy", // Difficulty
    baseServings: 2, // Servings
    image: "assets/pancakes.WEBP", // Temporary shared recipe photo in assets/
    summary: "Thick, refreshing berry bowl topped with fresh fruit and crunchy seeds (placeholder recipe).", // Summary
    ingredients: [ // Ingredients
      { amount: 1.5, unit: "cups", item: "mixed berries (placeholder)" }, // Ingredient 1
      { amount: 1, unit: "cup", item: "thick yogurt or high-protein base (placeholder)" }, // Ingredient 2
      { amount: 2, unit: "tbsp", item: "chia or hemp seeds (placeholder)" } // Ingredient 3
    ], // Ends ingredients
    steps: [ // Steps
      "Placeholder step 1: Blend or stir the base with most of the berries until thick and smooth.", // Step 1
      "Placeholder step 2: Spoon into bowls and arrange remaining berries on top.", // Step 2
      "Placeholder step 3: Sprinkle seeds over the top and enjoy immediately." // Step 3
    ] // Ends steps
  } // Ends Recipe 8
]; // Ends DEFAULT_RECIPES array

/* ==================== ABOUT US DATA (GINA, MOM, MARTIN) ==================== */
// Stacked vertically in order on the dedicated About Us page (#about)
const ABOUT_TEAM = [ // Begins ABOUT_TEAM array
  { // Person 1: Gina
    id: "gina", // Identifier
    heading: "About Me — Gina", // Heading
    roleBadge: "The Owner", // Role pill
    photo: "assets/gina.WEBP", // Gina's photo in assets/
    bio: "I’m Gina, a hobby chef who’s always thinking about what to cook or bake next. I created Scrumptious Recipes to share the homemade dishes friends and family ask for again and again—easy, crowd-pleasing recipes anyone can enjoy." // Bio paragraph
  }, // Ends Gina
  { // Person 2: Mom
    id: "mom", // Identifier
    heading: "Mom — The Muse", // Heading
    roleBadge: "The Muse / The Inspiration", // Role pill
    photo: "assets/mom.WEBP", // Mom's photo in assets/
    bio: "The inspiration behind it all. The industry knowledge and experience that bring depth and authenticity to every recipe." // Bio paragraph
  }, // Ends Mom
  { // Person 3: Martin
    id: "martin", // Identifier
    heading: "Martin — The IT Guy", // Heading
    roleBadge: "The IT Guy", // Role pill
    photo: "assets/martin.WEBP", // Martin's photo in assets/
    bio: "The brains behind the tech and creative challenges, ensuring the site runs smoothly and efficiently." // Bio paragraph
  } // Ends Martin
]; // Ends ABOUT_TEAM array

/* ==================== SOCIAL MEDIA LINKS DATA ==================== */
// Circular buttons matching Screenshot 2026-12-06 084602: Facebook, Instagram, Pinterest, TikTok, YouTube
const SOCIAL_LINKS = [ // Begins SOCIAL_LINKS array
  { // Facebook
    name: "Facebook", // Accessible label
    url: "https://facebook.com", // Replace with actual Facebook URL
    color: "#3b5998", // Classic Facebook blue ring & icon tint
    svg: '<path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.7v3.2h2.7V21h3.1z"/>' // Facebook "f" path
  }, // Ends Facebook
  { // Instagram
    name: "Instagram", // Accessible label
    url: "https://instagram.com", // Replace with actual Instagram URL
    color: "#4f7293", // Muted blue-slate ring & icon tint matching screenshot
    svg: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2"/>' // Instagram camera outline
  }, // Ends Instagram
  { // Pinterest
    name: "Pinterest", // Accessible label
    url: "https://pinterest.com", // Replace with actual Pinterest URL
    color: "#cb2027", // Pinterest red ring & icon tint
    svg: '<path d="M12 3a9 9 0 0 0-3.28 17.38c-.05-.7-.1-1.78.02-2.55.11-.7.74-4.72.74-4.72s-.19-.38-.19-.94c0-.88.51-1.54 1.15-1.54.54 0 .8.41.8.9 0 .55-.35 1.37-.53 2.13-.15.63.32 1.15.94 1.15 1.13 0 2-1.19 2-2.91 0-1.52-1.09-2.58-2.65-2.58-1.81 0-2.87 1.36-2.87 2.76 0 .55.21 1.13.48 1.45a.19.19 0 0 1 .04.18c-.05.2-.16.63-.18.72-.03.12-.09.14-.22.09-.82-.38-1.33-1.58-1.33-2.54 0-2.07 1.5-3.97 4.33-3.97 2.27 0 4.04 1.62 4.04 3.79 0 2.26-1.42 4.08-3.4 4.08-.66 0-1.29-.35-1.5-.76l-.41 1.56c-.15.57-.55 1.28-.82 1.71.62.19 1.27.29 1.95.29a9 9 0 0 0 0-18z"/>' // Pinterest "P" badge path
  }, // Ends Pinterest
  { // TikTok
    name: "TikTok", // Accessible label
    url: "https://tiktok.com", // Replace with actual TikTok URL
    color: "#76c7c0", // Soft teal ring & icon tint matching screenshot
    svg: '<path d="M16.5 3h-2.8v11.2a2.5 2.5 0 1 1-1.7-2.38V9A5.3 5.3 0 1 0 16.5 14.3V8.4a6.4 6.4 0 0 0 3.7 1.2V6.8A3.6 3.6 0 0 1 16.5 3z"/>' // TikTok note path
  }, // Ends TikTok
  { // YouTube
    name: "YouTube", // Accessible label
    url: "https://youtube.com", // Replace with actual YouTube URL
    color: "#f44336", // YouTube red ring & icon tint matching screenshot
    svg: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><polygon points="10.2,9.2 15.2,12 10.2,14.8" fill="#ffffff"/>' // YouTube play button path
  } // Ends YouTube
]; // Ends SOCIAL_LINKS array

/* ==================== LEGAL POLICIES DATA ==================== */
// Powers Disclosure Policy, Privacy Policy, and Cookie Policy on the dedicated #legal=... page
const LEGAL_POLICIES = { // Begins LEGAL_POLICIES dictionary
  disclosure: { // Disclosure Policy
    title: "Disclosure Policy", // Heading
    updated: "Last updated: December 2026", // Date line
    sections: [ // Policy blocks
      { // Section 1
        heading: "Editorial Honesty & Recipe Testing", // Subheading
        text: "All recipes published on scrumptious.recipes are created for home cooks and shared transparently. Placeholder notes are clearly marked while recipes are being drafted or updated." // Body text
      }, // Ends section 1
      { // Section 2
        heading: "Affiliate Links & Sponsored Content", // Subheading
        text: "If scrumptious.recipes includes affiliate links to kitchen tools, ingredients, or hosting services, we may earn a small commission at no extra cost to you. Any sponsored posts or gifted items will always be clearly disclosed." // Body text
      } // Ends section 2
    ] // Ends sections
  }, // Ends disclosure
  privacy: { // Privacy Policy
    title: "Privacy Policy", // Heading
    updated: "Last updated: December 2026", // Date line
    sections: [ // Policy blocks
      { // Section 1
        heading: "Information We Collect", // Subheading
        text: "This static recipe site does not require accounts to browse recipes. Any recipe additions, removals, or filter preferences you test in your browser stay locally in your own browser storage." // Body text
      }, // Ends section 1
      { // Section 2
        heading: "Third-Party Links & Services", // Subheading
        text: "Clicking external links—such as social media profiles, fonts, or hosting providers—is governed by those respective platforms' privacy policies." // Body text
      } // Ends section 2
    ] // Ends sections
  }, // Ends privacy
  cookies: { // Cookie Policy
    title: "Cookie Policy", // Heading
    updated: "Last updated: December 2026", // Date line
    sections: [ // Policy blocks
      { // Section 1
        heading: "How Local Storage & Cookies Are Used", // Subheading
        text: "scrumptious.recipes uses browser local storage (and essential technical storage where applicable) to remember recipe list changes and keep navigation responsive across pages." // Body text
      }, // Ends section 1
      { // Section 2
        heading: "Managing Browser Storage", // Subheading
        text: "You can clear or block cookies and site data at any time through your browser settings, or reset sample recipe data with resetDefaultRecipes()." // Body text
      } // Ends section 2
    ] // Ends sections
  } // Ends cookies
}; // Ends LEGAL_POLICIES dictionary

/* ==================== APPLICATION STATE ==================== */
const STORAGE_KEY = "scrumptious_recipes_v2"; // Key used in browser localStorage

let recipes = loadRecipesFromStorage(); // Active array of recipes
let activeCategory = "all"; // Active category filter on All Recipes page ("all" or category slug)
let activeDifficulty = "any"; // Active difficulty filter ("any", "easy", "medium", or "hard")
let searchQuery = ""; // Current search query string
let currentRecipeServings = 4; // Current serving count on open recipe page
let activeLegalTab = "disclosure"; // Active policy tab on #legal page

/* ==================== FAST ADD & REMOVE HELPERS ==================== */
function saveAndRefresh() { // Saves recipes array and re-renders current view
  try { // Protects against private-mode storage restrictions
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes)); // Saves JSON string
  } catch (err) { // Warns if localStorage is blocked
    console.warn("Could not save recipes to localStorage:", err); // Console warning
  } // Ends try/catch
  handleRoute(); // Re-renders active page view with latest recipe list
} // Ends saveAndRefresh

/**
 * Fast helper to ADD a recipe in JavaScript or browser console.
 */
function addRecipe(newRecipeInput) { // Adds a normalized recipe object to the top of `recipes`
  const slugBase = (newRecipeInput.title || "recipe") // Starts from recipe title
    .toLowerCase() // Lowercases
    .trim() // Trims whitespace
    .replace(/[^a-z0-9]+/g, "-") // Replaces spaces/symbols with hyphens
    .replace(/^-+|-+$/g, ""); // Trims leading/trailing hyphens

  const uniqueId = newRecipeInput.id || `${slugBase}-${Date.now().toString().slice(-4)}`; // Ensures unique ID

  const recipeToAdd = { // Normalized recipe object
    id: uniqueId, // Unique ID for URL (#recipe=<id>)
    title: newRecipeInput.title || "Untitled Recipe", // Title
    category: (newRecipeInput.category || "dinner").toLowerCase(), // Category slug
    tags: Array.isArray(newRecipeInput.tags) && newRecipeInput.tags.length > 0 // Uses custom tags if provided
      ? newRecipeInput.tags // Custom tags
      : [`#${capitalizeWord(newRecipeInput.category || "Dinner")}`], // Default tag
    prepTime: newRecipeInput.prepTime || "10 min", // Prep time
    cookTime: newRecipeInput.cookTime || "15 min", // Cook time
    difficulty: newRecipeInput.difficulty || "Easy", // Difficulty
    baseServings: Number(newRecipeInput.baseServings) || 4, // Default servings
    image: newRecipeInput.image || "assets/pancakes.WEBP", // Image in /assets
    summary: newRecipeInput.summary || "Delicious homemade recipe.", // Summary
    ingredients: Array.isArray(newRecipeInput.ingredients) ? newRecipeInput.ingredients : [], // Ingredients
    steps: Array.isArray(newRecipeInput.steps) ? newRecipeInput.steps : [] // Steps
  }; // Ends recipeToAdd

  recipes.unshift(recipeToAdd); // Inserts at start of recipes array
  saveAndRefresh(); // Saves and refreshes UI
  return recipeToAdd; // Returns new recipe
} // Ends addRecipe

/**
 * Fast helper to REMOVE a recipe by its `id` or exact `title`.
 */
function removeRecipe(idOrTitle) { // Deletes matching recipe
  const target = String(idOrTitle).toLowerCase().trim(); // Normalizes lookup string
  const initialLength = recipes.length; // Records original count

  recipes = recipes.filter( // Filters out matching recipe
    (item) => item.id.toLowerCase() !== target && item.title.toLowerCase() !== target // Match check
  ); // Ends filter

  if (recipes.length < initialLength) { // If deleted
    saveAndRefresh(); // Saves and updates UI
    return true; // Success
  } // Ends if
  return false; // Not found
} // Ends removeRecipe

/**
 * Resets recipes back to DEFAULT_RECIPES.
 */
function resetDefaultRecipes() { // Clears localStorage overrides and restores defaults
  localStorage.removeItem(STORAGE_KEY); // Deletes saved key
  recipes = DEFAULT_RECIPES.map((r) => ({ ...r })); // Clones default array
  handleRoute(); // Re-renders active page
} // Ends resetDefaultRecipes

window.addRecipe = addRecipe; // Exposes addRecipe in DevTools console
window.removeRecipe = removeRecipe; // Exposes removeRecipe in DevTools console
window.resetDefaultRecipes = resetDefaultRecipes; // Exposes resetDefaultRecipes in DevTools console

/* ==================== UTILITY FUNCTIONS ==================== */
function loadRecipesFromStorage() { // Loads recipes from localStorage or falls back to defaults
  try { // Safe JSON parse
    const raw = localStorage.getItem(STORAGE_KEY); // Reads storage
    if (!raw) return DEFAULT_RECIPES.map((r) => ({ ...r })); // Returns defaults if empty
    const parsed = JSON.parse(raw); // Parses JSON
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_RECIPES.map((r) => ({ ...r })); // Validates array
  } catch (err) { // Fallback on error
    return DEFAULT_RECIPES.map((r) => ({ ...r })); // Returns defaults
  } // Ends try/catch
} // Ends loadRecipesFromStorage

function capitalizeWord(str) { // Capitalizes first letter
  if (!str) return ""; // Empty guard
  return str.charAt(0).toUpperCase() + str.slice(1); // Capitalizes first char
} // Ends capitalizeWord

function formatScaledAmount(amount, scaleFactor) { // Scales ingredient quantities cleanly
  const scaled = amount * scaleFactor; // Multiplies amount by serving ratio
  if (Number.isInteger(scaled)) return String(scaled); // Returns integer directly
  const rounded = Math.round(scaled * 4) / 4; // Rounds to nearest 0.25
  return String(rounded); // Returns formatted decimal
} // Ends formatScaledAmount

function escapeHtml(text) { // Safely escapes HTML characters in dynamic strings
  const div = document.createElement("div"); // Temporary node
  div.textContent = text; // Escapes text
  return div.innerHTML; // Returns safe string
} // Ends escapeHtml

function matchesSearchQuery(recipe, rawQuery) { // Matches any single letter, partial word, or multi-word phrase
  const cleanedQuery = String(rawQuery || "") // Normalizes query input
    .toLowerCase() // Case-insensitive search
    .replace(/\s+/g, " ") // Collapses multiple spaces
    .trim(); // Trims outer whitespace

  if (!cleanedQuery) return true; // Empty query matches every recipe

  const searchableText = [ // Combines all searchable recipe text
    recipe.title || "", // Title
    recipe.category || "", // Category slug
    recipe.summary || "", // Summary
    ...(recipe.tags || []), // Tag pills
    ...(recipe.ingredients || []).map((ing) => `${ing.amount || ""} ${ing.unit || ""} ${ing.item || ""}`), // Ingredients
    ...(recipe.steps || []) // Cooking steps
  ]
    .join(" ") // Joins fields with spaces
    .toLowerCase() // Lowercases combined string
    .replace(/\s+/g, " "); // Normalizes spaces

  if (searchableText.includes(cleanedQuery)) { // Matches any letter, substring, or exact phrase
    return true; // Match found
  } // Ends substring check

  const words = cleanedQuery.split(" ").filter(Boolean); // Splits multi-word queries into words
  return words.every((word) => searchableText.includes(word)); // True if every typed word appears anywhere in the recipe
} // Ends matchesSearchQuery

function buildRecipeCardElement(recipe) { // Creates a reusable recipe card element for Home, All Recipes, and Related grids
  const card = document.createElement("article"); // Semantic article element
  card.className = "recipe-card"; // Card class
  card.setAttribute("tabindex", "0"); // Keyboard focusable
  card.setAttribute("role", "link"); // Announces navigation to recipe page
  card.setAttribute("aria-label", `Open ${recipe.title} recipe page`); // Accessible label

  const tagsHtml = (recipe.tags || []) // Builds #tag pills
    .map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`) // Pill span
    .join(""); // Joins tags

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
  `; // Card HTML markup

  const navigateToRecipe = () => { // Opens dedicated recipe page via URL hash
    window.location.hash = `recipe=${encodeURIComponent(recipe.id)}`; // Updates URL hash to trigger route
  }; // Ends navigateToRecipe

  card.addEventListener("click", navigateToRecipe); // Click opens recipe page
  card.addEventListener("keydown", (e) => { // Enter/Space opens recipe page
    if (e.key === "Enter" || e.key === " ") { // Key check
      e.preventDefault(); // Prevents Space scroll
      navigateToRecipe(); // Navigates to recipe page
    } // Ends key check
  }); // Ends keydown listener

  return card; // Returns completed card DOM node
} // Ends buildRecipeCardElement

/* ==================== MULTI-PAGE ROUTER & ACTIVE NAV HIGHLIGHTING ==================== */
function hideAllPageViews() { // Hides all page containers before showing the active one
  document.querySelectorAll(".page-view").forEach((view) => { // Loops through all .page-view elements
    view.classList.add("hidden"); // Hides view
  }); // Ends loop
} // Ends hideAllPageViews

function updateActiveNavLink(routeType, categorySlug = "") { // Highlights active pill in top navbar
  document.querySelectorAll("#mainNav .nav-link").forEach((link) => { // Loops through top nav links
    link.classList.remove("active"); // Clears previous active highlight
    if (routeType === "home" && link.dataset.route === "home") { // Highlights "Home"
      link.classList.add("active"); // Adds active pill
    } else if (routeType === "about" && link.dataset.route === "about") { // Highlights "About Us"
      link.classList.add("active"); // Adds active pill
    } else if (routeType === "recipes" && !categorySlug && link.dataset.route === "recipes") { // Highlights "Recipes"
      link.classList.add("active"); // Adds active pill
    } else if (routeType === "recipes" && categorySlug && link.dataset.cat === categorySlug) { // Highlights matching category in navbar
      link.classList.add("active"); // Adds active pill
    } // Ends condition checks
  }); // Ends nav links loop
} // Ends updateActiveNavLink

function handleRoute() { // Reads window.location.hash and renders the matching dedicated page
  const rawHash = (window.location.hash || "#home").trim(); // Current URL hash

  // 1. Dedicated Single Recipe Page (#recipe=<id>)
  if (rawHash.startsWith("#recipe=")) { // Checks for single recipe route
    const recipeId = decodeURIComponent(rawHash.replace("#recipe=", "")); // Extracts recipe ID
    hideAllPageViews(); // Hides other pages
    updateActiveNavLink("recipes"); // Keeps "Recipes" highlighted in navbar
    renderSingleRecipePage(recipeId); // Renders recipe detail page
    return; // Exits router
  } // Ends #recipe= check

  // 2. Dedicated About Us Page (#about)
  if (rawHash === "#about") { // Checks for About Us route
    hideAllPageViews(); // Hides other pages
    updateActiveNavLink("about"); // Highlights "About Us" pill in navbar
    renderAboutPage(); // Renders About Us page
    window.scrollTo({ top: 0, behavior: "smooth" }); // Scrolls to top of About Us page
    return; // Exits router
  } // Ends #about check

  // 3. Dedicated Legal Policy Page (#legal=disclosure | #legal=privacy | #legal=cookies)
  if (rawHash.startsWith("#legal=")) { // Checks for legal policy route
    const tab = decodeURIComponent(rawHash.replace("#legal=", "")).toLowerCase(); // Extracts policy key
    activeLegalTab = LEGAL_POLICIES[tab] ? tab : "disclosure"; // Validates tab key
    hideAllPageViews(); // Hides other pages
    updateActiveNavLink("legal"); // Clears main nav active pill
    renderLegalPage(activeLegalTab); // Renders requested policy
    window.scrollTo({ top: 0, behavior: "smooth" }); // Scrolls to top
    return; // Exits router
  } // Ends #legal= check

  // 4. Dedicated All Recipes Page filtered by Category (#category=<slug>)
  if (rawHash.startsWith("#category=")) { // Checks for category route
    const catSlug = decodeURIComponent(rawHash.replace("#category=", "")).toLowerCase(); // Extracts category slug
    activeCategory = CATEGORIES.some((c) => c.slug === catSlug) ? catSlug : "all"; // Sets active category
    hideAllPageViews(); // Hides other pages
    updateActiveNavLink("recipes", activeCategory === "all" ? "" : activeCategory); // Highlights category pill in navbar
    renderAllRecipesPage(); // Renders All Recipes page with category selected
    window.scrollTo({ top: 0, behavior: "smooth" }); // Scrolls to top
    return; // Exits router
  } // Ends #category= check

  // 5. Dedicated All Recipes Page (#recipes)
  if (rawHash === "#recipes") { // Checks for All Recipes route
    hideAllPageViews(); // Hides other pages
    updateActiveNavLink("recipes", activeCategory === "all" ? "" : activeCategory); // Highlights "Recipes" pill
    renderAllRecipesPage(); // Renders All Recipes page
    window.scrollTo({ top: 0, behavior: "smooth" }); // Scrolls to top
    return; // Exits router
  } // Ends #recipes check

  // 6. Default: Homepage (#home or empty hash)
  hideAllPageViews(); // Hides other pages
  updateActiveNavLink("home"); // Highlights "Home" pill
  renderHomePage(); // Renders Home page
} // Ends handleRoute

/* ==================== PAGE 1: RENDER HOMEPAGE ==================== */
function renderHomePage() { // Renders Hero, Categories, and Fresh from the Kitchen on Home page
  const homeView = document.getElementById("homePageView"); // Home page container
  homeView.classList.remove("hidden"); // Shows Home page

  const featured = recipes[0] || DEFAULT_RECIPES[0]; // Uses first recipe as Recipe of the Week
  if (featured) { // Populates hero if recipe exists
    document.getElementById("heroTitle").textContent = featured.title; // Hero title
    document.getElementById("heroSummary").textContent = featured.summary; // Hero summary
    document.getElementById("heroPrep").textContent = featured.prepTime; // Prep time
    document.getElementById("heroCook").textContent = featured.cookTime; // Cook time
    document.getElementById("heroDifficulty").textContent = featured.difficulty; // Difficulty

    const heroImg = document.getElementById("heroImage"); // Hero <img>
    heroImg.src = featured.image; // Image path in /assets
    heroImg.alt = featured.title; // Alt text

    document.getElementById("heroCookBtn").onclick = () => { // "Cook this recipe" button opens dedicated recipe page
      window.location.hash = `recipe=${encodeURIComponent(featured.id)}`; // Navigates to recipe page
    }; // Ends click handler
  } // Ends featured check

  // Render Category Cards on Homepage
  const catGrid = document.getElementById("homeCategoryGrid"); // Homepage category grid
  catGrid.innerHTML = ""; // Clears old cards
  CATEGORIES.forEach((cat) => { // Loops through all 8 categories
    const linkCard = document.createElement("a"); // Anchor card navigating to #category=<slug>
    linkCard.href = `#category=${encodeURIComponent(cat.slug)}`; // Opens All Recipes filtered to this category
    linkCard.className = "category-card"; // Card styling
    linkCard.innerHTML = `
      <span class="category-name">${escapeHtml(cat.name)}</span>
      <span class="category-desc">${escapeHtml(cat.description)}</span>
    `; // Title + description
    catGrid.appendChild(linkCard); // Appends card
  }); // Ends CATEGORIES loop

  // Render Recipe Preview Cards on Homepage (shows up to 6 recipes)
  const homeRecipesGrid = document.getElementById("homeRecipeGrid"); // Homepage recipes grid
  homeRecipesGrid.innerHTML = ""; // Clears old cards
  recipes.slice(0, 6).forEach((recipe) => { // Shows first 6 recipes on homepage
    homeRecipesGrid.appendChild(buildRecipeCardElement(recipe)); // Appends recipe card
  }); // Ends slice loop
} // Ends renderHomePage

/* ==================== PAGE 2: RENDER DEDICATED ALL RECIPES PAGE ==================== */
function renderAllRecipesPage() { // Renders full filterable All Recipes page
  const pageView = document.getElementById("recipesPageView"); // All Recipes page container
  pageView.classList.remove("hidden"); // Shows page

  // Sync both search boxes
  const pageSearch = document.getElementById("pageSearchInput"); // Big search bar on All Recipes page
  const navSearch = document.getElementById("navSearchInput"); // Top-right navbar search bar
  if (pageSearch.value !== searchQuery) pageSearch.value = searchQuery; // Syncs value
  if (navSearch.value !== searchQuery) navSearch.value = searchQuery; // Syncs value

  // Update page heading when filtered by a specific category or showing All recipes
  const activeCatObj = CATEGORIES.find((c) => c.slug === activeCategory); // Finds active category object
  document.getElementById("recipesPageTitle").textContent = activeCatObj // Sets main page heading
    ? `${activeCatObj.footerLabel} recipes` // Category-specific heading
    : "All recipes"; // Default heading

  // Render Category Filter Pills ("All recipes", "Seasonal", ..., "Healthy & Protein")
  const catPillsRow = document.getElementById("categoryPillsRow"); // Pills container
  catPillsRow.innerHTML = ""; // Clears existing pills

  const allPill = document.createElement("button"); // "All recipes" pill
  allPill.type = "button"; // Button type
  allPill.className = `filter-pill ${activeCategory === "all" ? "active" : ""}`; // Active state
  allPill.textContent = "All recipes"; // Pill label
  allPill.addEventListener("click", () => { // Resets category to all
    activeCategory = "all"; // Updates state
    history.replaceState(null, "", "#recipes"); // Updates hash cleanly
    updateActiveNavLink("recipes", ""); // Highlights "Recipes" in navbar
    renderAllRecipesPage(); // Re-renders page
  }); // Ends click listener
  catPillsRow.appendChild(allPill); // Appends "All recipes" pill

  CATEGORIES.forEach((cat) => { // Loops through categories to build filter pills
    const pill = document.createElement("button"); // Category pill button
    pill.type = "button"; // Button type
    pill.className = `filter-pill ${activeCategory === cat.slug ? "active" : ""}`; // Active highlight
    pill.textContent = cat.footerLabel; // Uses "Healthy & Protein" for healthy pill
    pill.addEventListener("click", () => { // Filters by category
      activeCategory = cat.slug; // Sets active category
      history.replaceState(null, "", `#category=${encodeURIComponent(cat.slug)}`); // Updates hash
      updateActiveNavLink("recipes", cat.slug); // Highlights category in navbar
      renderAllRecipesPage(); // Re-renders filtered list
    }); // Ends click listener
    catPillsRow.appendChild(pill); // Appends category pill
  }); // Ends CATEGORIES loop

  // Render Difficulty Pills ("Any", "Easy", "Medium", "Hard")
  const diffPillsRow = document.getElementById("difficultyPillsRow"); // Difficulty pills container
  diffPillsRow.innerHTML = ""; // Clears existing pills
  ["Any", "Easy", "Medium", "Hard"].forEach((level) => { // Loops through 4 difficulty options
    const levelSlug = level.toLowerCase(); // Normalized lowercase value
    const pill = document.createElement("button"); // Difficulty pill
    pill.type = "button"; // Button type
    pill.className = `filter-pill ${activeDifficulty === levelSlug ? "active" : ""}`; // Active highlight
    pill.textContent = level; // Pill label
    pill.addEventListener("click", () => { // Sets active difficulty filter
      activeDifficulty = levelSlug; // Updates state
      renderAllRecipesPage(); // Re-renders filtered recipes
    }); // Ends click listener
    diffPillsRow.appendChild(pill); // Appends pill
  }); // Ends difficulty loop

  // Filter recipes by Category + Difficulty + Flexible Search Query
  const filtered = recipes.filter((recipe) => { // Evaluates each recipe
    const hasSearch = Boolean(searchQuery.trim()); // Checks if user typed any search text
    const matchesCat = activeCategory === "all" || recipe.category === activeCategory; // Category match
    if (!matchesCat) return false; // Excludes non-matching category

    const matchesDiff =
      activeDifficulty === "any" ||
      hasSearch ||
      (recipe.difficulty || "").toLowerCase() === activeDifficulty; // Difficulty match
    if (!matchesDiff) return false; // Excludes non-matching difficulty

    return matchesSearchQuery(recipe, searchQuery); // Matches any single letter, word, or multi-word phrase
  }); // Ends filter

  // Update recipe count ("8 recipes found")
  document.getElementById("recipesCountText").textContent =
    `${filtered.length} ${filtered.length === 1 ? "recipe" : "recipes"} found`; // Count readout

  // Render filtered recipe cards
  const grid = document.getElementById("allRecipesGrid"); // Target grid
  grid.innerHTML = ""; // Clears existing cards

  if (filtered.length === 0) { // Empty state if 0 matches
    grid.innerHTML = `
      <div class="empty-state">
        <h3>No matching recipes found</h3>
        <p>Try clearing your search or resetting category and difficulty filters.</p>
        <button type="button" class="btn btn-primary btn-sm" id="resetAllFiltersBtn">Reset filters</button>
      </div>
    `; // Empty state markup
    const resetBtn = document.getElementById("resetAllFiltersBtn"); // Reset button
    if (resetBtn) { // Attaches reset click handler
      resetBtn.addEventListener("click", () => { // Resets all filters
        activeCategory = "all"; // Resets category
        activeDifficulty = "any"; // Resets difficulty
        searchQuery = ""; // Clears search
        document.getElementById("pageSearchInput").value = ""; // Clears page search input
        document.getElementById("navSearchInput").value = ""; // Clears nav search input
        history.replaceState(null, "", "#recipes"); // Resets hash
        updateActiveNavLink("recipes", ""); // Resets nav highlight
        renderAllRecipesPage(); // Re-renders all recipes
      }); // Ends reset click
    } // Ends if
    return; // Stops here
  } // Ends empty state check

  filtered.forEach((recipe) => { // Appends each matching recipe card
    grid.appendChild(buildRecipeCardElement(recipe)); // Builds and appends card
  }); // Ends filtered loop
} // Ends renderAllRecipesPage

/* ==================== PAGE 3: RENDER DEDICATED ABOUT US PAGE ==================== */
function renderAboutPage() { // Renders stacked Gina, Mom, and Martin profiles on #about page
  const aboutView = document.getElementById("aboutPageView"); // About Us page container
  aboutView.classList.remove("hidden"); // Shows page

  const stack = document.getElementById("aboutStack"); // Vertical stack container
  stack.innerHTML = ""; // Clears old cards

  ABOUT_TEAM.forEach((member) => { // Renders Gina, Mom, and Martin in order
    const card = document.createElement("article"); // Person card
    card.className = "about-card"; // Bio card styling

    card.innerHTML = `
      <img src="${escapeHtml(member.photo)}" alt="${escapeHtml(member.heading)}" class="about-photo" loading="lazy" />
      <div class="about-content">
        <span class="about-role-badge">${escapeHtml(member.roleBadge)}</span>
        <h2 class="about-name">${escapeHtml(member.heading)}</h2>
        <p class="about-bio">${escapeHtml(member.bio)}</p>
      </div>
    `; // Card markup without placeholder recipe link

    stack.appendChild(card); // Appends to vertical stack
  }); // Ends ABOUT_TEAM loop
} // Ends renderAboutPage

/* ==================== PAGE 4: RENDER DEDICATED SINGLE RECIPE PAGE ==================== */
function renderSingleRecipePage(recipeId) { // Populates and displays individual recipe page (#recipe=<id>)
  const detailView = document.getElementById("recipeDetailView"); // Recipe detail page container
  detailView.classList.remove("hidden"); // Shows page

  const recipe = recipes.find((r) => r.id === recipeId) || recipes[0]; // Finds requested recipe
  if (!recipe) return; // Guard if recipes list is empty

  currentRecipeServings = recipe.baseServings || 4; // Resets serving count to recipe default

  document.getElementById("detailBreadcrumbTitle").textContent = recipe.title; // Breadcrumb name
  document.getElementById("detailTitle").textContent = recipe.title; // Main recipe heading
  document.getElementById("detailDescription").textContent = recipe.summary; // Recipe description
  document.getElementById("detailPrep").textContent = recipe.prepTime; // Prep time
  document.getElementById("detailCook").textContent = recipe.cookTime; // Cook time
  document.getElementById("detailDifficulty").textContent = recipe.difficulty; // Difficulty

  const catObj = CATEGORIES.find((c) => c.slug === recipe.category); // Finds category object
  const catLink = document.getElementById("detailCategoryLink"); // Category pill link
  catLink.textContent = `More ${catObj ? catObj.name.toLowerCase() : recipe.category} recipes →`; // Pill label
  catLink.href = `#category=${encodeURIComponent(recipe.category)}`; // Links to category page

  const detailImg = document.getElementById("detailImage"); // Detail image element
  detailImg.src = recipe.image; // Image path in /assets
  detailImg.alt = recipe.title; // Alt text

  document.getElementById("detailTags").innerHTML = (recipe.tags || []) // Renders #tag pills
    .map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`) // Pill HTML
    .join(""); // Joins tags

  renderIngredientsAndSteps(recipe); // Populates scalable ingredients and numbered method steps
  renderRelatedRecipes(recipe); // Populates "You might also like" cards
  window.scrollTo({ top: 0, behavior: "smooth" }); // Scrolls to top of recipe page
} // Ends renderSingleRecipePage

function renderIngredientsAndSteps(recipe) { // Renders scalable ingredient checklist and numbered steps
  const baseServings = recipe.baseServings || 4; // Original serving count
  const scaleFactor = currentRecipeServings / baseServings; // Scaling ratio

  document.getElementById("servingCount").textContent = String(currentRecipeServings); // Current serving readout
  document.getElementById("servingNote").textContent = // Helper note
    `Quantities scale automatically. Originally written for ${baseServings} servings.`; // Caption

  const ingList = document.getElementById("detailIngredients"); // Ingredients <ul>
  ingList.innerHTML = ""; // Clears old list

  (recipe.ingredients || []).forEach((ing, idx) => { // Loops through ingredients
    const scaledAmt = formatScaledAmount(ing.amount, scaleFactor); // Scaled quantity
    const unitPart = ing.unit ? ` ${escapeHtml(ing.unit)}` : ""; // Unit with leading space if non-empty
    const formattedLine = `${scaledAmt}${unitPart} ${escapeHtml(ing.item)}`.trim(); // Full ingredient string

    const li = document.createElement("li"); // List item
    const label = document.createElement("label"); // Label wraps checkbox + text
    label.className = "ingredient-item"; // Row style

    const checkbox = document.createElement("input"); // Checkbox input
    checkbox.type = "checkbox"; // Checkbox type
    checkbox.className = "ingredient-checkbox"; // Checkbox style
    checkbox.id = `ing-${recipe.id}-${idx}`; // Unique checkbox ID

    const span = document.createElement("span"); // Text span
    span.className = "ingredient-text"; // Text style
    span.textContent = formattedLine; // Ingredient text

    checkbox.addEventListener("change", () => { // Toggles strike-through when checked
      span.classList.toggle("checked", checkbox.checked); // Strike-through class
    }); // Ends change listener

    label.appendChild(checkbox); // Adds checkbox
    label.appendChild(span); // Adds text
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
    `; // Badge + step text
    methodList.appendChild(li); // Appends step
  }); // Ends steps loop

  document.getElementById("decreaseServingsBtn").onclick = () => { // Decreases servings down to 1
    if (currentRecipeServings > 1) { // Minimum serving guard
      currentRecipeServings -= 1; // Decrements count
      renderIngredientsAndSteps(recipe); // Re-scales ingredients
    } // Ends check
  }; // Ends decrease handler

  document.getElementById("increaseServingsBtn").onclick = () => { // Increases servings by 1
    currentRecipeServings += 1; // Increments count
    renderIngredientsAndSteps(recipe); // Re-scales ingredients
  }; // Ends increase handler
} // Ends renderIngredientsAndSteps

function renderRelatedRecipes(currentRecipe) { // Renders up to 3 "You might also like" cards on recipe page
  const relatedGrid = document.getElementById("relatedGrid"); // Related grid container
  relatedGrid.innerHTML = ""; // Clears old cards

  const relatedItems = recipes.filter((r) => r.id !== currentRecipe.id).slice(0, 3); // Picks up to 3 other recipes
  relatedItems.forEach((item) => { // Appends each related recipe card
    relatedGrid.appendChild(buildRecipeCardElement(item)); // Reuses card builder
  }); // Ends loop
} // Ends renderRelatedRecipes

/* ==================== PAGE 5: RENDER LEGAL & POLICIES PAGE ==================== */
function renderLegalPage(tabKey) { // Renders Disclosure, Privacy, or Cookie policy on #legal=... page
  const legalView = document.getElementById("legalPageView"); // Legal page container
  legalView.classList.remove("hidden"); // Shows page

  const policy = LEGAL_POLICIES[tabKey] || LEGAL_POLICIES.disclosure; // Selects policy object

  document.getElementById("legalBreadcrumbTitle").textContent = policy.title; // Updates breadcrumb
  document.getElementById("legalPageTitle").textContent = policy.title; // Updates main policy heading
  document.getElementById("legalUpdatedDate").textContent = policy.updated; // Updates date line

  // Highlight active policy switcher pill
  document.querySelectorAll("[data-legal-tab]").forEach((btn) => { // Loops through policy pills
    btn.classList.toggle("active", btn.dataset.legalTab === tabKey); // Highlights active policy tab
  }); // Ends loop

  const container = document.getElementById("legalSectionsContainer"); // Sections container
  container.innerHTML = ""; // Clears old policy sections

  policy.sections.forEach((sec) => { // Loops through policy paragraphs
    const block = document.createElement("div"); // Section wrapper
    block.innerHTML = `
      <h2 class="legal-section-heading">${escapeHtml(sec.heading)}</h2>
      <p class="legal-section-text">${escapeHtml(sec.text)}</p>
    `; // Subheading + paragraph
    container.appendChild(block); // Appends section
  }); // Ends sections loop
} // Ends renderLegalPage

/* ==================== FOOTER CATEGORIES & SOCIAL LINKS RENDERING ==================== */
function renderFooterCategories() { // Populates two side-by-side category columns in footer
  const col1 = document.getElementById("footerCategoriesCol1"); // Left category list
  const col2 = document.getElementById("footerCategoriesCol2"); // Right category list
  col1.innerHTML = ""; // Clears col 1
  col2.innerHTML = ""; // Clears col 2

  const leftOrder = ["seasonal", "desserts", "dinner", "snacks"]; // Left column slugs
  const rightOrder = ["vegan", "lunch", "breakfast", "healthy"]; // Right column slugs

  leftOrder.forEach((slug) => { // Populates left column
    const cat = CATEGORIES.find((c) => c.slug === slug); // Finds category object
    if (!cat) return; // Guard
    const li = document.createElement("li"); // List item
    const a = document.createElement("a"); // Link
    a.href = `#category=${encodeURIComponent(cat.slug)}`; // Navigates to filtered category page
    a.textContent = cat.footerLabel; // Category name
    li.appendChild(a); // Appends link to li
    col1.appendChild(li); // Appends li to col 1
  }); // Ends leftOrder loop

  rightOrder.forEach((slug) => { // Populates right column
    const cat = CATEGORIES.find((c) => c.slug === slug); // Finds category object
    if (!cat) return; // Guard
    const li = document.createElement("li"); // List item
    const a = document.createElement("a"); // Link
    a.href = `#category=${encodeURIComponent(cat.slug)}`; // Navigates to filtered category page
    a.textContent = cat.footerLabel; // Category name ("Healthy & Protein" for healthy)
    li.appendChild(a); // Appends link to li
    col2.appendChild(li); // Appends li to col 2
  }); // Ends rightOrder loop
} // Ends renderFooterCategories

function renderSocialLinks() { // Renders circular social media icon buttons in the footer
  const row = document.getElementById("socialLinksRow"); // Social buttons container
  if (!row) return; // Guard
  row.innerHTML = ""; // Clears old buttons

  SOCIAL_LINKS.forEach((soc) => { // Loops through social networks
    const a = document.createElement("a"); // Anchor button
    a.href = soc.url; // Target social URL
    a.target = "_blank"; // Opens in new tab
    a.rel = "noopener noreferrer"; // Security attribute for external links
    a.className = "social-btn"; // Circular button class
    a.setAttribute("aria-label", soc.name); // Screen reader label
    a.title = soc.name; // Tooltip on hover
    a.style.setProperty("--social-color", soc.color); // Sets brand accent color via CSS variable
    a.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${soc.svg}</svg>`; // Social SVG icon
    row.appendChild(a); // Appends circular button
  }); // Ends SOCIAL_LINKS loop
} // Ends renderSocialLinks

/* ==================== SEARCH & INITIALIZATION ==================== */
function handleSearchInput(rawValue) { // Updates search query and opens All Recipes page for live filtering
  searchQuery = String(rawValue || ""); // Keeps typed text while user types spaces or words
  const currentHash = window.location.hash || ""; // Reads current hash
  if (currentHash !== "#recipes" && !currentHash.startsWith("#category=")) { // If on Home, About, Legal, or Single Recipe
    window.location.hash = "#recipes"; // Navigates to All Recipes view
    renderAllRecipesPage(); // Renders filtered results immediately
  } else { // Already on All Recipes or Category view
    hideAllPageViews(); // Ensures other views stay hidden
    updateActiveNavLink("recipes", activeCategory === "all" ? "" : activeCategory); // Highlights Recipes in navbar
    renderAllRecipesPage(); // Re-renders filtered list
  } // Ends if/else
} // Ends handleSearchInput

function initSite() { // Initializes footer year, social links, policy tabs, search, router, and initial render
  document.getElementById("currentYear").textContent = String(new Date().getFullYear()); // Sets current year in footer
  renderFooterCategories(); // Populates footer category columns
  renderSocialLinks(); // Populates circular social media buttons

  // Policy switcher buttons on #legal page
  document.querySelectorAll("[data-legal-tab]").forEach((btn) => { // Wires Disclosure, Privacy, and Cookie tabs
    btn.addEventListener("click", () => { // Switches policy on click
      const tab = btn.dataset.legalTab; // Selected policy key
      window.location.hash = `legal=${encodeURIComponent(tab)}`; // Updates URL hash
    }); // Ends click listener
  }); // Ends loop

  const navSearch = document.getElementById("navSearchInput"); // Top navbar search box
  const pageSearch = document.getElementById("pageSearchInput"); // All Recipes page search box

  navSearch.addEventListener("input", (e) => { // Live search from top navbar
    if (pageSearch.value !== e.target.value) pageSearch.value = e.target.value; // Keeps inputs synced
    handleSearchInput(e.target.value); // Filters recipes
  }); // Ends navSearch listener

  pageSearch.addEventListener("input", (e) => { // Live search from All Recipes page
    if (navSearch.value !== e.target.value) navSearch.value = e.target.value; // Keeps inputs synced
    handleSearchInput(e.target.value); // Filters recipes
  }); // Ends pageSearch listener

  window.addEventListener("hashchange", handleRoute); // Listens for navigation & browser Back/Forward buttons
  handleRoute(); // Renders initial page based on current URL hash
} // Ends initSite

document.addEventListener("DOMContentLoaded", initSite); // Starts site once DOM is ready