/* ==================== CATEGORIES DATA ==================== */
// Categories used across the navbar, All Recipes filter pills, Homepage cards, and Footer columns
const CATEGORIES = [ // Begins CATEGORIES array
  { slug: "seasonal", name: "Seasonal", footerLabel: "Seasonal", description: "Recipes tuned to the weather outside and the holidays ahead." }, // Category 1
  { slug: "vegetarian", name: "Vegetarian", footerLabel: "Vegetarian", description: "Meat-free meals made with satisfying vegetables, grains, and more." }, // Category 2
  { slug: "desserts", name: "Desserts", footerLabel: "Desserts", description: "Sweet treats, cakes and pastries worth the extra spoon." }, // Category 3
  { slug: "lunch", name: "Lunch", footerLabel: "Lunch", description: "Quick mid-day meals and meal-prep that reheats beautifully." }, // Category 4
  { slug: "dinner", name: "Dinner", footerLabel: "Dinner", description: "Hearty mains and family dinners for the end of the day." }, // Category 5
  { slug: "breakfast", name: "Breakfast", footerLabel: "Breakfast", description: "Pancakes, egg dishes and smoothies to start things right." }, // Category 6
  { slug: "snacks", name: "Snacks", footerLabel: "Snacks", description: "Bite-sized treats and finger food for in-between moments." }, // Category 7
  { slug: "healthy", name: "Healthy", footerLabel: "Healthy & Protein", description: "High-protein bowls, fresh seafood and balanced plates." } // Category 8
]; // Ends CATEGORIES array

const THEME_STORAGE_KEY = "scrumptious_theme";

function applyTheme(isDark) {
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

function initThemeToggle() {
  let isDark = false;
  try {
    isDark = localStorage.getItem(THEME_STORAGE_KEY) === "dark";
  } catch (err) {
    console.warn("Could not load theme preference from localStorage:", err);
  }

  applyTheme(isDark);
  document.getElementById("themeToggle").addEventListener("click", () => {
    isDark = document.documentElement.dataset.theme !== "dark";
    applyTheme(isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch (err) {
      console.warn("Could not save theme preference to localStorage:", err);
    }
  });
}


/* ==================== RECIPE DATA ==================== */
// Master list of recipes: every recipe automatically gets its own dedicated page (#recipe=<id>)
const DEFAULT_RECIPES = [ // Begins DEFAULT_RECIPES array
{ // Recipe 1: Breakfast / Coffee Cake
    id: "sour-cream-cinnamon-cake", // Unique URL slug (#recipe=sour-cream-cinnamon-cake)
    title: "Sour Cream Cinnamon Cake", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs
    tags: ["#Desserts", "#Baking", "#CoffeeCake"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "40 min", // Cook time (matches 350°F for ~40 min in instructions)
    totalTime: "50 min", // Total time
    servingsLabel: "8 Slices", // Display servings label
    calories: "200 kcal", // Calories per serving
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "yEwwK1vHNrc", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/sourcream-cinnamon-cake.webp", // Update to match your assets/ image filename
    summary: "Tender, moist Bundt coffee cake made with tangy sour cream and layered with a warm cinnamon-sugar swirl.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "stick", item: "butter (cake)" }, // Cake batter
      { amount: 0.75, unit: "cup", item: "granulated sugar (cake)" },
      { amount: 0.25, unit: "cup", item: "milk" },
      { amount: 2, unit: "", item: "eggs" },
      { amount: 2, unit: "tsp", item: "vanilla extract" },
      { amount: 2, unit: "cups", item: "all-purpose flour" },
      { amount: 0.5, unit: "tsp", item: "baking soda" },
      { amount: 0.5, unit: "tsp", item: "baking powder" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 1, unit: "cup", item: "sour cream" },
      { amount: 0.25, unit: "cup", item: "brown sugar (cinnamon filling)" }, // Cinnamon sugar swirl
      { amount: 0.25, unit: "cup", item: "granulated sugar (cinnamon filling)" },
      { amount: 2, unit: "tsp", item: "ground cinnamon (cinnamon filling)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Cream Butter & Sugar: Beat the butter and ¾ cup sugar in a mixing bowl until light and creamy.",
      "Add Wet Ingredients: Mix in the eggs, milk, and vanilla until well combined.",
      "Add Dry Ingredients: Stir in the flour, baking soda, baking powder, and salt just until combined.",
      "Fold in Sour Cream: Gently fold in the sour cream until smooth—do not overmix.",
      "Make Cinnamon Swirl: Mix the brown sugar, regular sugar, and ground cinnamon in a small bowl.",
      "Layer in Bundt Pan: Grease a Bundt pan with non-stick baking spray, spread half the batter evenly on the bottom, sprinkle the cinnamon sugar over it, and top with the remaining batter.",
      "Bake & Cool: Bake at 350°F for about 40 minutes until the top springs back when lightly pressed (if still jiggly in the center, bake a few minutes longer). Cool briefly, flip onto a plate, and serve with hot coffee or tea."
    ], // Ends steps
    funFact: "Sour cream adds a subtle tang that balances sweetness while keeping baked goods extra moist and tender, and cinnamon has been used in both sweet and savory dishes for thousands of years." // Fun fact
  }, // Ends Sour Cream Cinnamon Cake

  { // Recipe 2: Dessert (featured on Home hero)
    id: "homemade-cinnamon-rolls", // Unique URL slug (#recipe=homemade-cinnamon-rolls)
    title: "Homemade Cinnamon Rolls", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs
    tags: ["#Desserts", "#Baking", "#Family-Favorite"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "25 min", // Cook time
    totalTime: "1 hr 25 min", // Total time
    servingsLabel: "8 Cinnamon Rolls", // Display servings label
    calories: "200 kcal", // Calories per serving
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "aIGPVa0AHhY", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/cinnamon-roll.webp", // Main cinnamon rolls photo in assets/
    summary: "Soft, fluffy homemade cinnamon rolls swirled with buttery cinnamon sugar and topped with rich cream cheese icing.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 4.5, unit: "cups", item: "all-purpose flour (dough)" }, // Dough
      { amount: 1, unit: "package", item: "quick-rise yeast (not active yeast)" },
      { amount: 1, unit: "cup", item: "whole milk (warm, not boiling)" },
      { amount: 0.33, unit: "cup", item: "warm water" },
      { amount: 0.5, unit: "cup", item: "sugar (dough)" },
      { amount: 0.5, unit: "cup", item: "vegetable or avocado oil" },
      { amount: 1, unit: "tsp", item: "vanilla extract (dough)" },
      { amount: 2, unit: "", item: "eggs" },
      { amount: 0.25, unit: "tsp", item: "salt" },
      { amount: 1, unit: "stick", item: "butter, room temperature (filling)" }, // Filling
      { amount: 0.5, unit: "cup", item: "dark brown sugar (filling)" },
      { amount: 3, unit: "tbsp", item: "ground cinnamon (filling)" },
      { amount: 8, unit: "oz", item: "cream cheese (icing)" }, // Icing
      { amount: 1, unit: "stick", item: "butter, room temperature (icing)" },
      { amount: 1.5, unit: "cups", item: "powdered sugar (icing)" },
      { amount: 1, unit: "tbsp", item: "water (icing)" },
      { amount: 1, unit: "tsp", item: "vanilla extract (icing)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Mix Dry Ingredients: Add half the flour and the quick-rise yeast to a stand mixer bowl.",
      "Warm Liquids: Warm milk, water, oil, sugar, salt, and vanilla in a saucepan until warm to the touch (do not boil).",
      "Knead Dough: Add warm liquids and eggs to the flour, mix on low, then beat on high with the dough hook for 3 minutes. Add remaining flour and knead 5 minutes until smooth, elastic, and slightly tacky.",
      "Rest & Prep: Cover with a towel and rest 10 minutes. Mix brown sugar and cinnamon in a small bowl, and prep 1–2 feet of clean dental floss (or a sharp knife).",
      "Roll & Fill: Roll dough on a floured counter into a 12×14-inch rectangle, spread softened butter evenly, and sprinkle cinnamon sugar on top.",
      "Roll & Slice: Roll tightly into a log from the edge closest to you, brushing off excess flour. Use dental floss or a knife to slice into 8 equal rolls.",
      "Second Rise: Place rolls in a greased cake pan, cover, and rest 20–30 minutes. Preheat oven to 375°F halfway through.",
      "Bake: Bake at 375°F for about 30 minutes until golden.",
      "Make Icing & Frost: Beat cream cheese, softened butter, powdered sugar, vanilla, and 1 tbsp water until fluffy. Cool rolls 10 minutes, then frost. (Tip: Refrigerate cut rolls covered overnight for a deeper slow-rise flavor, or melt filling butter with cinnamon sugar into a spread.)"
    ], // Ends steps
    funFact: "Cinnamon rolls originated in Sweden as “kanelbullar” and are traditionally enjoyed with coffee, while the American version is famous for its gooey cream cheese frosting." // Fun fact
  }, // Ends Recipe 2

  { // Recipe 3: Lunch / Kid-Friendly Snack
    id: "octopus-hotdogs", // Unique URL slug (#recipe=octopus-hotdogs)
    title: "Octopus Hotdogs", // Recipe title
    categories: ["lunch", "snacks"], // Category slugs
    tags: ["#Lunch", "#Kid-Friendly", "#Quick"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "15 min", // Cook time
    totalTime: "25 min", // Total time
    servingsLabel: "8 Hotdogs", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "hMKN88P-61g", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/octopus-hotdogs.webp", // Update to match your assets/ image filename
    summary: "Fun, golden-baked pizza-dough octopus hotdogs brushed with egg wash and Parmesan—ready in 25 minutes.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "can", item: "refrigerated pizza dough" },
      { amount: 8, unit: "", item: "hotdogs" },
      { amount: 1, unit: "", item: "egg (for egg wash)" },
      { amount: 2, unit: "tbsp", item: "grated Parmesan cheese (optional, for sprinkling)" }
    ], // Ends ingredients

    steps: [ // Short, clear cooking steps
      "Preheat Oven: Preheat your oven to the temperature listed on the pizza dough package (usually 375°F / 190°C) and line a baking sheet with parchment paper.",
      "Cut Octopus Arms: Slice each hotdog lengthwise about ¾ of the way up into strips to form the octopus legs, leaving the top uncut.",
      "Cut & Wrap Dough: Cut the pizza dough into 3-inch strips (shorter strips prevent overly thick dough) and wrap one strip around the uncut top of each hotdog.",
      "Brush & Sprinkle: Place wrapped hotdogs on the lined baking sheet, brush the dough with whisked egg wash, and sprinkle with Parmesan cheese or herbs if desired.",
      "Bake: Bake for 12–15 minutes (per package directions) until the dough is golden brown and cooked through.",
      "Drain & Serve: Rest baked octopus hotdogs on a paper towel briefly to absorb excess grease so the bottoms stay crisp, then serve warm."
    ], // Ends steps
    funFact: "Shaped hotdogs are a classic staple in Japanese bento boxes, where everyday ingredients are styled into cute animals to make lunches fun for kids and picky eaters." // Fun fact
  }, // Ends Octopus Hotdogs

  { // Recipe 4: Lunch / Mexican Classic
    id: "beef-milanesas", // Unique URL slug (#recipe=beef-milanesas)
    title: "Beef Milanesas", // Recipe title
    categories: ["lunch", "dinner"], // Category slugs
    tags: ["#Lunch", "#Mexican", "#Family-Favorite"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "30 min", // Cook time
    totalTime: "1 hr", // Total time
    servingsLabel: "4 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "enkuhB0QSZE", // YouTube video ID
    baseServings: 4, // Default serving count for ingredient scaling
    image: "assets/milanesas.webp", // Update to match your assets/ image filename
    summary: "Crispy, golden-fried thinly sliced beef cutlets breaded in Italian-style crumbs—a beloved Mexican family classic.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "lbs", item: "beef, thinly sliced" },
      { amount: 2, unit: "cups", item: "Italian-style bread crumbs" },
      { amount: 3, unit: "", item: "eggs" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 0.25, unit: "tsp", item: "black pepper" },
      { amount: 4, unit: "cups", item: "frying oil (avocado oil recommended)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Set Up Breading Station: Spread bread crumbs on a plate. In a mixing bowl, beat the eggs with salt and pepper.",
      "Prep Beef: Ensure the beef cutlets are sliced thinly so they cook quickly and evenly without burning.",
      "Bread the Cutlets: Dip each slice into the egg mixture, then press into the bread crumbs until both sides are evenly coated (for extra crispiness, double-coat by repeating the egg and crumb dip). Stack on a plate with parchment paper between layers to prevent sticking.",
      "Pan-Fry: Heat oil in a frying pan over medium heat until hot. Fry one milanesa at a time for 3–4 minutes per side until golden brown and crispy.",
      "Drain & Serve: Drain on paper towels to absorb excess oil and serve immediately with fresh lemon wedges, rice, beans, or a crisp salad."
    ], // Ends steps
    funFact: "Milanesas trace their roots to breaded cutlets from Italy and Spain before becoming a staple in Mexican home cooking—traditionally created as a delicious way to turn stale leftover bread into crispy, golden crumbs." // Fun fact
  }, // Ends Beef Milanesas

  { // Recipe 5: Dinner / Italian Comfort Classic
    id: "classic-beef-lasagna", // Unique URL slug (#recipe=classic-beef-lasagna)
    title: "Classic Beef Lasagna", // Recipe title
    categories: ["dinner"], // Category slugs
    tags: ["#Dinner", "#Italian", "#ComfortFood"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "1 hr", // Cook time
    totalTime: "2 hrs", // Total time
    servingsLabel: "6 Servings", // Display servings label
    calories: "600 kcal", // Calories per serving
    cuisine: "Italian", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "M3mkTRLAGRY", // YouTube video ID
    baseServings: 6, // Default serving count for ingredient scaling
    image: "assets/lasagna.webp", // Update to match your assets/ image filename
    summary: "Hearty layers of tender lasagna pasta, savory beef marinara, and rich ricotta, parmesan, and melted mozzarella cheese.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "box", item: "lasagna pasta (add 1–1½ cups water before baking if using oven-ready noodles)" },
      { amount: 1, unit: "lb", item: "ground beef (meat filling)" }, // Meat filling
      { amount: 2, unit: "tsp", item: "oil (meat filling)" },
      { amount: 0.5, unit: "cup", item: "chopped onion (meat filling)" },
      { amount: 1, unit: "clove", item: "garlic, finely chopped (meat filling)" },
      { amount: 1, unit: "jar (8 oz)", item: "your favorite marinara/pasta sauce" },
      { amount: 0.25, unit: "cup", item: "water (for meat sauce)" },
      { amount: 1, unit: "pinch", item: "sugar (for meat sauce)" },
      { amount: 0.5, unit: "lb", item: "ricotta cheese (cheese filling)" }, // Cheese filling
      { amount: 4, unit: "cups", item: "mozzarella cheese (divided: 2 cups in filling, 2 cups for topping)" },
      { amount: 1, unit: "cup", item: "grated Parmesan cheese (cheese filling)" },
      { amount: 1, unit: "", item: "egg (cheese filling)" },
      { amount: 2, unit: "tsp", item: "salt (divided: 1 tsp for meat, 1 tsp for cheese)" },
      { amount: 2, unit: "tsp", item: "black pepper (divided: 1 tsp for meat, 1 tsp for cheese)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Cook Noodles: Boil the lasagna noodles according to package directions, then lay them flat on parchment paper so they don't stick. (If using oven-ready noodles, skip boiling and add 1 to 1½ cups of water before baking.)",
      "Cook Meat Sauce: Heat 2 tsp oil in a medium pot, sauté chopped garlic and onion for 1–2 minutes, then add ground beef, 1 tsp salt, and 1 tsp pepper and cook until browned. Stir in half the jar of sauce, ¼ cup water, and a pinch of sugar; bring to a low boil, turn off heat, and set aside (reserve the remaining sauce for layering).",
      "Mix Cheese Filling: In a large bowl, mix ricotta cheese, egg, 1 tsp salt, and 1 tsp pepper until smooth, then fold in Parmesan and 2 cups of the mozzarella (save the remaining 2 cups for the top).",
      "Assemble Layers: Spread ¼ of the reserved sauce on the bottom of a lasagna pan, followed by a layer of noodles, a layer of cheese mixture, another layer of noodles, and a layer of meat sauce. Repeat layers, finishing with noodles, remaining sauce, and the reserved 2 cups of mozzarella on top.",
      "Bake: Cover with foil and bake at 350°F for 30 minutes, then uncover and bake 10 more minutes until bubbly and golden. (For oven-ready noodles, bake at 375°F for 45–60 minutes per package directions.)",
      "Cool & Serve: Let the lasagna rest for a few minutes before slicing so the layers set cleanly. (To freeze, assemble with room-temperature ingredients in an aluminum pan, chill a few hours, then wrap tightly.)"
    ], // Ends steps
    funFact: "Lasagna originated in Italy during the Middle Ages, and its name comes from the Greek word “Laganon”—the earliest known form of flat pasta sheets." // Fun fact
  }, // Ends Classic Beef Lasagna

  { // Recipe 6: Breakfast / Fluffy Buttermilk Pancakes
    id: "fluffy-buttermilk-pancakes", // Unique URL slug (#recipe=fluffy-buttermilk-pancakes)
    title: "Fluffy Buttermilk Pancakes", // Recipe title
    categories: ["breakfast"], // Category slugs
    tags: ["#Breakfast", "#Quick", "#Family-Favorite"], // Tag pills
    prepTime: "15 min", // Prep time
    cookTime: "20 min", // Cook time
    totalTime: "35 min", // Total time
    servingsLabel: "10 Pancakes", // Display servings label
    calories: "90 kcal", // Calories per pancake
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "qLAVQvrZnLg", // YouTube video ID
    baseServings: 10, // Default serving count for ingredient scaling
    image: "assets/pancakes.webp", // Existing pancakes photo in assets/ (match exact case)
    summary: "Light, fluffy golden buttermilk pancakes made from scratch in 35 minutes—delicious with butter, syrup, honey, or strawberry jelly.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "cups", item: "all-purpose flour (unbleached recommended)" },
      { amount: 2, unit: "tsp", item: "baking powder" },
      { amount: 1, unit: "tsp", item: "baking soda" },
      { amount: 5, unit: "tsp", item: "granulated sugar" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 2, unit: "cups", item: "buttermilk (or regular milk)" },
      { amount: 2, unit: "large", item: "eggs" },
      { amount: 2, unit: "tsp", item: "vegetable oil or melted butter" },
      { amount: 1, unit: "tsp", item: "vanilla extract" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Whisk Dry Ingredients: In a large bowl, whisk together the flour, sugar, baking powder, baking soda, and salt.",
      "Whisk Wet Ingredients: In a separate bowl, whisk the buttermilk (or milk), eggs, vegetable oil or melted butter, and vanilla extract.",
      "Combine Gently: Pour the wet mixture into the dry ingredients and stir just until combined—leave a few small lumps so the pancakes stay tender instead of tough.",
      "Heat Griddle: Heat a lightly greased non-stick skillet or griddle over medium-high heat.",
      "Cook Pancakes: Pour ¼-cup portions of batter onto the hot skillet, cook until bubbles form on the surface, then flip and cook until golden brown on both sides.",
      "Keep Warm & Serve: Hold finished pancakes in a low oven while you finish the batch, then serve hot with butter, syrup, honey, or strawberry jelly."
    ], // Ends steps
    funFact: "The tallest stack of pancakes ever recorded stood 3 feet 4 inches high (213 pancakes) in the UK in 2016, while the largest single pancake ever made measured over 49 feet across and weighed more than 6,000 pounds in Rochdale, Manchester in 1994." // Fun fact
  }, // Ends Fluffy Buttermilk Pancakes

  { // Recipe 7: Breakfast / Mom's French Toast
    id: "moms-french-toast", // Unique URL slug (#recipe=moms-french-toast)
    title: "Mom's French Toast", // Recipe title
    categories: ["breakfast"], // Category slugs
    tags: ["#Breakfast", "#Quick", "#Family-Favorite"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "15 min", // Cook time
    totalTime: "25 min", // Total time
    servingsLabel: "8 Slices", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "French", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "2LjIc_ojiw4", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/french-toast.webp", // Update to match your assets/ image filename
    summary: "Thick Texas toast dipped in a rich vanilla-orange custard, pan-seared in butter until golden brown, and dusted with powdered sugar.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 8, unit: "slices", item: "thick-cut bread (such as Texas toast)" },
      { amount: 4, unit: "", item: "eggs" },
      { amount: 0.25, unit: "cup", item: "heavy cream" },
      { amount: 1, unit: "tsp", item: "vanilla extract" },
      { amount: 0.25, unit: "cup", item: "orange juice" },
      { amount: 0.25, unit: "tsp", item: "ground cinnamon" },
      { amount: 1, unit: "pinch", item: "salt" },
      { amount: 0.5, unit: "stick", item: "unsalted butter (cut into 8 small slices)" },
      { amount: 0.33, unit: "cup", item: "powdered sugar (for dusting before serving)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Whisk Custard Mixture: In a shallow dish wide enough for bread slices, whisk together the eggs, heavy cream, vanilla extract, orange juice, ground cinnamon, and salt until smooth.",
      "Preheat Skillet: Heat a pancake griddle or small frying pan over medium heat until hot so the bread forms a golden-brown crust.",
      "Dip Bread: Dip each thick slice of Texas toast into the egg mixture, coating both sides evenly.",
      "Cook in Butter: Melt one small slice of butter on the hot skillet, lay in the dipped bread, and cook for 1–2 minutes per side until golden brown.",
      "Dust & Serve: Serve immediately dusted with powdered sugar alongside syrup, fresh fruit, whipped cream, nuts, or a drizzle of honey."
    ], // Ends steps
    funFact: "French toast dates back to ancient Rome—where it was called “Pan Dulcis”—and is known in France as “pain perdu” (“lost bread”), originally created to transform day-old bread into a warm, golden breakfast treat." // Fun fact
  }, // Ends Mom's French Toast

  { // Recipe 8: Dessert / Chocolate Chip Cookies
    id: "chocolate-chip-cookies", // Unique URL slug (#recipe=chocolate-chip-cookies)
    title: "Chocolate Chip Cookies", // Recipe title
    categories: ["desserts"], // Category slugs
    tags: ["#Desserts", "#Baking", "#Quick"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "40 min", // Total batch bake time across trays
    totalTime: "55 min", // Total time
    servingsLabel: "45 Cookies", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "xs12SqwEPrA", // YouTube video ID
    baseServings: 45, // Default serving count for ingredient scaling
    image: "assets/chocolate-chip-cookies.webp", // Update to match your assets/ image filename
    summary: "Chewy, golden-edged chocolate chip cookies inspired by the classic back-of-the-bag Kirkland Signature recipe—great on their own or sandwiched with ice cream.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1.5, unit: "sticks", item: "butter, melted and cooled slightly (not hot)" },
      { amount: 0.5, unit: "cup", item: "granulated sugar" },
      { amount: 1, unit: "cup", item: "light brown sugar, packed" },
      { amount: 2, unit: "large", item: "eggs (room temperature)" },
      { amount: 1, unit: "tsp", item: "vanilla extract" },
      { amount: 1, unit: "tsp", item: "baking soda" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 2, unit: "cups", item: "all-purpose flour" },
      { amount: 2, unit: "cups", item: "semi-sweet chocolate chips (Kirkland Signature)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Preheat & Prep: Preheat your oven to 375°F (190°C) and line a baking sheet with parchment paper.",
      "Mix Butter & Sugars: In a large mixing bowl, whisk melted (not hot) butter, granulated sugar, and packed light brown sugar until smooth.",
      "Add Wet Ingredients: Whisk in room-temperature eggs and vanilla extract until fully incorporated.",
      "Combine Dry Ingredients: Add baking soda, salt, and flour, mixing just until a dough forms without over-mixing.",
      "Fold in Chocolate Chips: Stir in the 2 cups of chocolate chips until evenly distributed (avoid adding extra chips so the cookies bake evenly without getting dense).",
      "Scoop & Bake: Drop dough balls about 2 inches apart onto the parchment-lined sheet and bake for 10–12 minutes until the edges turn golden brown. (Tip: Scoop extra dough balls to freeze and bake straight from frozen with 1–2 extra minutes.)",
      "Cool & Serve: Let cookies set on the baking sheet for a few minutes before transferring to a wire rack—or sandwich ice cream between two cooled cookies."
    ], // Ends steps
    funFact: "Chocolate chip cookies were invented by accident in the 1930s by Ruth Wakefield at the Toll House Inn in Massachusetts, and today they are one of the most popular cookies worldwide." // Fun fact
  }, // Ends Chocolate Chip Cookies

  { // Recipe 9: Lunch / Healthy / Cilantro Lime Chicken
    id: "cilantro-lime-chicken", // Unique URL slug (#recipe=cilantro-lime-chicken)
    title: "Cilantro Lime Chicken", // Recipe title
    categories: ["lunch", "healthy"], // Category slugs
    tags: ["#Lunch", "#Healthy", "#Mexican", "#Grilling"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "20 min", // Cook time
    totalTime: "1 hr 30 min", // Total time (includes 1 hr marinade)
    servingsLabel: "10 Servings", // Display servings label
    calories: "269 kcal", // Per serving (2,691 kcal total ÷ 10 servings)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "QTTw5zhrVF4", // YouTube video ID
    baseServings: 10, // Default serving count for ingredient scaling
    image: "assets/cilantro-lime-chicken.webp", // Update to match your assets/ image filename
    summary: "Zesty, flavorful grilled chicken marinated in a fresh blend of cilantro, jalapeños, lime juice, and garlic—great on its own, in tacos, or served with rice and sides.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 5, unit: "lbs", item: "chicken breast (cut in half for faster cooking)" },
      { amount: 4, unit: "", item: "jalapeños" },
      { amount: 2, unit: "cloves", item: "garlic" },
      { amount: 1, unit: "bunch", item: "cilantro" },
      { amount: 0.25, unit: "small", item: "onion" },
      { amount: 4, unit: "", item: "limes (juiced)" },
      { amount: 4, unit: "tbsp", item: "white vinegar" },
      { amount: 3, unit: "tbsp", item: "chicken bouillon" },
      { amount: 1, unit: "cup", item: "vegetable oil or olive oil" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Get Ready: Gather all your ingredients and juice the limes.",
      "Blend Marinade: In a blender, combine jalapeños, garlic, onion, cilantro, lime juice, white vinegar, chicken bouillon, and oil. Blend for 1–2 minutes until smooth.",
      "Marinate Chicken: Place the halved chicken breasts in a large mixing bowl and pour the blended mixture over the chicken, coating evenly.",
      "Refrigerate: Cover and refrigerate for at least 1 hour—or overnight—for the best flavor.",
      "Grill: Preheat your grill to medium heat. Grill the chicken for about 7 minutes per side, or until cooked through. (Tip: Grilling works best since the chicken releases water as it cooks.)"
    ], // Ends steps
    funFact: "Cilantro and lime have been paired in Latin American cooking since limes arrived in the New World during the Columbian Exchange, and ancient Egyptians, Greeks, and Romans prized cilantro as both a culinary herb and medicine." // Fun fact
  }, // Ends Cilantro Lime Chicken

  { // Recipe 10: Lunch / Vegetarian / Mexican Squash Sauté
    id: "mexican-squash-saute", // Unique URL slug (#recipe=mexican-squash-saute)
    title: "Mexican Squash Sauté", // Recipe title
    categories: ["lunch", "vegetarian"], // Category slugs
    tags: ["#Lunch", "#Mexican", "#Vegetarian", "#SideDish"], // Tag pills
    prepTime: "13 min", // Prep time
    cookTime: "15 min", // Cook time
    totalTime: "32 min", // Total time
    servingsLabel: "2 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "vMuA7k98vyU", // YouTube video ID
    baseServings: 2, // Default serving count for ingredient scaling
    image: "assets/mexican-squash-saute.webp", // Update to match your assets/ image filename
    summary: "Simple, flavorful Mexican calabacitas sautéed with onion, garlic, and fire-roasted tomatoes, topped with fresh queso and sour cream.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "", item: "Mexican squash (or green/Mexican zucchini)" },
      { amount: 0.25, unit: "", item: "onion, chopped" },
      { amount: 1, unit: "clove", item: "garlic, chopped" },
      { amount: 2, unit: "pinches", item: "salt" },
      { amount: 1, unit: "tsp", item: "chicken bouillon" },
      { amount: 1, unit: "can", item: "Ro*Tel fire-roasted tomatoes (or 1 chopped fresh tomato)" },
      { amount: 1, unit: "cup", item: "fresh queso (for topping)" },
      { amount: 0.5, unit: "cup", item: "sour cream (for topping)" },
      { amount: 2, unit: "tsp", item: "cooking oil (for sautéing)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Sauté Aromatics: Heat 2 teaspoons of oil in a frying pan over medium heat, then add the chopped garlic and onion and sauté for 1–2 minutes until fragrant. (Optional: Sauté diced chicken with the onion and garlic first and cook through before adding the squash.)",
      "Cook Mexican Squash: Add the chopped calabacitas to the pan and sauté for 2 minutes.",
      "Add Tomatoes and Seasoning: Stir in the fire-roasted tomatoes (or chopped fresh tomato), salt, and chicken bouillon, then bring to a boil and lower the heat to a simmer.",
      "Simmer: Cook for about 15 minutes, stirring occasionally, until the squash is tender.",
      "Serve: Remove from heat and serve warm topped with fresh queso and sour cream."
    ], // Ends steps
    funFact: "Zucchini and Mexican squash are low in calories while offering vitamins A and C, potassium, and fiber to support digestion, vision, and immune health." // Fun fact
  }, // Ends Mexican Squash Sauté

  { // Recipe 11: Lunch / Dinner / Homemade Pizza
    id: "homemade-pizza", // Unique URL slug (#recipe=homemade-pizza)
    title: "Homemade Pizza", // Recipe title
    categories: ["lunch", "dinner"], // Category slugs
    tags: ["#Lunch", "#Dinner", "#Italian", "#Baking"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "30 min", // Cook time
    totalTime: "1 hr 5 min", // Total time
    servingsLabel: "12 Slices", // Display servings label
    calories: "180 kcal", // Calories per slice
    cuisine: "Italian", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "3xOnpNXgzT4", // YouTube video ID
    baseServings: 12, // Default serving count for ingredient scaling
    image: "assets/pizza.webp", // Update to match your assets/ image filename
    summary: "Homemade pizza with a crispy or chewy crust, melted mozzarella, and customizable toppings—great for family meals, parties, or freezing ahead.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1.33, unit: "cups", item: "warm water (100–110°F / 38–43°C; keep under 130°F so yeast does not die)" },
      { amount: 1, unit: "packet", item: "Red Star Platinum instant yeast or Fleischmann's RapidRise instant yeast" },
      { amount: 1, unit: "tbsp", item: "granulated sugar" },
      { amount: 0.33, unit: "cup", item: "oil (avocado oil or any cooking oil), plus 4 tsp for brushing dough" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 3.5, unit: "cups", item: "unbleached all-purpose flour" },
      { amount: 2, unit: "tsps", item: "cornmeal for dusting the pan (optional)" },
      { amount: 1, unit: "lb", item: "mozzarella cheese" },
      { amount: 1, unit: "jar", item: "pizza sauce or spaghetti sauce (about 1 cup used)" },
      { amount: 1, unit: "serving", item: "pepperonis or favorite toppings (wash and pat veggies dry)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Activate Yeast: Stir warm water, yeast, and sugar together in a bowl and let sit for 5–10 minutes until bubbly and doubled.",
      "Mix Dry Ingredients: Add flour and salt to a large mixing bowl while waiting for the yeast mixture.",
      "Combine Ingredients: Pour the risen yeast mixture and oil into the flour and mix by hand, spatula, or wooden spoon until a dough forms.",
      "Knead Dough: Transfer to a floured surface and knead until it is no longer sticky and the dough springs back when you press it with your fingers. Rub a little oil on your hands and coat the dough, then cover with plastic wrap or a kitchen towel.",
      "Let Dough Rest: Let the dough rest for about 1 hour until doubled in size.",
      "Prepare Dough for Baking: Make 1 thick-crust pizza or divide into 2 portions for thin crust. Roll out slightly larger than your pan to allow for shrinkage, dust or lightly oil the pan, and transfer the dough.",
      "Assemble Pizza: Poke random holes in the dough with a fork, brush lightly with olive oil, spread about 5 large spoonfuls of sauce, and add cheese and toppings. Keep toppings light so the cheese stays visible and the crust does not get soggy.",
      "Bake: Bake at 450°F for about 17–20 minutes for thick crust or 14–16 minutes for thin crust (or bake from frozen at 425°F for about 17 minutes), watching closely for oven differences.",
      "Serve or Freeze: Serve hot from the oven. To freeze, cool all ingredients completely, wrap in plastic wrap, and freeze flat for 1–2 hours before stacking."
    ], // Ends steps
    funFact: "While flatbreads go back to ancient times, modern pizza originated in Naples, Italy, and has since become a global favorite with endless topping combinations." // Fun fact
  }, // Ends Homemade Pizza

  { // Recipe 12: Healthy / Lunch / Avocado Oil Flour Tortillas
    id: "avocado-oil-flour-tortillas", // Unique URL slug (#recipe=avocado-oil-flour-tortillas)
    title: "Avocado Oil Flour Tortillas", // Recipe title
    categories: ["healthy", "lunch"], // Category slugs
    tags: ["#Healthy", "#Lunch", "#Mexican", "#Baking"], // Tag pills
    prepTime: "20 min", // Prep time
    cookTime: "20 min", // Cook time
    totalTime: "45 min", // Total time
    servingsLabel: "24 Tortillas", // Display servings label
    calories: "80 kcal", // Calories per tortilla
    cuisine: "Mexican", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "ZX2b9AqW56A", // YouTube video ID
    baseServings: 24, // Default serving count for ingredient scaling
    image: "assets/avocado-oil-flour-tortillas.webp", // Update to match your assets/ image filename
    summary: "Soft, flexible homemade flour tortillas made with heart-healthy avocado oil—great for burritos, breakfast wraps, quesadillas, and everyday meals.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 3, unit: "cups", item: "all-purpose flour (unbleached all-purpose flour preferred)" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 1, unit: "tsp", item: "baking powder" },
      { amount: 0.33, unit: "cup", item: "avocado oil (plus extra oil for coating dough)" },
      { amount: 1.25, unit: "cups", item: "warm water (microwaved about 30 seconds)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Measure Dry Ingredients: Add flour, salt, and baking powder to a large mixing bowl (or make a flour volcano on a clean counter with salt and baking powder in the center).",
      "Measure Oil & Warm Water: Measure out the avocado oil and warm the water (about 30 seconds in the microwave).",
      "Mix & Knead Dough: Add the avocado oil and warm water to the dry ingredients and mix with a wooden spoon until a dough forms. Knead in the bowl or on a floured counter for about 10–15 minutes until smooth and shiny, then rub a little oil on your hands and the dough ball.",
      "Rest Dough: Cover with plastic wrap or a clean kitchen towel and rest for at least 30 minutes (or up to a few hours, or overnight covered in plastic wrap).",
      "Divide & Roll: Divide the dough into 16 portions (per recipe instructions), shape into balls, and roll each out on a floured surface with a rolling pin into a round tortilla.",
      "Cook Tortillas: Preheat a skillet or griddle over medium heat for 2–3 minutes. Cook each tortilla until bubbles form (about 30 seconds), flip, and cook another 30 seconds until lightly browned spots appear.",
      "Store Warm & Enjoy: Stack cooked tortillas inside a clean kitchen towel or aluminum foil to keep warm while cooking the rest, and serve with burritos, breakfast wraps, or quesadillas."
    ], // Ends steps
    funFact: "Avocado oil brings heart-healthy monounsaturated fats to traditional flour tortillas, giving a modern health-minded twist to a versatile staple used across Mexican and global dishes." // Fun fact
  }, // Ends Avocado Oil Flour Tortillas
  { // Recipe 13: Lunch / Dinner / Chicken Milanesas
    id: "chicken-milanesas", // Unique URL slug (#recipe=chicken-milanesas)
    title: "Chicken Milanesas", // Recipe title
    categories: ["lunch", "dinner"], // Category slugs
    tags: ["#Lunch", "#Dinner", "#Chicken", "#Crispy"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "30 min", // Cook time
    totalTime: "1 hr", // Total time
    servingsLabel: "4 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "KqH5NF6K00c", // YouTube video ID
    baseServings: 4, // Default serving count for ingredient scaling
    image: "assets/chicken-milanesa.webp", // Update to match your assets/ image filename
    summary: "Crispy, golden-fried Chicken Milanesas breaded in seasoned Italian breadcrumbs—a traditional Mexican family favorite great with rice, beans, salad, or sandwiches.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "lbs", item: "chicken breast, cut into thin slices" },
      { amount: 2, unit: "cups", item: "Italian-style bread crumbs (seasoned Italian crumbs recommended)" },
      { amount: 3, unit: "", item: "eggs" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 0.25, unit: "tsp", item: "pepper" },
      { amount: 4, unit: "cups", item: "oil for frying (avocado oil recommended)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Ingredients: Pour the bread crumbs onto a plate and set aside. In a mixing bowl, beat the eggs with salt and pepper and set aside.",
      "Slice Chicken Thinly: Slice the chicken breasts in half or into thin cutlets so they cook quickly and evenly without burning.",
      "Bread the Chicken: Dip each chicken slice into the beaten egg mixture, then coat both sides in bread crumbs. Place on a plate, using parchment paper between layers if stacking or prepping ahead. (Optional: Double-dip in egg and bread crumbs for extra crunch.)",
      "Pan-Fry: Heat oil in a frying pan over medium heat. Once hot, fry one milanesa at a time for about 3–4 minutes per side until golden brown and crispy.",
      "Drain & Serve: Transfer cooked milanesas to paper towels to drain excess oil, then serve immediately with your favorite sides or lemon wedges."
    ], // Ends steps
    funFact: "Chicken Milanesas trace their roots to Milan, Italy's Cotoletta alla Milanese and were adapted across Mexico and Latin America, where home cooks traditionally used stale bread for crumbs and served the cutlets with rice, beans, salad, or sandwiches." // Fun fact
  }, // Ends Chicken Milanesas

  { // Recipe 14: American / Baking / Perfect White Bread Dough
    id: "perfect-white-bread-dough", // Unique URL slug (#recipe=perfect-white-bread-dough)
    title: "Perfect White Bread Dough", // Recipe title
    categories: ["breakfast", "lunch"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
    tags: ["#Baking", "#Bread", "#Breakfast", "#Lunch"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "45 min", // Cook time (includes 2 hr resting/rising time in source)
    totalTime: "3 hr 15 min", // Total active + resting time
    servingsLabel: "12 Slices", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "", // Add YouTube video ID when available
    baseServings: 12, // Default serving count for ingredient scaling
    image: "assets/perfect-white-bread-dough.webp", // Update to match your assets/ image filename
    summary: "Soft, fluffy homemade white bread made with bread flour, dry milk, butter, and a touch of ground ginger—great for sandwiches, toast, or everyday meals.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "pack", item: "active dry yeast" },
      { amount: 3, unit: "cups", item: "warm water (105–115°F)" },
      { amount: 3, unit: "tbsp", item: "sugar" },
      { amount: 1, unit: "pinch", item: "ground ginger" },
      { amount: 7, unit: "cups", item: "bread flour (plus extra for shaping)" },
      { amount: 0.5, unit: "cup", item: "dry powder milk" },
      { amount: 2, unit: "tsp", item: "salt" },
      { amount: 0.25, unit: "cup", item: "unsalted butter, softened (plus 1/4 cup melted butter for brushing)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Activate Yeast: Combine warm water, sugar, and yeast in a mixing bowl, stir, and let sit for 5–10 minutes until bubbly.",
      "Mix Dry Ingredients: Combine bread flour, dry milk, salt, and ground ginger in a stand mixer bowl.",
      "Combine & Knead: Add the activated yeast mixture to the dry ingredients and mix on low speed. Gradually add softened butter, then knead for 10 minutes until soft and elastic.",
      "First Rise: Place the dough in a greased bowl, cover with plastic wrap and a kitchen towel, and let rise in a warm spot for 1–2 hours until doubled in size. (Tip: In a cool kitchen, warm the oven for 1 minute and turn it off before placing dough inside.)",
      "Shape Loaves: Punch down the dough, divide into two equal parts, shape into loaves, and place in greased 9×5-inch loaf pans.",
      "Second Rise: Cover the loaf pans with a kitchen towel and let rise for another 1–2 hours until doubled in size.",
      "Bake: Preheat oven to 350°F and bake the loaves for 35–40 minutes until golden brown.",
      "Butter & Cool: Brush immediately with melted butter after baking, remove from pans, and cool completely on a rack before slicing so the loaves do not squish."
    ], // Ends steps
    funFact: "Yeast-fermented bread dates back over 6,000 years to ancient Egypt, and white bread became a major American household staple in the 1920s when pre-sliced bread was introduced." // Fun fact
  }, // Ends Perfect White Bread Dough

  { // Recipe 15: Lunch / Dinner / Shredded Beef Rolled Tacos
    id: "shredded-beef-rolled-tacos", // Unique URL slug (#recipe=shredded-beef-rolled-tacos)
    title: "Shredded Beef Rolled Tacos", // Recipe title
    categories: ["lunch", "dinner"], // Category slugs
    tags: ["#Lunch", "#Dinner", "#Mexican", "#PartyFood"], // Tag pills
    prepTime: "20 min", // Prep time
    cookTime: "20 min", // Cook time
    totalTime: "40 min", // Total time
    servingsLabel: "20 Flautas", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "ZrrFLleWejI", // YouTube video ID
    baseServings: 20, // Default serving count for ingredient scaling
    image: "assets/rolled-tacos.webp", // Update to match your assets/ image filename
    summary: "Crispy, golden-fried shredded beef rolled tacos (flautas) seasoned with cumin and chili powder, served hot with cheese, lettuce, sour cream, and salsa.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "cups", item: "cooked shredded beef" },
      { amount: 20, unit: "", item: "corn tortillas" },
      { amount: 1, unit: "cup", item: "shredded cheese" },
      { amount: 1, unit: "cup", item: "sour cream" },
      { amount: 2, unit: "cups", item: "shredded lettuce" },
      { amount: 1, unit: "", item: "potato, cooked and mashed" },
      { amount: 0.5, unit: "cup", item: "onion, diced" },
      { amount: 2, unit: "cloves", item: "garlic, minced" },
      { amount: 1, unit: "tsp", item: "ground cumin" },
      { amount: 1, unit: "tsp", item: "chili powder" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 1, unit: "serving", item: "salt and pepper to taste" },
      { amount: 1, unit: "liter", item: "vegetable oil for frying" },
      { amount: 1, unit: "serving", item: "optional toppings: salsa, sour cream, guacamole, diced tomatoes" },
      { amount: 1, unit: "box", item: "toothpicks (for securing while frying; remove before serving)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prepare Filling: Heat a little oil in a skillet over medium heat and sauté diced onion and minced garlic until soft. Stir in cooked shredded beef, ground cumin, chili powder, salt, and pepper, cooking until heated through and combined.",
      "Warm Tortillas: Place corn tortillas in a plastic bag and microwave for 1–2 minutes so they stay pliable and do not crack when rolled.",
      "Assemble Flautas: Spoon beef mixture and a sprinkle of cheese onto each tortilla, roll tightly, and secure with a toothpick.",
      "Fry in Batches: Heat oil in a pan over medium-high heat and fry rolled tacos in batches until golden and crispy, turning occasionally for even browning. Drain on paper towels.",
      "Serve: Remove toothpicks carefully before serving, then top with shredded lettuce, cheese, sour cream, salsa, guacamole, or diced tomatoes."
    ], // Ends steps
    funFact: "“Rolled tacos” is the English name for “flautas” (meaning “flutes”), referring to their long rolled shape—traditionally made with corn tortillas in Mexico and enjoyed with a variety of fillings and toppings." // Fun fact
  }, // Ends Shredded Beef Rolled Tacos

  { // Recipe 16: Lunch / Dinner / Red Rice
    id: "red-rice", // Unique URL slug (#recipe=red-rice)
    title: "Red Rice", // Recipe title
    categories: ["lunch", "dinner"], // Category slugs
    tags: ["#Lunch", "#Dinner", "#Mexican", "#SideDish"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "25 min", // Cook time
    totalTime: "39 min", // Total time
    servingsLabel: "8 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "GcGUhh-OoPw", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/red-rice.webp", // Update to match your assets/ image filename
    summary: "Traditional Mexican red rice (arroz rojo) toasted in oil with onion and garlic, then simmered in tomato sauce and chicken bouillon—a classic side for everyday meals or gatherings.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "cups", item: "rice" },
      { amount: 4, unit: "cups", item: "water" },
      { amount: 1, unit: "clove", item: "garlic, chopped" },
      { amount: 0.25, unit: "", item: "onion" },
      { amount: 1, unit: "can (8 oz)", item: "tomato sauce (Hunts tomato sauce with basil, garlic, and oregano used)" },
      { amount: 3, unit: "tsp", item: "chicken bouillon" },
      { amount: 2, unit: "tsp", item: "oil (for toasting rice)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Heat Pan & Toast Rice: Heat a frying pan over medium heat, add 2 teaspoons of oil, and stir in the rice frequently to toast evenly.",
      "Sauté Aromatics: After a few minutes, add the chopped garlic and onion and stir for 2–3 minutes until fragrant.",
      "Add Sauce, Water & Bouillon: Pour in the tomato sauce, 4 cups of water, and chicken bouillon, stirring to combine, then bring to a boil.",
      "Simmer Covered: Once boiling, cover with a lid, turn the heat to low, and simmer for 10–15 minutes until the rice is cooked and liquid is absorbed. (Tip: Do not stir once covered and turned down, and let it rest a few minutes before fluffing so it does not turn mushy.)",
      "Fluff & Serve: Remove from heat, fluff gently with a fork, and serve warm."
    ], // Ends steps
    funFact: "Known as “Arroz Rojo” in Mexico, red rice is a staple side dish at family tables and festive occasions, getting its color from tomato sauce and optional heat from chopped chili peppers." // Fun fact
  }, // Ends Red Rice

  { // Recipe 17: Lunch / Vegetarian / Chipotle Mushroom Fajitas
    id: "chipotle-mushroom-fajitas", // Unique URL slug (#recipe=chipotle-mushroom-fajitas)
    title: "Chipotle Mushroom Fajitas", // Recipe title
    categories: ["lunch", "vegetarian", "dinner"], // Category slugs
    tags: ["#Lunch", "#Vegetarian", "#Mexican", "#Healthy"], // Tag pills
    prepTime: "20 min", // Prep time
    cookTime: "40 min", // Cook time
    totalTime: "1 hr 4 min", // Total time
    servingsLabel: "4 Servings", // Display servings label
    calories: "200 kcal", // Calories per serving
    cuisine: "Mexican", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "L91UpulhUhs", // YouTube video ID
    baseServings: 4, // Default serving count for ingredient scaling
    image: "assets/chipotle-mushroom-fajitas.webp", // Update to match your assets/ image filename
    summary: "Smoky, savory chipotle mushroom fajitas made with portabella mushrooms, bell peppers, and onions marinated in chipotle sauce—great with tortillas, guacamole, and toppings.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 4, unit: "large", item: "portabella mushrooms, stems removed and sliced into long strips" },
      { amount: 1, unit: "", item: "red bell pepper, seeded and sliced into long strips" },
      { amount: 1, unit: "", item: "green bell pepper, seeded and sliced into long strips" },
      { amount: 1, unit: "", item: "orange or yellow bell pepper, seeded and sliced into long strips" },
      { amount: 0.5, unit: "", item: "yellow or white onion, quartered slices" },
      { amount: 2, unit: "tbsps", item: "oil (avocado oil recommended)" },
      { amount: 1, unit: "can (220g)", item: "La Costeña salsa de chipotle" },
      { amount: 1, unit: "serving", item: "avocado oil spray (for baking)" },
      { amount: 1, unit: "gallon", item: "Ziploc bag (for marinating)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Marinade Base: Add 2 tablespoons of avocado oil and the full 220g can of La Costeña salsa de chipotle to a 1-gallon Ziploc bag.",
      "Slice Vegetables: Wash and slice the portabella mushrooms (remove stems first), red, green, and orange/yellow bell peppers into long strips, and slice the onion into 4–5 rounds then cut into quarters.",
      "Marinate & Preheat: Add all sliced vegetables to the Ziploc bag, seal, and shake for 1–2 minutes until well coated. Let sit for 20 minutes while preheating your oven to 425°F.",
      "Bake: Spread the marinated vegetable mixture evenly on a parchment-lined baking sheet, lightly spray with avocado oil spray, and bake at 425°F for about 30 minutes.",
      "Rest & Serve: Remove from the oven, cover with aluminum foil for 5–10 minutes to keep the vegetables juicy, and serve with warm tortillas, guacamole, and your favorite fajita toppings."
    ], // Ends steps
    funFact: "Portabella mushrooms bring a meaty texture and umami richness with a smaller land and water footprint than traditional livestock, while chipotle peppers get their smoky depth from dried, smoked jalapeños (from the Nahuatl word “chilpoctli”)." // Fun fact
  }, // Ends Chipotle Mushroom Fajitas

  { // Recipe 18: Lunch / Healthy / Lentil Soup
    id: "lentil-soup", // Unique URL slug (#recipe=lentil-soup)
    title: "Lentil Soup", // Recipe title
    categories: ["lunch", "healthy", "dinner"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
    tags: ["#Lunch", "#Healthy", "#Mexican", "#Soup"], // Tag pills
    prepTime: "20 min", // Prep time
    cookTime: "20 min", // Cook time
    totalTime: "45 min", // Total time
    servingsLabel: "8 Servings", // Display servings label
    calories: "200 kcal", // Calories per serving
    cuisine: "Mexican", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "6U1lLjQMTl8", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/lentils.webp", // Update to match your assets/ image filename
    summary: "Hearty, nutritious lentil soup simmered with onion, garlic, celery, tomato, and chicken bouillon—great for everyday meals, cozy nights, or meal prep.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "lb", item: "uncooked lentils" },
      { amount: 8, unit: "cups", item: "water" },
      { amount: 2, unit: "tsp", item: "oil" },
      { amount: 1, unit: "", item: "tomato, chopped into small cubes" },
      { amount: 2, unit: "stalks", item: "celery, chopped" },
      { amount: 0.25, unit: "", item: "onion, chopped" },
      { amount: 1, unit: "clove", item: "garlic, chopped" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 4, unit: "tsp", item: "chicken bouillon" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Sauté Aromatics: Heat 2 teaspoons of oil in a large pot over medium heat. Once hot, add the chopped onion and garlic and sauté for 1 minute.",
      "Add Celery: Stir in the chopped celery and sauté for 2 minutes until the onion and celery look shiny and slightly translucent.",
      "Add Tomatoes: Stir in the chopped tomato and cook for 1 more minute.",
      "Add Lentils and Liquids: Add the lentils, water, salt, and chicken bouillon, then bring to a boil.",
      "Simmer: Lower the heat to low and cover the pot with a small crack for steam to escape. Simmer for 10–15 minutes until the lentils are soft and tender when pressed with a spoon or fork.",
      "Cool and Serve: Turn off the heat and let the soup sit for a few minutes to cool slightly before serving."
    ], // Ends steps
    funFact: "Lentils have been cultivated for over 9,000 years as one of the earliest domesticated crops, and they pack protein, fiber, iron, and folate across green, brown, red, and black varieties." // Fun fact
  }, // Ends Lentil Soup

  { // Recipe 19: Lunch / Dinner / Spicy Chicken Wraps
    id: "spicy-chicken-wraps", // Unique URL slug (#recipe=spicy-chicken-wraps)
    title: "Spicy Chicken Wraps", // Recipe title
    categories: ["lunch", "dinner"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
    tags: ["#Lunch", "#Dinner", "#Chicken", "#Wraps"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "15 min", // Cook time
    totalTime: "45 min", // Total time
    servingsLabel: "2 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Chinese", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "HHcwn3PLwB0", // YouTube video ID
    baseServings: 2, // Default serving count for ingredient scaling
    image: "assets/spicy-chicken-wraps.webp", // Update to match your assets/ image filename
    summary: "Quick, savory Spicy Chicken Wraps with serrano heat, bell peppers, basil, soy sauce, dark brown sugar, and fresh lime—great in lettuce wraps or over rice.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 4, unit: "tsp", item: "vegetable oil (avocado oil recommended)" },
      { amount: 3, unit: "", item: "green onions, chopped (plus 2 green onions chopped for garnish)" },
      { amount: 0.25, unit: "", item: "red bell pepper, sliced into long strips and cut in half" },
      { amount: 2, unit: "cloves", item: "garlic, chopped" },
      { amount: 1, unit: "lb", item: "chicken breast (about 2 large chicken breasts), chopped into small pieces" },
      { amount: 1, unit: "", item: "serrano pepper (add 1 more for extra spice, or remove seeds for less heat)" },
      { amount: 2, unit: "tsp", item: "dark brown sugar" },
      { amount: 4, unit: "tsp", item: "soy sauce" },
      { amount: 0.25, unit: "tsp", item: "black pepper" },
      { amount: 1, unit: "cup", item: "basil, chopped" },
      { amount: 0.5, unit: "", item: "lime juice" },
      { amount: 4, unit: "", item: "limes cut into wedges (for garnishing)" },
      { amount: 1, unit: "tsp", item: "salt (or 2 tsp fish sauce)" },
      { amount: 1, unit: "head", item: "lettuce (for lettuce wraps)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Ingredients: Wash and chop the vegetables. Chop garlic and green onions into small pieces, slice bell pepper into long strips and halve them, chop basil, and cut limes into 4 wedges. Chop chicken breast into small pieces and stir together soy sauce and dark brown sugar.",
      "Cook Veggies: Heat oil in a skillet, add chopped green onions and garlic, and sauté for 1 minute until the garlic looks shiny. Stir in chopped chiles for 30 seconds, then bell pepper for 30 seconds, and transfer the veggies to a plate.",
      "Cook Chicken: Return the skillet to the stove, add the chopped chicken, and cook for about 5 minutes until done.",
      "Combine & Finish: Return the green onion mixture to the pan along with the soy sauce mixture, black pepper, and salt (or fish sauce), stirring to coat. Remove from heat and stir in chopped basil and lime juice.",
      "Serve: Spoon onto lettuce leaves with a lime wedge, garnish with chopped green onions (or optional chopped walnuts), or serve over rice."
    ], // Ends steps
    funFact: "Basil adds bright aroma and rich flavor to the dish and is prized for its anti-inflammatory properties." // Fun fact
  }, // Ends Spicy Chicken Wraps

  { // Recipe 20: Dinner / Red Beef Tamales
    id: "red-beef-tamales", // Unique URL slug (#recipe=red-beef-tamales)
    title: "Red Beef Tamales", // Recipe title
    categories: ["dinner"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
    tags: ["#Dinner", "#Mexican", "#Tamales", "#HolidayMeals"], // Tag pills
    prepTime: "2 hr", // Prep time
    cookTime: "8 hr", // Cook time
    totalTime: "10 hr 10 min", // Total time (includes 10 min resting time)
    servingsLabel: "1 Dozen", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Hard", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "DFHn0xYNptM", // YouTube video ID
    baseServings: 12, // Default serving count for ingredient scaling
    image: "assets/red-beef-tamales.webp", // Update to match your assets/ image filename
    summary: "Traditional Red Beef Tamales with fluffy masa, savory strained New Mexico red chile sauce, and tender shredded beef steamed in corn husks—great for gatherings, holidays, or batch freezing.", // Short summary
    ingredients: [ // Scalable ingredient list (Masa, Red Chile, Meat, and Other)
      { amount: 20, unit: "lbs", item: "masa para tamales sin preparar (unprepared tamale masa at room temperature)" },
      { amount: 2, unit: "lbs", item: "manteca morreal or animal lard (vegetable lard substitute makes tamales less fluffy)" },
      { amount: 7, unit: "tsps", item: "salt for masa (6–8 tsp or to taste)" },
      { amount: 4, unit: "tsps", item: "garlic powder (for masa)" },
      { amount: 2, unit: "tsps", item: "baking powder (for masa)" },
      { amount: 0.5, unit: "tsp", item: "baking soda (for masa)" },
      { amount: 2, unit: "tbsps", item: "chicken bouillon (or miso for vegan substitute if not using meat cooking liquid)" },
      { amount: 2.5, unit: "cups", item: "lukewarm water for masa (2–3 cups; never hot so raising agents stay active)" },
      { amount: 2, unit: "bags", item: "New Mexico red chile pods, stemmed and seeded" },
      { amount: 1, unit: "", item: "white or yellow medium onion (or 1/2 large onion) for red chile" },
      { amount: 4, unit: "cloves", item: "garlic (for red chile)" },
      { amount: 0.5, unit: "tsp", item: "dried oregano (for red chile)" },
      { amount: 3, unit: "tsps", item: "salt (for red chile)" },
      { amount: 1, unit: "tsp", item: "ground cumin (for red chile)" },
      { amount: 2, unit: "tsps", item: "chicken bouillon (for red chile)" },
      { amount: 1, unit: "tsp", item: "black pepper (for red chile)" },
      { amount: 2, unit: "", item: "green bell peppers (for red chile)" },
      { amount: 1, unit: "stalk", item: "celery (for red chile)" },
      { amount: 2, unit: "tsps", item: "oil (for red chile)" },
      { amount: 2.5, unit: "cups", item: "water for red chile (2–3 cups, about 1 cup per blender batch)" },
      { amount: 10, unit: "lbs", item: "beef for shredding (such as pot roast or roast beef chunks)" },
      { amount: 2, unit: "cloves", item: "garlic (for meat)" },
      { amount: 1, unit: "", item: "white or yellow medium onion (or 1/2 large onion) for meat" },
      { amount: 1, unit: "stalk", item: "celery (for meat)" },
      { amount: 1, unit: "serving", item: "carrot or a handful of bite-size carrots (for meat)" },
      { amount: 2, unit: "tsps", item: "salt (for meat)" },
      { amount: 1, unit: "tsp", item: "pepper (for meat)" },
      { amount: 2, unit: "", item: "bay leaves (2 large or 3 medium)" },
      { amount: 3, unit: "cups", item: "water (for cooking meat)" },
      { amount: 3, unit: "packs", item: "corn husks" },
      { amount: 1, unit: "gallon", item: "freezer-safe Ziploc bags (about 12 tamales per bag for freezing)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Cook Meat (Day 1): Place beef chunks in a large baking pan with 2 garlic cloves, 1 medium (or 1/2 large) onion, 1 celery stalk, carrots, 2 tsp salt, 1 tsp pepper, 2–3 bay leaves, and 3 cups water. Bake at 200°F for 8–10 hours (or overnight / pressure cooker) until fork-tender, then shred and set aside to cool.",
      "Soak Chiles & Husks (Day 1): Remove stems and seeds from the New Mexico chiles, submerge in a large pot of water under a weighted lid for 6–8 hours or overnight so they soften evenly. In a sink or large bucket, submerge 3 packs of corn husks under a weighted lid so they stay underwater.",
      "Make Red Chile Sauce (Day 2): Blend soaked chiles with the chile aromatics, chicken bouillon, and water in batches (about 5 minutes per blender load, ~3 batches total), then strain thoroughly. Warm 2 tsp oil in a large pan over medium heat, remove from heat, pour in the strained chile, and stir continuously over medium heat for 5–10 minutes until darkened and boiling, then remove from heat.",
      "Combine Beef & Chile: Mix the shredded beef with the red chile sauce and let cool while preparing the masa.",
      "Make Masa: Beat lard in an electric mixer on level 2–3 for about 15 minutes until fluffy. Add room-temperature masa, remaining masa seasonings, and fluffy lard to a large bowl, then mix by hand for 10–20 minutes with 2–3 cups lukewarm water until light and fluffy (a small test piece should float for a couple of seconds).",
      "Rinse Husks & Assemble: Rinse each corn husk individually to remove silk, dirt, or debris and drain. Spread a spoonful of masa onto a husk, add a scoop of red chile beef, fold both sides in, fold the tail end toward the seam, and pack into a bag or container.",
      "Steam & Freeze: Stand tamales in a double steamer pot over water (with a penny in the bottom water to listen for boiling—refill if silent), cover with leftover husks or a kitchen/paper towel to trap moisture, and steam over medium heat for 25–35 minutes. Freeze uncooked tamales (about 12 per bag) for up to 6 months and steam frozen for 45–60 minutes, or thaw cooked frozen tamales in the fridge before steaming warm."
    ], // Ends steps
    funFact: "Tamales trace back to ancient Mesoamerican civilizations like the Maya and Aztecs as practical, portable food for travelers and warriors, and remain a staple for holidays and family gatherings like Christmas and Día de los Muertos." // Fun fact
  }, // Ends Red Beef Tamales

  { // Recipe 21: Dinner / Creamy Mashed Potatoes
    id: "creamy-mashed-potatoes", // Unique URL slug (#recipe=creamy-mashed-potatoes)
    title: "Creamy Mashed Potatoes", // Recipe title
    categories: ["dinner"], // Category slugs
    tags: ["#Dinner", "#ComfortFood", "#SideDish", "#American"], // Tag pills
    prepTime: "15 min", // Prep time
    cookTime: "25 min", // Cook time
    totalTime: "45 min", // Total time (includes 5 min resting time)
    servingsLabel: "8 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "y1KhAz258jU", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/mashed-potatoes.webp", // Update to match your assets/ image filename
    summary: "Smooth, buttery mashed potatoes made with russet potatoes, butter, heavy cream, salt, pepper, and optional garlic powder—a classic comfort side dish.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 8, unit: "servings", item: "russet potatoes (peeled and cut into evenly sized chunks; ~4–5 lbs)" },
      { amount: 1, unit: "stick", item: "butter (plus optional pinch of nutmeg or drizzle of truffle oil)" },
      { amount: 0.5, unit: "cup", item: "heavy cream (plus extra heavy cream or milk to adjust consistency if needed)" },
      { amount: 1, unit: "tsp", item: "salt (adjust to taste)" },
      { amount: 0.5, unit: "tsp", item: "ground pepper" },
      { amount: 0.5, unit: "tsp", item: "garlic powder (optional)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prepare the Potatoes: Wash and peel the russet potatoes, then cut them into evenly sized chunks so they cook uniformly.",
      "Boil the Potatoes: Place the cut potatoes in a large pot, cover with water, bring to a boil, and boil for about 20 minutes until fork-tender.",
      "Drain and Mash: Turn off the heat, drain the water, return the potatoes to the pot, and mash with a potato masher (or heavy-duty plastic cup) without over-mashing so they do not become gluey.",
      "Add Butter, Cream & Seasonings: Stir in the stick of butter, heavy cream, salt, ground pepper, and optional garlic powder until combined. (Tip: Briefly use a hand mixer only if you want an extra-smooth finish without lumps.)",
      "Gentle Reheat & Adjust: Return the pot to medium heat, stirring occasionally to absorb flavors without burning, and add a splash more heavy cream or milk if you want a looser consistency.",
      "Serve Warm: Spoon into a serving dish (or portion with an ice cream scoop) and serve warm—great on its own or with gravy."
    ], // Ends steps
    funFact: "Potatoes supply potassium and have been a global food staple for centuries, while mashed potatoes are believed to have originated in the United Kingdom in the late 17th century." // Fun fact
  }, // Ends Creamy Mashed Potatoes

  { // Recipe 22: Dinner / Brown Gravy
    id: "brown-gravy", // Unique URL slug (#recipe=brown-gravy)
    title: "Brown Gravy", // Recipe title
    categories: ["dinner"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
    tags: ["#Dinner", "#ComfortFood", "#Sauce", "#American"], // Tag pills
    prepTime: "5 min", // Prep time
    cookTime: "10 min", // Cook time
    totalTime: "15 min", // Total time
    servingsLabel: "8 Servings (1/4 cup each)", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "irjzGkwbT08", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/brown-gravy.webp", // Update to match your assets/ image filename
    summary: "Rich, savory dark brown gravy made with beef broth, Worcestershire sauce, garlic powder, and cornstarch—great over mashed potatoes, roasted meats, or holiday sides.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "cups", item: "beef broth" },
      { amount: 2, unit: "tsps", item: "Worcestershire sauce" },
      { amount: 2, unit: "tsps", item: "garlic powder" },
      { amount: 1, unit: "pinch", item: "ground pepper" },
      { amount: 0.5, unit: "tsp", item: "salt (adjust to taste based on broth saltiness)" },
      { amount: 0.5, unit: "cup", item: "water (for mixing cornstarch slurry)" },
      { amount: 3, unit: "tsps", item: "cornstarch" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prepare the Broth: Add the beef broth to a small saucepan over medium heat and bring to a boil.",
      "Add Seasonings: Stir in garlic powder, salt, ground pepper, and Worcestershire sauce until well combined.",
      "Mix Cornstarch Slurry: Whisk water and cornstarch together in a glass until completely smooth with no lumps.",
      "Thicken the Gravy: Slowly pour the cornstarch mixture into the saucepan while stirring constantly. Lower heat to low and cook for 2–5 minutes until thickened to your liking (add a splash of water to thin or a little extra cornstarch to thicken).",
      "Serve Warm: Remove from heat and pour hot over mashed potatoes, meat, or dinner sides."
    ], // Ends steps
    funFact: "Gravy traces back to medieval England, with its name coming from the French word “grané,” describing a grainy sauce made from meat drippings." // Fun fact
  }, // Ends Brown Gravy

  { // Recipe 23: Lunch / Breakfast / English Scones
    id: "english-scones", // Unique URL slug (#recipe=english-scones)
    title: "English Scones", // Recipe title
    categories: ["lunch", "breakfast"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
    tags: ["#Lunch", "#Breakfast", "#European", "#Baking"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "20 min", // Cook time
    totalTime: "30 min", // Total time
    servingsLabel: "8 Scones", // Display servings label
    calories: "280 kcal", // Calories per scone
    cuisine: "European", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "0Hf0L15zhUM", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/english-scones.webp", // Update to match your assets/ image filename
    summary: "Tender, buttery English scones made with flour, baking powder, buttermilk, and egg—great warm for afternoon tea or breakfast with jam or clotted cream.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "cups", item: "all-purpose flour (plus extra for rolling and cutter)" },
      { amount: 3, unit: "tsps", item: "baking powder" },
      { amount: 0.25, unit: "cup", item: "sugar" },
      { amount: 0.25, unit: "cup", item: "unsalted butter, cut into small cubes (cold butter recommended)" },
      { amount: 0.33, unit: "cup", item: "buttermilk" },
      { amount: 0.25, unit: "tsp", item: "salt (for dough)" },
      { amount: 1, unit: "", item: "egg (for dough)" },
      { amount: 1, unit: "", item: "egg yolk plus pinch of salt (for egg wash)" },
      { amount: 1, unit: "serving", item: "favorite jam or jelly (or clotted cream / whipped cream)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Preheat Oven: Preheat the oven to 425°F and line or grease a baking tray (parchment paper or non-stick spray helps prevent sticking).",
      "Sift Dry Ingredients: Sift the flour, baking powder, sugar, and salt into a large mixing bowl.",
      "Cut In Butter: Add the cubed unsalted butter and rub with your fingertips until incorporated into the dry mix.",
      "Combine Dough: Add the buttermilk and egg, mixing gently just until a slightly sticky dough forms without overmixing.",
      "Roll & Cut: Transfer to a lightly floured surface, dust a rolling pin with a little flour, and roll to an even 2 cm thickness. Dip the cutter in flour, cut out scones, space them about 2 inches apart on the tray (inverting them as placed can help promote even rising), and brush tops with egg wash without brushing the sides.",
      "Bake & Serve: Bake at 425°F for about 12 minutes, then enjoy warm on the day of baking with your favorite jam, jelly, or cream."
    ], // Ends steps
    funFact: "Scones became an afternoon tea staple in Britain in the early 1800s after originating in Scotland as oat dough cooked on a griddle, evolving into oven-baked flour scones paired with jam and cream." // Fun fact
  }, // Ends English Scones

  { // Recipe 24: Breakfast / Cheesy Bacon Egg Cups
    id: "cheesy-bacon-egg-cups", // Unique URL slug (#recipe=cheesy-bacon-egg-cups)
    title: "Cheesy Bacon Egg Cups", // Recipe title
    categories: ["breakfast"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
    tags: ["#Breakfast", "#Eggs", "#Bacon", "#QuickMeal"], // Tag pills
    prepTime: "20 min", // Prep time
    cookTime: "15 min", // Cook time
    totalTime: "35 min", // Total time
    servingsLabel: "8 Egg Cups", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "RZWjei2vwcw", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/cheesy-bacon-egg-cups.webp", // Update to match your assets/ image filename
    summary: "Fluffy baked Cheesy Bacon Egg Cups made with eggs, milk, shredded cheese, and cooked bacon—great for busy mornings, brunch, or grab-and-go breakfasts.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 6, unit: "", item: "eggs (add 2 more eggs if making a full 12-cup batch)" },
      { amount: 0.25, unit: "cup", item: "milk (or heavy cream for extra fluffiness)" },
      { amount: 1, unit: "pinch", item: "salt" },
      { amount: 1, unit: "pinch", item: "ground pepper" },
      { amount: 1.5, unit: "cups", item: "shredded cheese (half mixed in, half sprinkled on top)" },
      { amount: 4, unit: "pieces", item: "cooked bacon, chopped" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Preheat Oven: Preheat your oven to 400°F (200°C).",
      "Mix Egg Batter: Whisk together eggs, milk (or heavy cream), salt, and pepper in a bowl, then stir in half of the shredded cheese and all of the cooked bacon pieces.",
      "Prep Muffin Pan: Grease a 12-count muffin pan with non-stick spray or oil (grease 8 cups for the standard 8-cup batch).",
      "Fill & Top: Scoop the egg mixture into each greased cup about 3/4 full using an ice cream scoop, then sprinkle the remaining shredded cheese on top.",
      "Bake & Serve: Bake at 400°F for 15 minutes until set and golden brown on top, then serve hot."
    ], // Ends steps
    funFact: "Muffin-tin egg bakes gained popularity in the early 2000s as a convenient, portable breakfast option tailored to busy mornings." // Fun fact
  }, // Ends Cheesy Bacon Egg Cups

  { // Recipe 25: Breakfast / Vegetarian / Breakfast Potatoes
    id: "breakfast-potatoes", // Unique URL slug (#recipe=breakfast-potatoes)
    title: "Breakfast Potatoes", // Recipe title
    categories: ["breakfast", "vegetarian"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
    tags: ["#Breakfast", "#Vegetarian", "#Potatoes", "#American"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "40 min", // Cook time
    totalTime: "1 hr 10 min", // Total time
    servingsLabel: "8 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "hGm5PBXto4A", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/breakfast-potatoes.webp", // Update to match your assets/ image filename
    summary: "Crispy, oven-roasted russet breakfast potatoes seasoned with garlic powder, onion powder, salt, and pepper—great alongside eggs and bacon or inside breakfast burritos.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "lbs", item: "russet potatoes, cut into 1/2-inch squares (use 2 baking sheets if scaling to 5 lbs)" },
      { amount: 3, unit: "tbsps", item: "oil (mix seasonings into oil before tossing for even coverage)" },
      { amount: 0.5, unit: "tsp", item: "garlic powder" },
      { amount: 0.5, unit: "tsp", item: "onion powder" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 0.25, unit: "tsp", item: "ground pepper" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Preheat & Prep Pan: Preheat the oven to 425°F and line a baking sheet with parchment paper.",
      "Cut & Season Potatoes: Wash and cut russet potatoes into 1/2-inch squares, then toss in a bowl with oil, garlic powder, onion powder, salt, and pepper until evenly coated.",
      "First Bake: Spread the seasoned potatoes evenly on the prepared baking sheet and bake at 425°F for 20 minutes.",
      "Toss & Crisp: Toss with a spatula, raise the oven temperature to 475°F, and bake for another 15–20 minutes until crispy, watching closely near the end so they do not burn.",
      "Serve: Cool slightly and serve fresh out of the oven for breakfast plates or breakfast burritos."
    ], // Ends steps
    funFact: "Roasted breakfast potatoes anchor American diner plates and appear worldwide in variations like Spanish patatas bravas and Swiss rösti." // Fun fact
  }, // Ends Breakfast Potatoes

  { // Recipe 26: Breakfast / Scrambled Eggs
    id: "scrambled-eggs", // Unique URL slug (#recipe=scrambled-eggs)
    title: "Scrambled Eggs", // Recipe title
    categories: ["breakfast"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Breakfast", "#Eggs", "#MealPrep", "#American"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "19 min", // Cook time
    totalTime: "29 min", // Total time
    servingsLabel: "12 Burritos", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "PubWI88nGvU", // YouTube video ID
    baseServings: 12, // Default serving count for ingredient scaling
    image: "assets/scrambled-eggs.webp", // Update to match your assets/ image filename
    summary: "Soft, fluffy scrambled eggs cooked low and slow with milk or heavy cream—ideal for breakfast burritos, weekly meal prep, toast, or wraps.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 14, unit: "", item: "eggs" },
      { amount: 0.25, unit: "tsp", item: "ground pepper" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 2, unit: "tsps", item: "whole milk or heavy cream" },
      { amount: 3, unit: "tsps", item: "oil (2–3 tsp for pan)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Whisk Eggs: Crack eggs into a mixing bowl, add salt, pepper, and milk (or heavy cream), and whisk until smooth and well combined.",
      "Heat Pan: Warm 2–3 teaspoons of oil in a medium-sized pan over medium-low heat.",
      "Cook Low & Slow: Pour in the egg mixture and cook over low heat, gently pushing eggs from the edges toward the center with a spatula so they stay tender and do not burn.",
      "Serve or Prep: Remove from heat once fluffy and cooked through, then wrap into breakfast burritos, add cheese/bacon/veggies, or store for make-ahead meals."
    ], // Ends steps
    funFact: "Breakfast burritos adapt traditional Mexican burritos into a portable morning favorite in the U.S., and cooked scrambled eggs freeze well for quick make-ahead meals." // Fun fact
  }, // Ends Scrambled Eggs

  { // Recipe 27: Breakfast / Breakfast Burritos
    id: "breakfast-burritos", // Unique URL slug (#recipe=breakfast-burritos)
    title: "Breakfast Burritos", // Recipe title
    categories: ["breakfast"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Breakfast", "#MealPrep", "#Burritos", "#American"], // Tag pills
    prepTime: "10 min", // Prep time (assembly)
    cookTime: "0 min", // Cook time (uses pre-cooked fillings; ~2–3 min if reheating)
    totalTime: "10 min", // Total time
    servingsLabel: "12 Burritos", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "YXL0ZZhnDCw", // YouTube video ID
    baseServings: 12, // Default serving count for ingredient scaling
    image: "assets/breakfast-burritos.webp", // Update to match your assets/ image filename
    summary: "Hearty, customizable breakfast burritos wrapped in flour tortillas with scrambled eggs, crispy breakfast potatoes, bacon, and shredded cheese—great for meal prep or freezing.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "batch", item: "breakfast potatoes" },
      { amount: 1, unit: "batch", item: "bacon" },
      { amount: 1, unit: "batch", item: "scrambled eggs" },
      { amount: 1, unit: "batch", item: "flour tortillas (homemade or store-bought)" },
      { amount: 2.5, unit: "cups", item: "shredded melting cheese (2–3 cups)" },
      { amount: 1, unit: "gallon", item: "freezer Ziploc bag (or foil/plastic wrap if freezing)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Components: Have your breakfast potatoes, scrambled eggs, chopped bacon, shredded cheese, and flour tortillas ready.",
      "Fill Tortilla: Place a flour tortilla on a plate and spoon about 2 spoonfuls of scrambled eggs and 2 spoonfuls of breakfast potatoes in the center, then top with about 1 strip's worth of chopped bacon and a sprinkle of shredded cheese.",
      "Fold & Roll: Fold the sides of the tortilla inward and roll tightly into a burrito.",
      "Freeze or Reheat: For meal prep, wrap tightly in foil or plastic wrap and store in a gallon freezer bag; reheat directly from frozen in the microwave with no thawing needed, or add optional salsa, avocado, onions, or peppers when serving."
    ], // Ends steps
    funFact: "Breakfast burritos adapt traditional Mexican burritos into a portable morning staple in the U.S., and wrapping batches in foil or plastic wrap lets you freeze them and microwave straight from frozen." // Fun fact
  }, // Ends Breakfast Burritos

]; // Ends DEFAULT_RECIPES array

/* ==================== ABOUT US DATA (GINA, MOM, MARTIN) ==================== */
// Stacked vertically in order on the dedicated About Us page (#about)
const ABOUT_TEAM = [ // Begins ABOUT_TEAM array
  { // Person 1: Gina
    id: "gina", // Identifier
    heading: "About Me — Gina", // Heading
    roleBadge: "The Owner", // Role pill
    photo: "assets/gina.webp", // Gina's photo in assets/
    bio: "I’m Gina, a hobby chef who’s always thinking about what to cook or bake next. I created Scrumptious Recipes to share the homemade dishes friends and family ask for again and again—easy, crowd-pleasing recipes anyone can enjoy." // Bio paragraph
  }, // Ends Gina
  { // Person 2: Mom
    id: "mom", // Identifier
    heading: "Mom — The Muse", // Heading
    roleBadge: "The Muse / The Inspiration", // Role pill
    photo: "assets/mom.webp", // Mom's photo in assets/
    bio: "The inspiration behind it all. The industry knowledge and experience that bring depth and authenticity to every recipe." // Bio paragraph
  }, // Ends Mom
  { // Person 3: Martin
    id: "martin", // Identifier
    heading: "Martin — The IT Guy", // Heading
    roleBadge: "The IT Guy", // Role pill
    photo: "assets/martin.webp", // Martin's photo in assets/
    bio: "The brains behind the tech and creative challenges, ensuring the site runs smoothly and efficiently." // Bio paragraph
  } // Ends Martin
]; // Ends ABOUT_TEAM array


/* ==================== SOCIAL MEDIA LINKS DATA ==================== */
// Circular buttons matching Screenshot 2026-12-06 084602: Facebook, Instagram, Pinterest, TikTok, YouTube
const SOCIAL_LINKS = [ // Begins SOCIAL_LINKS array
  { // Facebook
    name: "Facebook", // Accessible label
    url: "https://www.facebook.com/profile.php?id=100075959091630", // Replace with actual Facebook URL
    color: "#3b5998", // Classic Facebook blue ring & icon tint
    svg: '<path d="M13.5 21v-8.2h2.7l.4-3.2h-3.1V7.5c0-.9.3-1.6 1.6-1.6h1.7V3c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.7v3.2h2.7V21h3.1z"/>' // Facebook "f" path
  }, // Ends Facebook
  { // Instagram
    name: "Instagram", // Accessible label
    url: "https://www.instagram.com/scrumptiousrecipes_in", // Replace with actual Instagram URL
    color: "#4f7293", // Muted blue-slate ring & icon tint matching screenshot
    svg: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2"/>' // Instagram camera outline
  }, // Ends Instagram
  { // Pinterest
    name: "Pinterest", // Accessible label
    url: "https://www.pinterest.com/scrumptiousrecipes_p", // Replace with actual Pinterest URL
    color: "#cb2027", // Pinterest red ring & icon tint
    svg: '<path d="M12 3a9 9 0 0 0-3.28 17.38c-.05-.7-.1-1.78.02-2.55.11-.7.74-4.72.74-4.72s-.19-.38-.19-.94c0-.88.51-1.54 1.15-1.54.54 0 .8.41.8.9 0 .55-.35 1.37-.53 2.13-.15.63.32 1.15.94 1.15 1.13 0 2-1.19 2-2.91 0-1.52-1.09-2.58-2.65-2.58-1.81 0-2.87 1.36-2.87 2.76 0 .55.21 1.13.48 1.45a.19.19 0 0 1 .04.18c-.05.2-.16.63-.18.72-.03.12-.09.14-.22.09-.82-.38-1.33-1.58-1.33-2.54 0-2.07 1.5-3.97 4.33-3.97 2.27 0 4.04 1.62 4.04 3.79 0 2.26-1.42 4.08-3.4 4.08-.66 0-1.29-.35-1.5-.76l-.41 1.56c-.15.57-.55 1.28-.82 1.71.62.19 1.27.29 1.95.29a9 9 0 0 0 0-18z"/>' // Pinterest "P" badge path
  }, // Ends Pinterest
  { // TikTok
    name: "TikTok", // Accessible label
    url: "https://www.tiktok.com/@scrumptiousrecipes_tt", // Replace with actual TikTok URL
    color: "#76c7c0", // Soft teal ring & icon tint matching screenshot
    svg: '<path d="M16.5 3h-2.8v11.2a2.5 2.5 0 1 1-1.7-2.38V9A5.3 5.3 0 1 0 16.5 14.3V8.4a6.4 6.4 0 0 0 3.7 1.2V6.8A3.6 3.6 0 0 1 16.5 3z"/>' // TikTok note path
  }, // Ends TikTok
  { // YouTube
    name: "YouTube", // Accessible label
    url: "https://www.youtube.com/@Scrumptiousrecipes_yt", // Replace with actual YouTube URL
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
  const categories = Array.isArray(newRecipeInput.categories) && newRecipeInput.categories.length > 0
    ? newRecipeInput.categories.map((category) => String(category).toLowerCase())
    : [(newRecipeInput.category || "dinner").toLowerCase()];

  const recipeToAdd = { // Normalized recipe object
    id: uniqueId, // Unique ID for URL (#recipe=<id>)
    title: newRecipeInput.title || "Untitled Recipe", // Title
    categories, // Category slugs
    tags: Array.isArray(newRecipeInput.tags) && newRecipeInput.tags.length > 0 // Uses custom tags if provided
      ? newRecipeInput.tags // Custom tags
      : [`#${capitalizeWord(categories[0])}`], // Default tag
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
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_RECIPES.map((r) => ({ ...r }));
    return parsed.map((recipe) => {
      if (Array.isArray(recipe.categories)) return recipe;
      const defaultRecipe = DEFAULT_RECIPES.find((item) => item.id === recipe.id);
      const defaultCategories = defaultRecipe ? getRecipeCategories(defaultRecipe) : [];
      const categories = defaultCategories[0] === recipe.category
        ? defaultCategories
        : [recipe.category];
      return { ...recipe, categories };
    });
  } catch (err) { // Fallback on error
    return DEFAULT_RECIPES.map((r) => ({ ...r })); // Returns defaults
  } // Ends try/catch
} // Ends loadRecipesFromStorage

function capitalizeWord(str) { // Capitalizes first letter
  if (!str) return ""; // Empty guard
  return str.charAt(0).toUpperCase() + str.slice(1); // Capitalizes first char
} // Ends capitalizeWord

function getRecipeCategories(recipe) {
  const categories = Array.isArray(recipe.categories) && recipe.categories.length > 0
    ? recipe.categories
    : [recipe.category];
  return categories
    .filter((category) => typeof category === "string" && category.trim())
    .map((category) => category.toLowerCase());
}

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
    ...getRecipeCategories(recipe), // Category slugs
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
    const matchesCat = activeCategory === "all" || getRecipeCategories(recipe).includes(activeCategory); // Category match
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

  const catLinks = document.getElementById("detailCategoryLinks"); // Category pill links
  catLinks.innerHTML = "";
  getRecipeCategories(recipe).forEach((categorySlug) => {
    const catObj = CATEGORIES.find((category) => category.slug === categorySlug);
    const catLink = document.createElement("a");
    catLink.className = "detail-category-pill";
    catLink.textContent = `More ${catObj ? catObj.name.toLowerCase() : categorySlug} recipes →`;
    catLink.href = `#category=${encodeURIComponent(categorySlug)}`;
    catLinks.appendChild(catLink);
  });

  const detailImg = document.getElementById("detailImage"); // Detail image element
  detailImg.src = recipe.image; // Image path in /assets
  detailImg.alt = recipe.title; // Alt text

  document.getElementById("detailTags").innerHTML = (recipe.tags || []) // Renders #tag pills
    .map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`) // Pill HTML
    .join(""); // Joins tags

  const defaultRecipe = DEFAULT_RECIPES.find((item) => item.id === recipe.id); // Finds default data for older saved recipes
  const videoId = recipe.videoId || (defaultRecipe && defaultRecipe.videoId); // Uses the default video when storage predates this field
  const videoFrame = document.getElementById("detailVideo");
  const videoPlaceholder = document.getElementById("detailVideoPlaceholder");
  if (videoId) {
    videoFrame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`;
    videoFrame.title = `${recipe.title} recipe video`;
    videoFrame.classList.remove("hidden");
    videoPlaceholder.classList.add("hidden");
  } else {
    videoFrame.removeAttribute("src");
    videoFrame.classList.add("hidden");
    videoPlaceholder.classList.remove("hidden");
  }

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
  const rightOrder = ["vegetarian", "lunch", "breakfast", "healthy"]; // Right column slugs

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

function initSite() { // Initializes theme, footer, social links, policy tabs, search, router, and initial render
  initThemeToggle(); // Restores and wires the color theme toggle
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