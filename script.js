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
  
  //(featured on Home hero)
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

  { // Recipe 2: Dessert 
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
    categories: ["lunch", "vegetarian", "healthy"], // Category slugs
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
    categories: ["healthy", "lunch", "vegetarian"],//ugs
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
    categories: ["breakfast", "lunch", "vegetarian"],//lugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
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
    categories: ["lunch", "dinner", "vegetarian"] , //slugs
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
    categories: ["lunch", "vegetarian", "dinner", "healthy"], // Category slugs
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
    categories: ["lunch", "healthy", "dinner", "vegetarian"], //gs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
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
    categories: ["dinner", "vegetarian"],//slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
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
    categories: ["lunch", "breakfast", "vegetarian"], //gs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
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
    categories: ["breakfast", "healthy", "vegetarian"], //gs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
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

  { // Recipe 28: Desserts / Seasonal / Mini Christmas Sugar Cookies
    id: "mini-christmas-sugar-cookies", // Unique URL slug (#recipe=mini-christmas-sugar-cookies)
    title: "Mini Christmas Sugar Cookies", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
    tags: ["#Desserts", "#Seasonal", "#HolidayBaking", "#American"], // Tag pills
    prepTime: "20 min", // Prep time (plus 1 hr chill time)
    cookTime: "12 min", // Cook time
    totalTime: "1 hr 32 min", // Total time (includes 1 hr chill time)
    servingsLabel: "24 Cookies", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "Loradh1okIU", // YouTube video ID
    baseServings: 24, // Default serving count for ingredient scaling
    image: "assets/mini-sugar-cookies.webp", // Update to match your assets/ image filename
    summary: "Bite-sized, tender butter sugar cookies made with sour cream and milk, then drizzled or half-dipped in melted semi-sweet chocolate for holiday gatherings and gifting.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 4, unit: "cups", item: "all-purpose flour (plus extra for dusting work surface)" },
      { amount: 2, unit: "", item: "large eggs" },
      { amount: 1.5, unit: "cups", item: "butter, softened (3 sticks)" },
      { amount: 1, unit: "cup", item: "granulated sugar" },
      { amount: 2, unit: "tsps", item: "vanilla extract" },
      { amount: 1, unit: "tsp", item: "baking powder" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 0.5, unit: "cup", item: "sour cream" },
      { amount: 0.33, unit: "cup", item: "milk" },
      { amount: 5, unit: "oz", item: "semi-sweet chocolate chips (4–6 oz; white or milk chocolate optional, plus optional edible glitter or crushed peppermint)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Make Dough: Cream softened butter and granulated sugar in a large mixing bowl with an electric mixer until light and fluffy, then beat in the eggs and vanilla extract until smooth.",
      "Add Dry & Wet Ingredients: Gradually mix in flour, baking powder, and salt until just combined, then fold in sour cream and milk until a soft, pliable dough forms.",
      "Chill Dough: Wrap the dough in plastic wrap and refrigerate for at least 1 hour (or overnight) so it holds its shape and rolls cleanly.",
      "Roll, Cut & Bake: Preheat the oven to 350°F (175°C). Roll chilled dough on a lightly floured surface to about 1/8-inch thickness, cut holiday shapes spaced 1 inch apart on a parchment-lined baking sheet, bake for 10–12 minutes until edges turn lightly golden, and cool briefly on the tray before moving to a rack.",
      "Decorate & Set: Microwave chocolate chips in a microwave-safe bowl in 15-second bursts, stirring between intervals until smooth. Drizzle in thin lines with a fork or small spoon (or dip half of each cookie), add optional toppings before setting, and let chocolate harden completely before serving or storing."
    ], // Ends steps
    funFact: "Chocolate has long been a staple of holiday baking for its rich warmth, and drizzling melted chocolate over classic sugar cookies adds festive presentation with minimal extra effort." // Fun fact
  }, // Ends Mini Christmas Sugar Cookies

  { // Recipe 29: Desserts / Seasonal / Christmas Sugar Cookies
    id: "christmas-sugar-cookies", // Unique URL slug (#recipe=christmas-sugar-cookies)
    title: "Christmas Sugar Cookies", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Seasonal", "#HolidayBaking", "#American"], // Tag pills
    prepTime: "20 min", // Prep time (plus 1 hr chill time)
    cookTime: "12 min", // Cook time
    totalTime: "1 hr 32 min", // Total time (includes 1 hr chill time)
    servingsLabel: "12 Cookies", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "KsKeONpCTR4", // YouTube video ID
    baseServings: 12, // Default serving count for ingredient scaling
    image: "assets/christmas-sugar-cookies.webp", // Update to match your assets/ image filename
    summary: "Tiered Christmas tree sugar cookies stacked with jelly or jam and dusted with powdered sugar—festive treats for holiday gatherings and gift-giving.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 4, unit: "cups", item: "all-purpose flour (plus extra for rolling surface)" },
      { amount: 2, unit: "", item: "large eggs" },
      { amount: 1.5, unit: "cups", item: "butter, softened (3 sticks)" },
      { amount: 1, unit: "cup", item: "granulated sugar" },
      { amount: 2, unit: "tsps", item: "vanilla extract" },
      { amount: 1, unit: "tsp", item: "baking powder" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 0.5, unit: "cup", item: "sour cream" },
      { amount: 0.33, unit: "cup", item: "milk" },
      { amount: 0.5, unit: "cup", item: "jelly or jam (such as raspberry or strawberry)" },
      { amount: 0.25, unit: "cup", item: "powdered sugar (plus optional edible glitter or small candy stars)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Mix the Dough: Cream softened butter and granulated sugar in a large mixing bowl with an electric mixer until light and fluffy, then beat in eggs and vanilla extract until smooth.",
      "Add Dry & Wet Ingredients: Gradually add flour, baking powder, and salt until just combined, then fold in sour cream and milk until a soft, pliable dough forms.",
      "Chill the Dough: Wrap the dough in plastic wrap and refrigerate for at least 1 hour (or overnight) for clean cutting and easier rolling.",
      "Roll, Cut & Bake: Preheat the oven to 350°F (175°C). Roll chilled dough on a lightly floured surface to about 1/8-inch thickness, cut out Christmas tree shapes in at least 3 graduating sizes per tree, place 1 inch apart on parchment-lined baking sheets, and bake 10–12 minutes until edges turn lightly golden. Cool briefly on the sheet before transferring to a cooling rack to cool completely.",
      "Assemble & Decorate: Once completely cool, spread a thin layer of jelly on a larger tree cookie, press a smaller tree cookie on top, and repeat layering largest to smallest. Dust stacked trees with powdered sugar through a fine-mesh sieve (and add optional edible glitter or candy stars) before serving."
    ], // Ends steps
    funFact: "Christmas tree-shaped sugar cookies bring a classic holiday motif to the dessert table and can be adapted across seasons by swapping cookie cutters and sprinkles." // Fun fact
  }, // Ends Christmas Sugar Cookies

  { // Recipe 30: Desserts / Seasonal / Christmas Sprinkle Cookies
    id: "christmas-sprinkle-cookies", // Unique URL slug (#recipe=christmas-sprinkle-cookies)
    title: "Christmas Sprinkle Cookies", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
    tags: ["#Desserts", "#Seasonal", "#HolidayBaking", "#American"], // Tag pills
    prepTime: "15 min", // Prep time
    cookTime: "15 min", // Cook time
    totalTime: "40 min", // Total time (includes 10 min resting/cooling time)
    servingsLabel: "24 Cookies", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "974l1Ri9JOY", // YouTube video ID
    baseServings: 24, // Default serving count for ingredient scaling
    image: "assets/christmas-sprinkle-sugar-cookies.webp", // Update to match your assets/ image filename
    summary: "Soft, buttery sugar cookies rolled in red and green sprinkles—great for Christmas parties, gifting, or adapting with different sprinkle colors for other holidays.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 4, unit: "cups", item: "all-purpose flour" },
      { amount: 2, unit: "", item: "large eggs" },
      { amount: 1.5, unit: "cups", item: "butter, softened (3 sticks)" },
      { amount: 1, unit: "cup", item: "granulated sugar" },
      { amount: 2, unit: "tsps", item: "vanilla extract" },
      { amount: 1, unit: "tsp", item: "baking powder" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 0.5, unit: "cup", item: "sour cream (or Greek yogurt substitute)" },
      { amount: 0.33, unit: "cup", item: "milk" },
      { amount: 1, unit: "serving", item: "assorted red and green sprinkles (plus optional edible glitter or crushed candy canes)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Mix Wet Ingredients: Beat softened butter and granulated sugar in a large mixing bowl with an electric mixer until light and fluffy, then mix in eggs and vanilla extract until smooth.",
      "Add Dry & Wet Ingredients: Gradually mix in flour, baking powder, and salt until just combined, then fold in sour cream (or Greek yogurt) and milk until a soft dough forms.",
      "Scoop & Coat: Preheat oven to 350°F (175°C) and line a baking sheet with parchment paper (optionally chill dough 15–20 minutes for extra shape stability). Scoop dough balls with a cookie scoop, roll each ball in red and green sprinkles until coated, and space about 2 inches apart on the tray.",
      "Bake & Cool: Bake at 350°F for 12–15 minutes until edges are lightly golden, let cool on the baking sheet for 5 minutes, then transfer to a cooling rack to cool completely before serving."
    ], // Ends steps
    funFact: "Red and green sprinkles bring classic holiday color to festive baking, and swapping sprinkle colors lets you tailor the same cookie base to any celebration." // Fun fact
  }, // Ends Christmas Sprinkle Cookies

  { // Recipe 31: Desserts / Seasonal / Cookie Sticks
    id: "cookie-sticks", // Unique URL slug (#recipe=cookie-sticks)
    title: "Cookie Sticks", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
    tags: ["#Desserts", "#Seasonal", "#Christmas", "#American"], // Tag pills
    prepTime: "15 min", // Prep time (plus 1 hr chill time)
    cookTime: "12 min", // Cook time
    totalTime: "1 hr 27 min", // Total time (includes 1 hr chill time)
    servingsLabel: "24 Sticks", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "1FF-FEsf1vU", // YouTube video ID
    baseServings: 24, // Default serving count for ingredient scaling
    image: "assets/cookie-sticks.webp", // Update to match your assets/ image filename
    summary: "Buttery sugar cookie sticks cut into strips, half-dipped in melted semi-sweet chocolate, and topped with holiday sprinkles or toppings—great for parties, gifting, or snacking.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "cup (226g)", item: "butter, softened (at least 3 hours or overnight)" },
      { amount: 1, unit: "cup (200g)", item: "granulated sugar" },
      { amount: 2, unit: "", item: "large eggs, at room temperature" },
      { amount: 2, unit: "tsps", item: "vanilla extract" },
      { amount: 2.75, unit: "cups (345g)", item: "all-purpose flour" },
      { amount: 1, unit: "tsp", item: "baking powder" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 6, unit: "oz", item: "semi-sweet chocolate chips (for dipping)" },
      { amount: 1, unit: "serving", item: "sprinkles, crushed nuts, or colored sugar (for decorating while chocolate is wet)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep & Mix Dough: Bring butter and eggs to room temperature (at least 3 hours or overnight). Cream butter and sugar until light and fluffy, mix in eggs and vanilla extract, then gradually mix in flour, baking powder, and salt until smooth.",
      "Chill Dough: Wrap dough in plastic wrap and refrigerate for at least 1 hour or overnight.",
      "Roll, Cut & Bake: Preheat oven to 400°F (204°C). Roll dough into a square about 1/8-inch thick, cut into 1/2-inch wide strips and halve them into shorter sticks, arrange on a parchment-lined baking sheet, and bake for 12 minutes until edges turn lightly golden.",
      "Dip & Set: Microwave semi-sweet chocolate chips for 60 seconds, stirring every 15 seconds until smooth. Dip each stick halfway into the chocolate, lay on parchment paper, add sprinkles or toppings while wet, and let set in the fridge for 1–2 hours or at room temperature overnight."
    ], // Ends steps
    funFact: "Chocolate-dipped cookie sticks turn classic sugar cookie dough into a festive, easy-to-decorate treat that is especially popular for Christmas celebrations." // Fun fact
  }, // Ends Cookie Sticks

  { // Recipe 32: Dinner / Dinner Rolls
    id: "dinner-rolls", // Unique URL slug (#recipe=dinner-rolls)
    title: "Dinner Rolls", // Recipe title
    categories: ["dinner", "vegetarian"],//lugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snakcs, healthy)
    tags: ["#Dinner", "#Baking", "#Bread", "#American"], // Tag pills
    prepTime: "20 min", // Prep time (plus rising time)
    cookTime: "20 min", // Cook time
    totalTime: "2 hr 40 min", // Total time (includes rising/resting time)
    servingsLabel: "8 Rolls", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "Y-_1n6iIfZo", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/dinner-rolls.webp", // Update to match your assets/ image filename
    summary: "Soft, golden homemade yeast dinner rolls enriched with milk, butter, sugar, and eggs, shaped into knots, rounds, or twists and brushed with melted butter.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2.5, unit: "tsps", item: "active dry yeast (1 packet)" },
      { amount: 1, unit: "cup", item: "milk (plus up to 1/4 cup extra if dough is too dry)" },
      { amount: 0.5, unit: "stick", item: "butter (for warming in milk mixture)" },
      { amount: 2, unit: "tbsps", item: "sugar" },
      { amount: 2, unit: "", item: "eggs" },
      { amount: 4, unit: "cups", item: "all-purpose flour (plus extra for dusting or adjusting sticky dough)" },
      { amount: 2, unit: "tsps", item: "salt" },
      { amount: 0.5, unit: "stick", item: "butter, melted (for brushing tops before and after baking)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Flour & Yeast: Add flour to a large mixing bowl (or stand mixer bowl with dough hook) and place active dry yeast on top.",
      "Warm Liquids: Warm milk, 1/2 stick butter, sugar, and salt in a small saucepan until lukewarm—cool down if too hot so you do not harm the yeast.",
      "Knead Dough: Pour the warm milk mixture into the flour, start mixing, add eggs, and knead for about 10 minutes until smooth and glossy (adjust with a little extra milk if too dry or flour if too sticky).",
      "First Rise: Lightly butter a greased bowl and the top of the dough, cover with plastic wrap and a kitchen towel, and let rise in a warm spot for about 2 hours until doubled in size.",
      "Shape & Second Rise: Punch down dough, roll into a tube on a floured surface, cut into 1–2 inch pieces, and shape into knots, rounds, or twists. Place on a parchment-lined or sprayed baking sheet, brush with melted butter, cover loosely with plastic wrap, and let rise for another 2 hours until doubled.",
      "Bake & Finish: Preheat oven to 425°F and bake for 17–20 minutes (watching after 15 minutes to avoid drying out) until golden brown on top and bottom. Brush with melted butter right after baking and serve warm."
    ], // Ends steps
    funFact: "Yeast dinner rolls build on ancient bread-making traditions and anchor everyday dinners and holiday tables across many cultures." // Fun fact
  }, // Ends Dinner Rolls

  { // Recipe 33: Dinner / Slow Roast
    id: "slow-roast", // Unique URL slug (#recipe=slow-roast)
    title: "Slow Roast", // Recipe title
    categories: ["dinner"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Dinner", "#ComfortFood", "#Beef", "#American"], // Tag pills
    prepTime: "20 min", // Prep time
    cookTime: "6 hr", // Cook time (about 5 hr at 275°F or 4 hr in a slow cooker; +1 hr for 3-inch cuts)
    totalTime: "6 hr 10 min", // Total time
    servingsLabel: "8 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "wB_n1qyGJp4", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/slow-roast.webp", // Update to match your assets/ image filename
    summary: "Tender, fall-apart slow-roasted beef pot roast seasoned with menudo mix, chicken bouillon, garlic, and aromatics—great with mashed potatoes, gravy, and veggies.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2.5, unit: "lbs", item: "meat for slow roasting (2–3 lbs pot roast, chuck roast, or roast of choice)" },
      { amount: 0.5, unit: "", item: "small onion, diced" },
      { amount: 2, unit: "cloves", item: "garlic" },
      { amount: 2, unit: "", item: "bell peppers (any color), stemmed, seeded, and quartered" },
      { amount: 2, unit: "stalks", item: "celery, cut into smaller sections" },
      { amount: 2, unit: "tsps", item: "menudo mix seasoning" },
      { amount: 2, unit: "", item: "bay leaves" },
      { amount: 2, unit: "tsps", item: "chicken bouillon" },
      { amount: 2.5, unit: "tsps", item: "salt (2–3 tsp, plus more to taste after cooking)" },
      { amount: 1, unit: "tsp", item: "ground pepper" },
      { amount: 1, unit: "cup", item: "water" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Vegetables: Wash bell peppers, remove stems and seeds, and cut into quarters; rinse celery and cut into smaller sections; dice 1/2 small onion.",
      "Assemble Pan: Place meat, prepared vegetables, and seasonings in a lasagna or roasting pan, then pour 1 cup water along the side to keep moist without submerging the meat (optional: marinate meat with seasonings for a few hours or overnight for deeper flavor).",
      "Cover & Roast: Seal tightly with double-layered aluminum foil and poke a few small steam vents. Bake at 275°F for about 5 hours until fork-tender (add ~1 hour for 3-inch cuts), or slow cook for about 4 hours until tender.",
      "Shred & Serve: Shred with two forks and let rest in its juices until serving so it stays juicy—great paired with mashed potatoes, gravy, and vegetables."
    ], // Ends steps
    funFact: "Slow roasting dates back to open-fire cooking in ancient times and breaks down tough meat fibers over low heat for tender, juicy results across beef, pork, lamb, and poultry." // Fun fact
  }, // Ends Slow Roast

  { // Recipe 34: Desserts / Seasonal / Three Kings Bread
    id: "three-kings-bread", // Unique URL slug (#recipe=three-kings-bread)
    title: "Three Kings Bread", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Seasonal", "#Mexican", "#RoscaDeReyes"], // Tag pills
    prepTime: "20 min", // Prep time (plus resting time)
    cookTime: "20 min", // Cook time
    totalTime: "1 hr 40 min", // Total time (includes resting time)
    servingsLabel: "16 Slices", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Hard", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "6Qr2sackPmk", // YouTube video ID
    baseServings: 16, // Default serving count for ingredient scaling
    image: "assets/rosca-de-reyes.webp", // Update to match your assets/ image filename
    summary: "Sweet, soft Mexican Rosca de Reyes ring bread enriched with egg yolks and orange zest, topped with sugar paste strips, dried fruits, cherries, and apricot glaze with hidden figurines.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 0.5, unit: "cup", item: "lukewarm water (for activating yeast)" },
      { amount: 1, unit: "pinch", item: "sugar (for activating yeast)" },
      { amount: 1, unit: "packet", item: "rapid instant yeast (~2 1/4 tsp; active dry yeast works with double proofing time)" },
      { amount: 4, unit: "cups", item: "flour (plus extra for rolling and kneading)" },
      { amount: 1, unit: "cup", item: "sugar (for dough)" },
      { amount: 6, unit: "", item: "egg yolks (for dough)" },
      { amount: 0.25, unit: "cup", item: "whole milk (for dough)" },
      { amount: 0.25, unit: "tsp", item: "salt (for dough)" },
      { amount: 1, unit: "", item: "orange zest" },
      { amount: 1, unit: "stick", item: "butter, softened (for dough)" },
      { amount: 1, unit: "", item: "egg yolk (for topping paste)" },
      { amount: 0.75, unit: "cup", item: "flour (for topping paste)" },
      { amount: 6, unit: "tbsps", item: "shortening (for topping paste)" },
      { amount: 0.5, unit: "cup", item: "confectioners sugar (for topping paste)" },
      { amount: 4, unit: "", item: "plastic babies (2–6 / 1–6 hidden figurines)" },
      { amount: 1, unit: "serving", item: "cherries (for decorating)" },
      { amount: 1, unit: "serving", item: "dried fruits: figs, quince paste strips, orange peels, and lemon peels" },
      { amount: 1, unit: "", item: "egg mixed with 1 tsp milk (for egg wash)" },
      { amount: 2, unit: "tsps", item: "apricot jelly (for glaze)" },
      { amount: 1, unit: "tsp", item: "water (for glaze)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Activate Yeast: Combine lukewarm water, a pinch of sugar, and instant yeast in a small bowl, stir lightly, and let stand until bubbly.",
      "Mix & Knead Dough: Make a well in 4 cups of flour in a large bowl, add the bubbly yeast mixture, egg yolks, milk, 1 cup sugar, orange zest, and salt, then mix and knead in softened butter (adding extra flour as needed) for about 20 minutes until smooth and stretchy.",
      "Rest Dough: Cover the dough and rest for 30 minutes while mixing the topping paste (shortening, confectioners sugar, 3/4 cup flour, and 1 egg yolk until smooth).",
      "Shape & Decorate: Shape the dough into a large ring on a lined baking sheet, brush with egg wash (1 egg plus 1 tsp milk), and arrange sugar paste strips, cherries, and dried fruits on top.",
      "Bake, Glaze & Hide Figurines: Preheat oven to 375°F and bake for 20–25 minutes until golden brown. Warm apricot jelly with 1 tsp water and brush over the bread for shine; after cooling for a few minutes, lift gently to tuck in the plastic babies (or insert them before baking)."
    ], // Ends steps
    funFact: "Finding a hidden figurine inside Three Kings Bread traditionally brings luck and prosperity for the year ahead and marks who hosts a Día de la Candelaria gathering on February 2." // Fun fact
  }, // Ends Three Kings Bread

  { // Recipe 35: Desserts / Mexican Wedding Cookies
    id: "mexican-wedding-cookies", // Unique URL slug (#recipe=mexican-wedding-cookies)
    title: "Mexican Wedding Cookies", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Mexican", "#Cookies", "#Baking"], // Tag pills
    prepTime: "15 min", // Prep time
    cookTime: "30 min", // Cook time (10–12 min bake per batch; cool fully before 2nd sugar coat)
    totalTime: "55 min", // Total time
    servingsLabel: "24 Cookies", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "OR1Pt-7N2FI", // YouTube video ID
    baseServings: 24, // Default serving count for ingredient scaling
    image: "assets/mexican-wedding-cookies.webp", // Update to match your assets/ image filename
    summary: "Melt-in-your-mouth Mexican wedding cookies made with butter, powdered sugar, vanilla, flour, and chopped walnuts, double-rolled in powdered sugar for a snowy finish.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "cup", item: "butter" },
      { amount: 0.5, unit: "cup", item: "powdered sugar (for dough)" },
      { amount: 1.5, unit: "tsps", item: "vanilla extract" },
      { amount: 2.25, unit: "cups", item: "all-purpose flour, sifted" },
      { amount: 0.25, unit: "tsp", item: "salt" },
      { amount: 1, unit: "cup", item: "chopped walnuts" },
      { amount: 2, unit: "cups", item: "powdered sugar, additional (about 2 cups for rolling)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Cream Butter & Sugar: In a mixing bowl, beat butter and 1/2 cup powdered sugar until light and fluffy, then mix in vanilla extract.",
      "Mix Dough: Stir in salt, sifted flour, and chopped walnuts until just combined; shape into 1 1/4-inch balls (chill dough for 30 minutes first if too soft).",
      "Bake & First Coat: Preheat oven to 400°F (200°C) and bake on a parchment-lined sheet for 10–12 minutes. Let cool for a few minutes, then roll warm cookies in powdered sugar for the first coating.",
      "Cool & Final Coat: Let cookies cool completely (a few hours or overnight on a parchment-lined sheet) so sugar does not melt or clump, then roll in powdered sugar a second time before serving."
    ], // Ends steps
    funFact: "Also known worldwide as Russian tea cakes, Italian wedding cookies, or snowball cookies, these buttery nut cookies have European roots and became a beloved staple at Mexican weddings and holidays." // Fun fact
  }, // Ends Mexican Wedding Cookies

  { // Recipe 36: Desserts / Chocolate Crinkle Cookies
    id: "chocolate-crinkle-cookies", // Unique URL slug (#recipe=chocolate-crinkle-cookies)
    title: "Chocolate Crinkle Cookies", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Chocolate", "#Cookies", "#American"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "25 min", // Cook time (12–14 min bake per batch; plus cooling time)
    totalTime: "40 min", // Total time
    servingsLabel: "24 Cookies", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "-b4jo9FbQxo", // YouTube video ID
    baseServings: 24, // Default serving count for ingredient scaling
    image: "assets/chocolate-crinkle-cookies.webp", // Update to match your assets/ image filename
    summary: "Soft, chewy oil-based chocolate crinkle cookies rolled in powdered sugar so the coating cracks as they bake—great for holidays or everyday sweet treats.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "cups", item: "sugar" },
      { amount: 0.75, unit: "cup", item: "vegetable oil" },
      { amount: 0.75, unit: "cup", item: "Hershey's cocoa powder" },
      { amount: 4, unit: "", item: "eggs" },
      { amount: 2, unit: "tsps", item: "vanilla extract" },
      { amount: 2.33, unit: "cups", item: "all-purpose flour" },
      { amount: 2, unit: "tsps", item: "baking powder" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 1, unit: "cup", item: "powdered sugar (for rolling)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Mix Dough: Combine sugar and vegetable oil in a large bowl, mix in cocoa powder, vanilla, and eggs until smooth, then gradually stir in flour, baking powder, and salt until fully combined.",
      "Chill Dough: Cover and refrigerate for 30 minutes to firm up (optional, recommended if dough is sticky so powdered sugar stays coated).",
      "Shape & Coat: Roll chilled dough into 1-inch balls, coat in powdered sugar without flattening, and place about 2 inches apart on a parchment-lined or sprayed baking sheet.",
      "Bake & Cool: Preheat oven to 350°F and bake for 12–14 minutes until expanded and cracked. Cool for a few minutes on the baking sheet, move to a cooling rack, and cool for about 30 minutes before serving."
    ], // Ends steps
    funFact: "Chocolate crinkle cookies date back to the early 20th century in American baking, getting their signature cracked look as the dough expands and breaks through the powdered sugar coating." // Fun fact
  }, // Ends Chocolate Crinkle Cookies

  { // Recipe 37: Desserts / Chewy Ginger Molasses Cookies
    id: "chewy-ginger-molasses-cookies", // Unique URL slug (#recipe=chewy-ginger-molasses-cookies)
    title: "Chewy Ginger Molasses Cookies", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Cookies", "#Spiced", "#American"], // Tag pills
    prepTime: "15 min", // Prep time (plus 2 hr resting/chilling time)
    cookTime: "20 min", // Cook time
    totalTime: "2 hr 35 min", // Total time (includes 2 hr resting/chilling time)
    servingsLabel: "24 Cookies", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "Wixju3SsoYE", // YouTube video ID
    baseServings: 24, // Default serving count for ingredient scaling
    image: "assets/chewy-ginger-molases-cookies.webp", // Update to match your assets/ image filename
    summary: "Soft, chewy spiced molasses cookies with warm ginger, cinnamon, cloves, and optional orange juice rolled in sugar before baking—great for holidays, gifting, or any occasion.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1.5, unit: "cups", item: "unsalted butter, softened at room temperature" },
      { amount: 1, unit: "cup", item: "white sugar (for dough)" },
      { amount: 1, unit: "cup", item: "brown sugar" },
      { amount: 0.5, unit: "cup", item: "molasses" },
      { amount: 2, unit: "", item: "eggs" },
      { amount: 4.5, unit: "cups", item: "all-purpose flour" },
      { amount: 4, unit: "tsps", item: "baking soda" },
      { amount: 2, unit: "tbsps", item: "ground ginger" },
      { amount: 2, unit: "tsps", item: "ground cinnamon" },
      { amount: 1, unit: "tsp", item: "ground cloves" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 1, unit: "tsp", item: "orange juice (optional)" },
      { amount: 0.33, unit: "cup", item: "white sugar (for rolling dough balls)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Mix Dough: Cream softened room-temperature butter with white sugar and brown sugar in a large mixing bowl, then beat in molasses, eggs, and optional orange juice until combined.",
      "Add Dry Ingredients: Stir in flour, baking soda, ground ginger, ground cinnamon, ground cloves, and salt until a dough forms.",
      "Chill Dough: Chill the dough for 2 hours to deepen flavor and help the cookies hold their shape while baking.",
      "Roll & Bake: Preheat oven and line a baking sheet with parchment paper. Scoop dough into balls, roll in 1/3 cup white sugar, place on the baking sheet, and bake for about 20 minutes (adjusting by batch size) until set and crackly on top.",
      "Cool & Store: Let cool slightly before serving; store leftovers in an airtight container for up to 4 days or freeze for up to 3 months."
    ], // Ends steps
    funFact: "Molasses gives these cookies their chewy bite and deep flavor, while ginger—originally from Southeast Asia—has seasoned baked treats for centuries and remains a holiday favorite." // Fun fact
  }, // Ends Chewy Ginger Molasses Cookies

  { // Recipe 38: Desserts / Vanilla Rose Cake
    id: "vanilla-rose-cake", // Unique URL slug (#recipe=vanilla-rose-cake)
    title: "Vanilla Rose Cake", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#BundtCake", "#Vanilla", "#American"], // Tag pills
    prepTime: "15 min", // Prep time (plus 15 min cooling/resting time)
    cookTime: "1 hr", // Cook time
    totalTime: "1 hr 30 min", // Total time (includes 15 min cooling/resting time)
    servingsLabel: "12 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "9Zf_dobJeBw", // YouTube video ID
    baseServings: 12, // Default serving count for ingredient scaling
    image: "assets/vanilla-rose-cake.webp", // Update to match your assets/ image filename
    summary: "Rich, buttery vanilla bundt cake topped with a smooth vanilla glaze—great for family gatherings, potlucks, or serving alongside coffee.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 3, unit: "cups", item: "all-purpose flour (for cake)" },
      { amount: 2, unit: "cups", item: "granulated sugar (for cake)" },
      { amount: 1, unit: "cup", item: "unsalted butter, at room temperature (for cake)" },
      { amount: 4, unit: "", item: "large eggs, at room temperature (for cake)" },
      { amount: 1, unit: "cup", item: "whole milk, at room temperature (for cake)" },
      { amount: 2, unit: "tsps", item: "pure vanilla extract (for cake)" },
      { amount: 2, unit: "tsps", item: "baking powder (for cake)" },
      { amount: 0.5, unit: "tsp", item: "salt (for cake)" },
      { amount: 1, unit: "cup", item: "powdered sugar (for glaze)" },
      { amount: 2.5, unit: "tbsps", item: "milk (2–3 tbsp for glaze)" },
      { amount: 0.5, unit: "tsp", item: "vanilla extract (for glaze)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Pan & Ingredients: Generously grease a Bundt pan and bring butter, eggs, and milk to room temperature so the batter mixes evenly.",
      "Mix Cake Batter: Cream room-temperature unsalted butter and granulated sugar with an electric mixer, beat in room-temperature eggs and 2 teaspoons pure vanilla extract, then mix in all-purpose flour, baking powder, salt, and whole milk until smooth.",
      "Bake & Rest: Pour batter into the greased Bundt pan and bake for about 1 hour until a toothpick inserted into the thickest part comes out clean or with a few crumbs. Cool in the pan for at least 15 minutes before inverting onto a cooling rack so it does not break.",
      "Glaze & Serve: Whisk powdered sugar, 2–3 tablespoons milk, and 1/2 teaspoon vanilla extract until smooth, drizzle over the cake, and slice to serve."
    ], // Ends steps
    funFact: "Bundt pans take inspiration from the European Gugelhupf ring mold, and their fluted shape helps heat distribute more evenly while baking." // Fun fact
  }, // Ends Vanilla Rose Cake

  { // Recipe 39: Lunch / Pizza Rolls
    id: "pizza-rolls", // Unique URL slug (#recipe=pizza-rolls)
    title: "Pizza Rolls", // Recipe title
    categories: ["lunch"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Lunch", "#Pizza", "#KidFriendly", "#American"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "20 min", // Cook time
    totalTime: "30 min", // Total time
    servingsLabel: "12 Rolls", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "ROwW4dSD0JE", // YouTube video ID
    baseServings: 12, // Default serving count for ingredient scaling
    image: "assets/pizza-rolls.webp", // Update to match your assets/ image filename
    summary: "Quick, kid-friendly pizza rolls made with pre-made pizza dough, pizza sauce, mozzarella cheese, and pepperoni baked in a cupcake pan—great for lunches, snacks, or freezing ahead.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "batch", item: "pre-made pizza dough" },
      { amount: 1.5, unit: "cups", item: "pizza sauce (1–2 cups)" },
      { amount: 3, unit: "cups", item: "mozzarella cheese" },
      { amount: 1, unit: "serving", item: "pepperoni slices (or favorite toppings such as olives, bell peppers, or mushrooms)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Pan & Dough: Spray a cupcake baking pan with non-stick baking spray and roll or lay out the pre-made pizza dough on a cutting board.",
      "Fill & Roll: Spread pizza sauce over the dough, layer on mozzarella cheese, pepperoni slices, and any custom toppings, then slice and roll into 12 rolls using a knife or pizza cutter.",
      "Bake & Serve: Place rolls into the prepared cupcake pan and bake for about 20 minutes until golden brown—or assemble ahead, freeze, and bake when ready."
    ], // Ends steps
    funFact: "Pizza rolls were created to pack classic pizza flavors into convenient, bite-sized portions that work well for family meals, parties, and picky eaters." // Fun fact
  }, // Ends Pizza Rolls

  { // Recipe 40: Desserts / Pumpkin Empanadas
    id: "pumpkin-empanadas", // Unique URL slug (#recipe=pumpkin-empanadas)
    title: "Pumpkin Empanadas", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Empanadas", "#Pumpkin", "#Mexican"], // Tag pills
    prepTime: "20 min", // Prep time (plus resting/cooling time)
    cookTime: "20 min", // Cook time (45–60 min roast for calabaza; 10–12 min bake for empanadas)
    totalTime: "50 min", // Total time
    servingsLabel: "32 Empanadas", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "-CdCMpcTGk8", // YouTube video ID
    baseServings: 32, // Default serving count for ingredient scaling
    image: "assets/pumpkin-empanadas.webp", // Update to match your assets/ image filename
    summary: "Flaky, golden Mexican pumpkin empanadas with spiced calabaza filling and a yeast dough crust—great for dessert or filling with jams, cream cheese, fruit, chocolate, or dulce de leche.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "medium", item: "calabaza (pumpkin), halved and seeded (for filling)" },
      { amount: 1, unit: "cup", item: "sugar (for pumpkin filling)" },
      { amount: 0.25, unit: "tsp", item: "allspice (for pumpkin filling)" },
      { amount: 1, unit: "tsp", item: "ground cinnamon (for pumpkin filling)" },
      { amount: 8, unit: "cups", item: "all-purpose flour (for dough)" },
      { amount: 2, unit: "", item: "eggs (for dough)" },
      { amount: 0.5, unit: "tsp", item: "salt (for dough)" },
      { amount: 1, unit: "cup", item: "sugar (for dough)" },
      { amount: 1, unit: "packet", item: "instant yeast (for dough)" },
      { amount: 1.25, unit: "cups", item: "milk (for dough)" },
      { amount: 2, unit: "sticks", item: "unsalted butter (for dough)" },
      { amount: 2, unit: "tsps", item: "vanilla extract (for dough)" },
      { amount: 1, unit: "egg", item: "egg (for egg wash)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Make Pumpkin Filling: Halve and seed the calabaza, bake on a large pan at 450°F for 45–60 minutes, cool for 30 minutes, peel off the skin, and simmer peeled chunks over low heat in a small pot with sugar, allspice, and cinnamon while stirring constantly until liquid evaporates.",
      "Mix & Rise Dough: Combine dry dough ingredients in a large bowl, add wet ingredients, knead for about 10 minutes until a dough forms, cover, and let rest for 1 hour or until doubled in size.",
      "Shape & Fill: Divide risen dough into about 32 balls, roll each into a small circle, spoon 2–3 spoonfuls of pumpkin filling onto one side, fold the empty half over, pinch/crimp the edge, and poke 1–2 fork vents on top.",
      "Bake & Serve: Brush empanadas with beaten egg wash and bake at 425°F for 10–12 minutes until golden brown."
    ], // Ends steps
    funFact: "Empanadas appear across many culinary traditions from Argentina to the Philippines with sweet and savory fillings, and this calabaza version puts a festive Mexican spin on the classic hand pie." // Fun fact
  }, // Ends Pumpkin Empanadas

  { // Recipe 41: Desserts / Pumpkin Bread
    id: "pumpkin-bread", // Unique URL slug (#recipe=pumpkin-bread)
    title: "Pumpkin Bread", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Pumpkin", "#Baking", "#American"], // Tag pills
    prepTime: "15 min", // Prep time (plus resting/cooling time)
    cookTime: "1 hr", // Cook time (65–75 min for 1 loaf at 350°F; 20 min for 8 mini loaves; 25 min for 3 small loaves)
    totalTime: "1 hr 25 min", // Total time (includes 10 min resting time; cool 2–3 hr or overnight before freezing)
    servingsLabel: "1 Loaf", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "VGByXrw4-BM", // YouTube video ID
    baseServings: 1, // Default serving count for ingredient scaling
    image: "assets/pumpkin-bread2.webp", // Update to match your assets/ image filename
    summary: "Moist, spiced pumpkin bread topped with a cinnamon-sugar crust and optional turbinado sugar—great for gifting, freezing up to 3 months, or baking in mini loaves.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 15, unit: "oz", item: "pumpkin puree (one 15 oz can, or 2 cups fresh pumpkin puree; if using fresh pumpkin, add extra 1/4 tsp of all spices)" },
      { amount: 0.5, unit: "cup", item: "vegetable oil or avocado oil" },
      { amount: 3, unit: "", item: "eggs" },
      { amount: 2, unit: "cups", item: "sugar" },
      { amount: 1.5, unit: "tsps", item: "baking powder" },
      { amount: 1, unit: "tsp", item: "baking soda" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 1, unit: "tsp", item: "ground cinnamon" },
      { amount: 0.5, unit: "tsp", item: "nutmeg" },
      { amount: 0.5, unit: "tsp", item: "ginger" },
      { amount: 0.25, unit: "tsp", item: "ground cloves" },
      { amount: 2.25, unit: "cups", item: "all-purpose flour" },
      { amount: 0.25, unit: "cup", item: "sugar (for topping)" },
      { amount: 0.5, unit: "tsp", item: "cinnamon (for topping, plus optional turbinado/raw sugar after baking)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Mix Wet Ingredients: In a mixing bowl, combine pumpkin puree (if thawed from frozen, thaw overnight and stir in any excess liquid without draining), vegetable or avocado oil, eggs, and sugar until combined.",
      "Mix Spices & Dry Ingredients: Stir in baking powder, baking soda, salt, cinnamon, nutmeg, ginger, and cloves (plus an extra 1/4 tsp of each spice if using fresh pumpkin) before adding flour, then mix in all-purpose flour until combined into a pancake-like batter.",
      "Bake & Top: Pour batter into a loaf pan, sprinkle with 1/4 cup sugar and 1/2 tsp cinnamon, and bake at 350°F for 65–75 minutes until the top springs back without sinking (or bake mini loaves for ~20 minutes or three 7\"x2.5\"x1.8\" loaves for ~25 minutes). Optionally sprinkle raw turbinado sugar right after baking.",
      "Cool & Freeze: Let cool for 2–3 hours or overnight before slicing or freezing; to freeze up to 3 months, cool completely, wrap in plastic wrap and foil, and seal in a Ziploc bag."
    ], // Ends steps
    funFact: "Pumpkin bread is rooted in American baking where pumpkins are native, combining classic warm spices with pumpkin's natural moisture for a tender crumb." // Fun fact
  }, // Ends Pumpkin Bread

  { // Recipe 42: Desserts / Pumpkin Mini Loaves
    id: "pumpkin-mini-loaves", // Unique URL slug (#recipe=pumpkin-mini-loaves)
    title: "Pumpkin Mini Loaves", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Pumpkin", "#MiniLoaves", "#American"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "20 min", // Cook time
    totalTime: "30 min", // Total time
    servingsLabel: "8 Loaves", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "LRIziGEOdhA", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/pumpkin-mini-loafs.webp", // Update to match your assets/ image filename
    summary: "Moist, spiced mini pumpkin loaves topped with a cinnamon-sugar crust—great for gifting, holiday gatherings, morning coffee, or freezing up to 3 months.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 15, unit: "oz", item: "pumpkin puree (one 15 oz can, or fresh pumpkin puree)" },
      { amount: 0.5, unit: "cup", item: "vegetable oil" },
      { amount: 3, unit: "", item: "eggs" },
      { amount: 2, unit: "cups", item: "sugar" },
      { amount: 1.5, unit: "tsps", item: "baking powder" },
      { amount: 1, unit: "tsp", item: "baking soda" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 1, unit: "tsp", item: "ground cinnamon" },
      { amount: 0.5, unit: "tsp", item: "nutmeg" },
      { amount: 0.5, unit: "tsp", item: "ginger" },
      { amount: 0.25, unit: "tsp", item: "ground cloves" },
      { amount: 2.25, unit: "cups", item: "all-purpose flour" },
      { amount: 0.25, unit: "tsp", item: "allspice (if using fresh pumpkin puree)" },
      { amount: 0.25, unit: "cup", item: "sugar (for topping)" },
      { amount: 1, unit: "tsp", item: "cinnamon (for topping)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Mix Wet & Spice Base: Whisk together pumpkin puree, vegetable oil, eggs, sugar, baking powder, baking soda, salt, ground cinnamon, nutmeg, ginger, ground cloves (plus 1/4 tsp allspice if using fresh pumpkin puree) in a mixing bowl until smooth.",
      "Fold in Flour: Gently mix in all-purpose flour until just combined.",
      "Fill & Top: Divide batter evenly among 8 mini loaf pans and sprinkle the tops with the mixed 1/4 cup sugar and 1 teaspoon cinnamon.",
      "Bake & Store: Bake until a toothpick inserted into the center comes out clean; store at room temperature in an airtight container for up to 3 days or freeze for up to 3 months."
    ], // Ends steps
    funFact: "Pumpkin is a fall baking staple across pies, cakes, and breads, while warming spices like cinnamon, ginger, and cloves have anchored holiday and autumn treats for centuries." // Fun fact
  }, // Ends Pumpkin Mini Loaves

  { // Recipe 43: Desserts / Sugar Jelly Cookies
    id: "sugar-jelly-cookies", // Unique URL slug (#recipe=sugar-jelly-cookies)
    title: "Sugar Jelly Cookies", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Cookies", "#Jelly", "#Mexican"], // Tag pills
    prepTime: "15 min", // Prep time
    cookTime: "45 min", // Cook time (15–18 min bake per batch at 350°F; plus cooling time)
    totalTime: "1 hr 10 min", // Total time
    servingsLabel: "24 Cookies", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "XkktDNz-lMU", // YouTube video ID
    baseServings: 24, // Default serving count for ingredient scaling
    image: "assets/sugar-jelly-cookies.webp", // Update to match your assets/ image filename
    summary: "Soft thumbprint sugar cookies nicknamed 'volcanes'—made with butter, sour cream, and milk, filled warm with your favorite jelly or jam like strawberry.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 4, unit: "cups", item: "all-purpose flour" },
      { amount: 2, unit: "", item: "eggs" },
      { amount: 3, unit: "sticks", item: "butter, softened (originally margarine, better with butter)" },
      { amount: 1, unit: "cup", item: "sugar" },
      { amount: 2, unit: "tsps", item: "vanilla extract" },
      { amount: 1, unit: "tsp", item: "baking powder" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 0.5, unit: "cup", item: "sour cream (or Greek yogurt substitute)" },
      { amount: 0.33, unit: "cup", item: "milk" },
      { amount: 1, unit: "cup", item: "jelly or jam of choice (such as strawberry)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Mix Dough: Beat softened butter and sugar with an electric mixer until creamy, mix in eggs and vanilla until smooth, gradually add flour, baking powder, and salt until just combined, then fold in sour cream and milk until soft (optionally chill 15–20 minutes for extra stability).",
      "Shape & Bake: Preheat oven to 350°F (175°C). Scoop dough onto parchment-lined baking sheets or a sprayed cupcake pan, press a thumb into the center of each ball to make a well, and bake for about 15–18 minutes until edges are lightly golden.",
      "Fill & Cool: Spoon a small amount of jelly or jam into the center of each cookie immediately while warm, then let cool on a cooling rack for at least 10 minutes before serving (store in an airtight container at room temperature for up to 5 days)."
    ], // Ends steps
    funFact: "Similar to Eastern European thumbprint cookies, these treats earned the family nickname 'Volcanes' because the jam center resembles bubbling lava and oozes when bitten into." // Fun fact
  }, // Ends Sugar Jelly Cookies

  { // Recipe 44: Desserts / Sprinkle Cookies
    id: "sprinkle-cookies", // Unique URL slug (#recipe=sprinkle-cookies)
    title: "Sprinkle Cookies", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Cookies", "#Sprinkles", "#American"], // Tag pills
    prepTime: "15 min", // Prep time (plus resting/cooling time)
    cookTime: "15 min", // Cook time (12–15 min bake at 350°F)
    totalTime: "45 min", // Total time (includes 15 min resting time)
    servingsLabel: "24 Cookies", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "zWi-dlfUL_A", // YouTube video ID
    baseServings: 24, // Default serving count for ingredient scaling
    image: "assets/sprinkle-cookies.webp", // Update to match your assets/ image filename
    summary: "Soft, buttery sugar cookies dipped in colorful sprinkles and lightly pressed before baking—great for celebrations, kids and adults alike, or storing up to a week.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 4, unit: "cups", item: "all-purpose flour" },
      { amount: 2, unit: "", item: "eggs" },
      { amount: 3, unit: "sticks", item: "butter, softened" },
      { amount: 1, unit: "cup", item: "sugar" },
      { amount: 2, unit: "tsps", item: "vanilla extract" },
      { amount: 1, unit: "tsp", item: "baking powder" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 0.5, unit: "cup", item: "sour cream (or Greek yogurt substitute)" },
      { amount: 0.33, unit: "cup", item: "milk" },
      { amount: 1, unit: "serving", item: "assorted colorful sprinkles (for coating)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep & Mix Dough: Preheat oven to 350°F (175°C) and line a baking sheet with parchment paper. Beat softened butter and sugar with an electric mixer until light and fluffy, mix in eggs and vanilla extract until smooth, gradually mix in flour, baking powder, and salt until just combined, then fold in sour cream and milk until soft (optionally chill 15–20 minutes for extra shape stability).",
      "Shape & Coat: Scoop dough with a cookie scoop, gently dip into colorful sprinkles, press down slightly so sprinkles adhere, and place sprinkle-side up about 2 inches apart on the prepared baking sheet.",
      "Bake & Cool: Bake for 12–15 minutes until edges turn lightly golden, let cool on the baking sheet for a few minutes, then transfer to a cooling rack to cool completely before serving (store in an airtight container at room temperature for up to a week)."
    ], // Ends steps
    funFact: "Sprinkles have decorated festive baked goods for decades, making them an easy way to customize sugar cookies for birthdays, holidays, or any celebration." // Fun fact
  }, // Ends Sprinkle Cookies

  { // Recipe 45: Desserts / Apple Oat Mini Muffins
    id: "apple-oat-mini-muffins", // Unique URL slug (#recipe=apple-oat-mini-muffins)
    title: "Apple Oat Mini Muffins", // Recipe title
    categories: ["desserts", "healthy"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Muffins", "#Oats", "#Mexican"], // Tag pills
    prepTime: "10 min", // Prep time (plus cooling time)
    cookTime: "15 min", // Cook time
    totalTime: "55 min", // Total time (includes 30 min cooling time; cool 30–60 min in tin before removing)
    servingsLabel: "39 Muffins", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "qJ5oMtGGSsI", // YouTube video ID
    baseServings: 39, // Default serving count for ingredient scaling
    image: "assets/apple-oat-mini-muffins.webp", // Update to match your assets/ image filename
    summary: "Wholesome oat-flour mini muffins sweetened with ripe banana and chopped apple, topped with shaved almonds and turbinado sugar—great for breakfast, snacks, light dessert, or freezing up to 3 months.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2.5, unit: "cups", item: "oats, blended into oat flour (measure after blending)" },
      { amount: 2, unit: "", item: "eggs" },
      { amount: 3, unit: "tsps", item: "cornstarch" },
      { amount: 0.25, unit: "tsp", item: "salt" },
      { amount: 0.5, unit: "tsp", item: "baking powder" },
      { amount: 0.5, unit: "tsp", item: "baking soda" },
      { amount: 0.5, unit: "cup", item: "turbinado or brown sugar" },
      { amount: 0.5, unit: "tsp", item: "ground cinnamon" },
      { amount: 1, unit: "tsp", item: "vanilla extract" },
      { amount: 0.5, unit: "cup", item: "avocado oil (or preferred oil)" },
      { amount: 0.5, unit: "cup", item: "plain yogurt" },
      { amount: 1, unit: "", item: "apple, peeled and cut into small pieces" },
      { amount: 1, unit: "", item: "ripe banana, mashed smooth" },
      { amount: 0.5, unit: "cup", item: "shaved almonds (or walnuts/pecans for topping)" },
      { amount: 0.25, unit: "cup", item: "turbinado sugar (for topping)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Oven & Ingredients: Preheat oven to 375°F (190°C), blend oats into oat flour and measure 2 1/2 cups, peel and finely chop the apple, and mash the banana smooth with a fork.",
      "Mix Batter: Mash banana smooth in a medium bowl, mix in vanilla, sugar, cinnamon, oil, and eggs, stir in baking powder, baking soda, cornstarch, salt, and oat flour, then stir in plain yogurt and fold in chopped apple.",
      "Top & Bake: Spray mini muffin tins with non-stick spray, scoop batter into cups, top with shaved almonds and turbinado sugar, and bake for about 15 minutes until tops bounce back when lightly pressed.",
      "Cool & Store: Cool in the tin for 30–60 minutes before removing since delicate when warm; freeze in an airtight container for up to 3 months as needed."
    ], // Ends steps
    funFact: "Using blended oats adds fiber and heartiness while apples and ripe bananas contribute natural sweetness and moisture without refined flour." // Fun fact
  }, // Ends Apple Oat Mini Muffins

  { // Recipe 46: Desserts / Blueberry Muffins
    id: "blueberry-muffins", // Unique URL slug (#recipe=blueberry-muffins)
    title: "Blueberry Muffins", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Muffins", "#Blueberries", "#English"], // Tag pills
    prepTime: "15 min", // Prep time
    cookTime: "20 min", // Cook time (5 min at 425°F, then 18–20 min at 350°F)
    totalTime: "35 min", // Total time
    servingsLabel: "14 Muffins", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "English", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "KWWIoHzwOXs", // YouTube video ID
    baseServings: 14, // Default serving count for ingredient scaling
    image: "assets/blueberry-muffins.webp", // Update to match your assets/ image filename
    summary: "Soft, fluffy blueberry muffins topped with a crumbly cinnamon-brown sugar streusel—baked with an initial high-heat burst for a tall rise, great for breakfast, brunch, or snacking.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 0.5, unit: "cup", item: "flour (for streusel topping)" },
      { amount: 0.5, unit: "cup", item: "brown sugar (for streusel topping)" },
      { amount: 1, unit: "tsp", item: "cinnamon (for streusel topping)" },
      { amount: 1, unit: "tsp", item: "vanilla extract (for streusel topping)" },
      { amount: 0.5, unit: "stick", item: "butter (for streusel topping)" },
      { amount: 1.75, unit: "cups", item: "all-purpose flour (for batter)" },
      { amount: 1, unit: "tsp", item: "baking powder (for batter)" },
      { amount: 1, unit: "tsp", item: "baking soda (for batter)" },
      { amount: 0.5, unit: "tsp", item: "salt (for batter)" },
      { amount: 1, unit: "stick", item: "butter, at room temperature (for batter)" },
      { amount: 0.75, unit: "cup", item: "granulated sugar (for batter)" },
      { amount: 0.25, unit: "cup", item: "brown sugar (for batter)" },
      { amount: 2, unit: "", item: "large eggs, at room temperature (for batter)" },
      { amount: 0.5, unit: "cup", item: "sour cream (for batter)" },
      { amount: 0.5, unit: "cup", item: "whole milk, at room temperature (for batter)" },
      { amount: 1, unit: "tsp", item: "vanilla extract (for batter)" },
      { amount: 1.5, unit: "cups", item: "frozen blueberries (or fresh blueberries)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Topping & Dry Mix: Mix 1/2 cup flour, 1/2 cup brown sugar, 1 tsp cinnamon, 1 tsp vanilla, and 1/2 stick butter until crumbly; separately whisk 1 3/4 cups flour, baking powder, baking soda, and salt.",
      "Mix Batter & Fold Berries: Cream room-temperature butter, granulated sugar, and 1/4 cup brown sugar until light and fluffy, mix in eggs, sour cream, milk, and 1 tsp vanilla, gently mix in dry ingredients just until combined, and fold in blueberries with a spatula.",
      "Fill & Bake: Line a muffin pan, fill cups about 3/4 full, top generously with streusel, and bake at 425°F (220°C) for 5 minutes before lowering heat to 350°F (175°C) for another 18–20 minutes until a toothpick comes out clean.",
      "Cool & Serve: Cool in the pan for 5 minutes, then transfer to a wire rack to cool completely."
    ], // Ends steps
    funFact: "Starting muffins at high heat creates steam for a taller dome rise, while blueberries have been a native staple in American baking since colonial times and have their own holiday on July 11." // Fun fact
  }, // Ends Blueberry Muffins

  { // Recipe 47: Desserts / Seasonal / Pumpkin Puree
    id: "pumpkin-puree", // Unique URL slug (#recipe=pumpkin-puree)
    title: "Pumpkin Puree", // Recipe title
    categories: ["desserts", "seasonal", "healthy"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Seasonal", "#Pumpkin", "#American"], // Tag pills
    prepTime: "45 min", // Prep time
    cookTime: "45 min", // Cook time (45 min to 1 hr at 350°F, longer for larger pumpkins)
    totalTime: "1 hr 30 min", // Total time
    servingsLabel: "16 Cups", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "_QNHXbQ3YMw", // YouTube video ID
    baseServings: 16, // Default serving count for ingredient scaling
    image: "assets/pumpkin-puree.webp", // Update to match your assets/ image filename
    summary: "Smooth homemade pumpkin puree roasted from fresh baking or sugar pumpkins and brushed with avocado oil—ideal for fall baking, freezing in 1–2 cup portions for up to 3 months, or saving seeds to roast.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "", item: "whole pumpkin (5–10 lbs; sugar or pie pumpkins recommended over large carving pumpkins)" },
      { amount: 2, unit: "tbsps", item: "avocado oil (or olive or coconut oil)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep & Oil Pumpkin: Preheat oven to 350°F (175°C), wash and dry the pumpkin, halve and seed it, cut into quarters, brush evenly with avocado oil including edges, and poke holes in the skin with a fork.",
      "Roast & Peel: Place quarters flesh-side down on a parchment-lined baking sheet and bake for 45–60 minutes (longer for larger pumpkins) until tender; cool for 10–15 minutes or until cold, then peel off the skin.",
      "Blend & Store: Blend the pumpkin flesh in small batches until smooth (adding a splash of water if needed), then portion into 1–2 cup amounts to refrigerate up to 5 days or freeze up to 3 months."
    ], // Ends steps
    funFact: "Roasting fresh pumpkins peaks during fall and early winter for holiday baking, and portioning puree into 1- or 2-cup freezer packs keeps seasonal ingredients ready for up to 3 months." // Fun fact
  }, // Ends Pumpkin Puree

  { // Recipe 48: Desserts / Seasonal / Old Fashion Apple Pie
    id: "old-fashion-apple-pie", // Unique URL slug (#recipe=old-fashion-apple-pie)
    title: "Old Fashion Apple Pie", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Seasonal", "#ApplePie", "#American"], // Tag pills
    prepTime: "15 min", // Prep time
    cookTime: "30 min", // Cook time (25 min covered sides + 25 min uncovered at 375°F)
    totalTime: "50 min", // Total time
    servingsLabel: "8 Slices", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "pWsjB2lgTDE", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/old-fashioned-apple-pie.jpg", // Update to match your assets/ image filename
    summary: "Classic double-crust apple pie inspired by a 1965 cookbook with spiced sliced apples, lemon juice, and butter—great for holidays like Thanksgiving and Christmas.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "crusts", item: "pastry for a double-crust pie (pre-baked bottom crust and top crust)" },
      { amount: 1, unit: "cup", item: "sugar" },
      { amount: 2, unit: "tbsps", item: "all-purpose flour" },
      { amount: 2, unit: "tsps", item: "cornstarch" },
      { amount: 2, unit: "tsps", item: "cinnamon" },
      { amount: 0.5, unit: "tsp", item: "ginger" },
      { amount: 0.25, unit: "tsp", item: "nutmeg" },
      { amount: 0.25, unit: "tsp", item: "salt" },
      { amount: 6.5, unit: "apples", item: "peeled, sliced apples (6–7 apples, about 2–2.5 lbs; Granny Smith or Honeycrisp recommended)" },
      { amount: 2, unit: "tsps", item: "lemon juice" },
      { amount: 2, unit: "tbsps", item: "butter (dotted on top of filling)" },
      { amount: 1, unit: "serving", item: "egg wash (for brushing crust)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Spices & Apples: Mix sugar, flour, cornstarch, cinnamon, ginger, nutmeg, and salt in a bowl; peel and slice the apples, toss with the spice mixture and lemon juice.",
      "Assemble Pie: Spoon spiced apple filling into the bottom crust in a 9-inch pie dish, dot with butter, place the top crust over the filling, crimp/shape edges as desired, brush with egg wash, and poke steam vents with a fork.",
      "Bake & Cool: Bake at 375°F with foil shielding the outer crust edges for the first 25 minutes, then uncover and bake for another 25 minutes until golden and bubbly (or prep ahead and refrigerate or freeze before baking)."
    ], // Ends steps
    funFact: "Although deeply tied to American holiday traditions like Thanksgiving and Christmas, apple pie recipes date back to medieval Europe and originated in England before becoming a classic across the U.S." // Fun fact
  }, // Ends Old Fashion Apple Pie

  { // Recipe 49: Desserts / Seasonal / Pumpkin Pie
    id: "pumpkin-pie", // Unique URL slug (#recipe=pumpkin-pie)
    title: "Pumpkin Pie", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Seasonal", "#Pumpkin", "#American"], // Tag pills
    prepTime: "15 min", // Prep time
    cookTime: "55 min", // Cook time
    totalTime: "1 hr 10 min", // Total time
    servingsLabel: "8 Slices", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "VwYei_bjOOw", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/pumpkin-pie.webp", // Update to match your assets/ image filename
    summary: "Spiced pumpkin pie with heavy cream, whole milk, brown and granulated sugars, and cornstarch in a pie crust with an egg wash—ideal for fall and holiday tables using canned or drained homemade puree.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 15, unit: "oz", item: "pumpkin puree (one 15 oz can, or 2 cups well-drained homemade pumpkin puree)" },
      { amount: 1, unit: "cup", item: "heavy cream" },
      { amount: 0.25, unit: "cup", item: "whole milk" },
      { amount: 3, unit: "", item: "eggs" },
      { amount: 0.25, unit: "cup", item: "granulated sugar" },
      { amount: 1, unit: "cup", item: "brown sugar" },
      { amount: 1, unit: "tsp", item: "vanilla extract" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 1, unit: "tbsp", item: "cornstarch" },
      { amount: 1.5, unit: "tsps", item: "ground cinnamon" },
      { amount: 0.5, unit: "tsp", item: "ground ginger" },
      { amount: 0.25, unit: "tsp", item: "ground cloves" },
      { amount: 1, unit: "pinch", item: "ground black pepper" },
      { amount: 1, unit: "", item: "egg, beaten (for egg wash)" },
      { amount: 1, unit: "tbsp", item: "milk or water (for egg wash)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Crust & Filling: Chill the pie crust beforehand so it stays crisp, and whisk together pumpkin puree (drain well if homemade), heavy cream, whole milk, eggs, granulated sugar, brown sugar, vanilla extract, salt, cornstarch, cinnamon, ginger, cloves, and a pinch of black pepper until smooth.",
      "Brush & Pour: Brush the chilled crust edge with the beaten egg and milk or water wash, then pour in the spiced pumpkin filling.",
      "Bake & Cool: Bake until set around the edges with a slight jiggle in the center—it will continue firming up as it cools completely before slicing."
    ], // Ends steps
    funFact: "Pumpkin pie has been a staple of American Thanksgiving feasts since the 18th century, tracing back to medieval European baked squash and spice traditions." // Fun fact
  }, // Ends Pumpkin Pie

  { // Recipe 50: Desserts / Seasonal / Apple Pie
    id: "apple-pie", // Unique URL slug (#recipe=apple-pie)
    title: "Apple Pie", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Seasonal", "#ApplePie", "#American"], // Tag pills
    prepTime: "25 min", // Prep time (plus resting/cooling time)
    cookTime: "40 min", // Cook time (35–40 min at 375°F / 190°C)
    totalTime: "1 hr 20 min", // Total time (includes 15 min resting time)
    servingsLabel: "8 Slices", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "_AgVieuVP6w", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/apple-pie.jpg", // Update to match your assets/ image filename
    summary: "Classic spiced apple pie with brown sugar, cinnamon, nutmeg, allspice, and lemon juice in a homemade or store-bought crust—great with vanilla ice cream or frozen up to 3 months.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "crusts", item: "pie crusts, homemade or store-bought (top and bottom)" },
      { amount: 7, unit: "apples", item: "peeled, thinly sliced apples (6–8 apples; Granny Smith recommended for tartness)" },
      { amount: 0.5, unit: "cup", item: "brown sugar" },
      { amount: 0.25, unit: "cup", item: "flour" },
      { amount: 2.5, unit: "tsps", item: "lemon juice (2–3 tsps)" },
      { amount: 2, unit: "tsps", item: "ground cinnamon" },
      { amount: 0.25, unit: "tsp", item: "ground nutmeg" },
      { amount: 0.25, unit: "tsp", item: "allspice" },
      { amount: 1, unit: "", item: "egg (for egg wash)" },
      { amount: 1, unit: "tbsp", item: "milk (for egg wash)" },
      { amount: 1, unit: "serving", item: "coarse sugar (optional, for sprinkling crust)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Apples & Oven: Preheat oven to 375°F (190°C); wash, peel, and thinly slice the apples, then toss in a large bowl with brown sugar, flour, lemon juice, cinnamon, nutmeg, and allspice (filling can be made 1 day ahead and refrigerated).",
      "Assemble Crusts: Roll bottom crust into a ~12-inch circle to fit the pie dish, poke holes with a fork to prevent a soggy bottom, add apple filling, and top with a whole crust or lattice strips.",
      "Egg Wash & Bake: Brush top crust with beaten egg and milk wash, optionally sprinkle coarse sugar, place on a baking sheet to catch drips, and bake for 35–40 minutes until golden and bubbly.",
      "Cool & Serve: Let cool before slicing and serving with vanilla ice cream or whipped cream; cool completely, wrap, and freeze for up to 3 months if desired."
    ], // Ends steps
    funFact: "Although widely considered an American classic, apple pie roots trace back centuries to Europe and gained popularity in the United States with early settlers." // Fun fact
  }, // Ends Apple Pie

  { // Recipe 51: Desserts / Pie Crust
    id: "pie-crust", // Unique URL slug (#recipe=pie-crust)
    title: "Pie Crust", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#PieCrust", "#Baking", "#American"], // Tag pills
    prepTime: "30 min", // Prep time (plus optional 30 min chilling time for butter/lard)
    cookTime: "45 min", // Cook time (or blind bake 15 min weighted + 5–7 min uncovered at 375°F)
    totalTime: "1 hr 15 min", // Total time
    servingsLabel: "2 Pie Crusts", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "VwYei_bjOOw", // YouTube video ID (Pumpkin Pie video)
    baseServings: 2, // Default serving count for ingredient scaling
    image: "assets/pie-crust2.webp", // Update to match your assets/ image filename
    summary: "Versatile double pie crust recipe offering three fat options—chilled lard for maximum flakiness, chilled unsalted butter for rich flavor, or oil for a quick, tender crust with no chilling needed.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2.5, unit: "cups", item: "all-purpose flour" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 1, unit: "cup", item: "fat option: chilled unsalted butter (cubed), chilled lard (cut into small pieces), OR 1/2 cup oil" },
      { amount: 7, unit: "tbsps", item: "ice-cold water (6–8 tbsps for lard/butter crust, OR 4–5 tbsps for oil crust)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Mix Dry & Fat: Stir all-purpose flour and salt together in a large bowl, then cut or mix in your chosen fat (chilled lard, chilled unsalted butter, or oil).",
      "Add Water & Form Dough: Gradually stir in ice-cold water with a fork (6–8 tbsps for butter/lard; 4–5 tbsps for oil) until crumbly yet cohesive; shape into a disc, wrap in plastic, and chill at least 30 minutes for butter or lard (skip chilling for oil).",
      "Roll & Fit Pan: Roll dough on a lightly floured surface (or between parchment/wax paper) to about 1/8-inch thick, transfer to a pie pan, trim and crimp edges, and optionally chill 10–15 minutes before filling.",
      "Bake or Blind Bake: Fill and bake per your pie recipe—or to blind bake, prick the bottom with a fork, line with parchment and pie weights or dried beans, bake at 375°F (190°C) for 15 minutes, then remove weights and bake 5–7 minutes until golden."
    ], // Ends steps
    funFact: "Pie crusts date back thousands of years to ancient Egypt and medieval Europe, where early flour-and-water crusts served as sturdy baking containers called 'coffins' before evolving into flaky pastries." // Fun fact
  }, // Ends Pie Crust

  { // Recipe 52: Lunch / Vegetarian / Potato Patties
    id: "potato-patties", // Unique URL slug (#recipe=potato-patties)
    title: "Potato Patties", // Recipe title
    categories: ["lunch", "vegetarian"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Lunch", "#Vegetarian", "#Potatoes", "#Mexican"], // Tag pills
    prepTime: "15 min", // Prep time
    cookTime: "20 min", // Cook time (about 3–4 min per side over medium heat)
    totalTime: "45 min", // Total time
    servingsLabel: "8 Patties", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "KuXs9A43r2o", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/potato-patties.jpg", // Update to match your assets/ image filename
    summary: "Golden, crispy pan-fried potato patties bound with egg and Italian-style bread crumbs—great for lunch, Lenten meatless meals, or serving with sour cream, salsa, cheese, or jalapeños.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 4.5, unit: "potatoes", item: "cooked and smashed potatoes (4–5 potatoes)" },
      { amount: 1, unit: "", item: "egg" },
      { amount: 0.5, unit: "cup", item: "Italian-style bread crumbs" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 0.5, unit: "tsp", item: "black pepper" },
      { amount: 0.25, unit: "tsp", item: "garlic powder" },
      { amount: 1, unit: "cup", item: "oil (for frying)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Mix Patty Base: Mash cooked potatoes until smooth and creamy, then mix in the egg, Italian-style bread crumbs, salt, black pepper, and garlic powder until well combined (optionally mix in cheese or minced jalapeños).",
      "Shape Patties: Scoop small handfuls of the potato mixture and shape into small round patties roughly the size of the palm of your hand.",
      "Fry & Drain: Heat frying oil in a pan over medium heat until hot enough to sizzle on contact, fry patties for about 3–4 minutes per side until golden brown and crispy, then drain on paper towels.",
      "Serve: Serve hot on their own or with sour cream, salsa, or a favorite dipping sauce."
    ], // Ends steps
    funFact: "Potato patties are a traditional Mexican meatless favorite during Lent and can be customized with cheese, herbs, or a melty cheese center." // Fun fact
  }, // Ends Potato Patties

  { // Recipe 53: Dinner / Beef Stew
    id: "beef-stew", // Unique URL slug (#recipe=beef-stew)
    title: "Beef Stew", // Recipe title
    categories: ["dinner"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Dinner", "#BeefStew", "#ComfortFood", "#American"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "2 hr 30 min", // Cook time (listed as 2 min in header; instructions specify 2–3 hr slow simmer)
    totalTime: "3 hr", // Total time
    servingsLabel: "7 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "k_jZ0Xsl69U", // YouTube video ID
    baseServings: 7, // Default serving count for ingredient scaling
    image: "assets/beef-stew2.webp", // Update to match your assets/ image filename
    summary: "Hearty slow-simmered beef stew with chuck or pot roast, onion, garlic, bell pepper, jalapeño, potatoes, and chicken bouillon—great for chilly days with crusty bread or rice.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "lbs", item: "beef roast (pot roast, chuck roast, or preferred slow-roast meat)" },
      { amount: 0.5, unit: "", item: "onion" },
      { amount: 2, unit: "cloves", item: "garlic, peeled" },
      { amount: 1, unit: "", item: "bell pepper (any color, or 1/2 red and 1/2 green)" },
      { amount: 1, unit: "", item: "jalapeño" },
      { amount: 1.5, unit: "", item: "small potatoes, halved or quartered" },
      { amount: 2, unit: "tsps", item: "salt" },
      { amount: 0.5, unit: "tsp", item: "ground pepper" },
      { amount: 1, unit: "tsp", item: "chicken bouillon" },
      { amount: 4, unit: "cups", item: "water" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Produce: Wash peppers and potatoes, cut potatoes into halves or quarters so they keep their shape during slow cooking, and prep the onion and peeled garlic cloves.",
      "Sear Base & Meat: Heat oil in a large pot over medium heat, brown the onion and garlic, then add the beef and sear for 1–2 minutes (smaller cubes cook faster than larger chunks).",
      "Simmer Stew: Add chopped peppers, jalapeño, potatoes, salt, ground pepper, and chicken bouillon without needing to stir, pour in 4 cups water, bring to a boil, cover with a lid, lower heat, and simmer for 2–3 hours until tender.",
      "Finish & Serve: Remove whole onion and garlic pieces if desired, then serve hot with crusty bread or over rice (flavors also deepen as leftovers)."
    ], // Ends steps
    funFact: "Slow-cooked one-pot stews evolved from open-fire meals across many cultures and often taste even better the next day as flavors meld." // Fun fact
  }, // Ends Beef Stew

  { // Recipe 54: Breakfast / Bacon
    id: "bacon", // Unique URL slug (#recipe=bacon)
    title: "Bacon", // Recipe title
    categories: ["breakfast"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Breakfast", "#Bacon", "#OvenBaked", "#American"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "20 min", // Cook time (15 min at 400°F, plus up to 5 min extra for extra crispy; check around 12 min for softer)
    totalTime: "30 min", // Total time
    servingsLabel: "8 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "CatNjw5y8i0", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/bacon.jpg", // Update to match your assets/ image filename
    summary: "Mess-free oven-baked bacon cooked on parchment-lined sheets at 400°F—easy to customize from softer to extra crispy without stovetop grease splatter.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "lb", item: "bacon" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep & Arrange: Line two baking sheets with parchment paper and lay out the bacon slices without overlapping for even cooking.",
      "Bake & Swap Trays: Bake at 400°F for 15 minutes (check around 12 minutes for softer bacon), then swap the trays' positions in the oven and bake up to 5 additional minutes for extra crispy bacon.",
      "Watch & Drain: Watch closely near the end so it does not burn, then remove and enjoy."
    ], // Ends steps
    funFact: "Tracing back to ancient Roman references and Old High German roots, bacon has global cousins like Italian pancetta and British rashers and appears in everything from breakfast plates to desserts." // Fun fact
  }, // Ends Bacon

  { // Recipe 55: Desserts / Seasonal / Pan de Muerto
    id: "pan-de-muerto", // Unique URL slug (#recipe=pan-de-muerto)
    title: "Pan de Muerto", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Seasonal", "#PanDeMuerto", "#Mexican"], // Tag pills
    prepTime: "20 min", // Prep time (plus two 1–2 hr rise periods)
    cookTime: "15 min", // Cook time (15–17 min at 350°F)
    totalTime: "2 hr 45 min", // Total time
    servingsLabel: "8 People", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "Mexican", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "-lVnTJ5y4-s", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/pan-de-muerto2.webp", // Update to match your assets/ image filename
    summary: "Soft, citrus-scented traditional Mexican Día de los Muertos bread decorated with dough 'bones' and a tear/skull center—sweetened with sugar or optionally sesame seeds.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 4, unit: "cups", item: "all-purpose flour" },
      { amount: 1, unit: "packet", item: "active dry yeast" },
      { amount: 0.5, unit: "cup", item: "sugar" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 1, unit: "stick", item: "butter (plus 1/4 stick butter for brushing)" },
      { amount: 4, unit: "", item: "large eggs, at room temperature" },
      { amount: 2, unit: "oranges", item: "zest of 2 oranges" },
      { amount: 60, unit: "ml", item: "warm water (about 110°F)" },
      { amount: 1, unit: "tsp", item: "orange extract" },
      { amount: 1, unit: "", item: "large egg (for brushing/egg wash)" },
      { amount: 1, unit: "pinch", item: "salt" },
      { amount: 1, unit: "serving", item: "sugar (for decoration; or sesame seeds in some regions)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Mix & Knead Dough: Combine flour, yeast, and salt in a bowl, warm the butter and orange extract (plus warm water/liquid as needed), add to the dry ingredients with eggs and sugar, knead with a stand mixer, add orange zest, and knead until smooth (gradually adding a touch of flour only if too sticky).",
      "First Rise: Cover the dough and let it rise in a warm place for 1–2 hours until doubled in size.",
      "Shape & Decorate: Reserve 1/3 of the dough for decoration, shape the rest into balls (or halves for larger loaves), roll reserved dough into 'bone' strips in a cross pattern with a small dough ball on top, and let rise another 1–2 hours.",
      "Brush & Bake: Brush loaves with egg wash right before baking for a shiny finish and bake at 350°F for 15–17 minutes, then brush with melted butter/finish with sugar as desired."
    ], // Ends steps
    funFact: "Placed on family altars for Día de los Muertos, Pan de Muerto's circular shape and bone motif symbolize the cycle of life and death, with regional variations using anise or sesame seeds." // Fun fact
  }, // Ends Pan de Muerto

  { // Recipe 56: Desserts / Blueberry Cream Cheese Braid
    id: "blueberry-cream-cheese-braid", // Unique URL slug (#recipe=blueberry-cream-cheese-braid)
    title: "Blueberry Cream Cheese Braid", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Blueberries", "#CreamCheese", "#American"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "25 min", // Cook time (20–25 min at 375°F)
    totalTime: "55 min", // Total time
    servingsLabel: "3 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "hW8mUkUdU64", // YouTube video ID
    baseServings: 3, // Default serving count for ingredient scaling
    image: "assets/blueberry-braid2.webp", // Update to match your assets/ image filename
    summary: "Flaky puff pastry braided around a sweet-tangy cream cheese and fresh blueberry filling, topped with shaved almonds and a vanilla glaze—great warm or stored up to 2 days.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "sheet", item: "puff pastry (chill briefly in the fridge if it softens while handling)" },
      { amount: 1, unit: "", item: "egg yolk (for egg wash; mixed with 1 tsp milk and brushed twice)" },
      { amount: 0.25, unit: "cup", item: "shaved almonds (for topping)" },
      { amount: 0.5, unit: "cup", item: "cream cheese" },
      { amount: 1, unit: "tsp", item: "cornstarch" },
      { amount: 1, unit: "tsp", item: "sugar" },
      { amount: 0.25, unit: "tsp", item: "lemon juice" },
      { amount: 0.25, unit: "tsp", item: "vanilla extract" },
      { amount: 1, unit: "cup", item: "fresh blueberries (or raspberries, strawberries, or mixed berries)" },
      { amount: 0.5, unit: "cup", item: "blueberry jam or jelly" },
      { amount: 0.5, unit: "cup", item: "powdered sugar (for glaze)" },
      { amount: 2, unit: "tbsps", item: "milk (for glaze)" },
      { amount: 0.5, unit: "tsp", item: "vanilla (for glaze)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Filling & Oven: Preheat oven to 375°F, mix cream cheese, sugar, and vanilla extract until smooth, and toss blueberries with cornstarch/flour and lemon juice/zest (plus jam/jelly as listed).",
      "Shape & Braid Pastry: Roll puff pastry on a lightly floured surface into roughly a 12x9-inch rectangle, spread cream cheese filling down the center with blueberries on top, cut diagonal 1-inch strips along both sides, and fold alternating strips over the filling to braid.",
      "Brush, Top & Bake: Brush braid twice with egg yolk mixed with 1 tsp milk, sprinkle shaved almonds on top, and bake for 20–25 minutes until golden brown.",
      "Glaze & Serve: Whisk powdered sugar, milk, and vanilla until smooth, drizzle over the cooled pastry, and enjoy fresh or store in an airtight container up to 2 days (reheat slightly for best texture)."
    ], // Ends steps
    funFact: "Puff pastry traces back to 17th-century France, while cream cheese has been a staple in American desserts since the late 19th century." // Fun fact
  }, // Ends Blueberry Cream Cheese Braid

  { // Recipe 57: Desserts / Apple Pastry Rings
    id: "apple-pastry-rings", // Unique URL slug (#recipe=apple-pastry-rings)
    title: "Apple Pastry Rings", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Apples", "#PuffPastry", "#American"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "23 min", // Cook time (typically 17–20 min at 375°F / 190°C or per package instructions)
    totalTime: "53 min", // Total time
    servingsLabel: "3 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "4DtHw-tGwvo", // YouTube video ID
    baseServings: 3, // Default serving count for ingredient scaling
    image: "assets/apple-pastry-rings.webp", // Update to match your assets/ image filename
    summary: "Cinnamon-sugar coated apple rings wrapped in flaky puff pastry and baked until golden—great warm with vanilla ice cream and caramel sauce.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "apples", item: "apples, peeled and sliced horizontally into rings with centers removed (firm tart apples like Granny Smith recommended)" },
      { amount: 1, unit: "sheet", item: "puff pastry (store-bought, cut into strips)" },
      { amount: 0.25, unit: "cup", item: "sugar" },
      { amount: 0.25, unit: "cup", item: "brown sugar" },
      { amount: 2, unit: "tsps", item: "ground cinnamon" },
      { amount: 0.25, unit: "cup", item: "unsalted butter, melted" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Apples & Mixings: Clean and peel the apples, slice horizontally into rings and remove the centers, melt the butter in a small bowl, and mix sugar, brown sugar, and ground cinnamon in another bowl.",
      "Coat & Wrap: Slice puff pastry into strips, dip each apple ring into melted butter, coat in the cinnamon-sugar mixture, and wrap 1–2 pastry strips around each ring (optionally sprinkle chopped nuts or oats on top).",
      "Bake & Serve: Bake on a baking sheet per puff pastry package instructions—typically around 375°F (190°C) for 17–20 minutes until golden brown—and serve warm with vanilla ice cream and a drizzle of caramel sauce."
    ], // Ends steps
    funFact: "Cinnamon was once valued higher than gold in ancient trade, apples carry centuries of mythological symbolism, and flaky puff pastry traces back to 17th-century France." // Fun fact
  }, // Ends Apple Pastry Rings

  { // Recipe 58: Desserts / Chocolate Zucchini Cake
    id: "chocolate-zucchini-cake", // Unique URL slug (#recipe=chocolate-zucchini-cake)
    title: "Chocolate Zucchini Cake", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Chocolate", "#Zucchini", "#American"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "45 min", // Cook time
    totalTime: "1 hr 15 min", // Total time
    servingsLabel: "8 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "jaj8T6SHfic", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/chocolate-zuccini-cake.webp", // Update to match your assets/ image filename
    summary: "Rich, moist chocolate zucchini cake folded with chocolate chips and finished with a glossy chocolate ganache—great for storing up to 3 days at room temperature or 1 week refrigerated.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1.75, unit: "cups", item: "sugar (for cake)" },
      { amount: 0.5, unit: "cup", item: "vegetable oil (or avocado oil, for cake)" },
      { amount: 0.5, unit: "stick", item: "unsalted butter (for cake)" },
      { amount: 1, unit: "tsp", item: "vanilla extract (for cake)" },
      { amount: 2, unit: "", item: "eggs (for cake)" },
      { amount: 2.5, unit: "cups", item: "all-purpose flour (for cake)" },
      { amount: 0.25, unit: "cup", item: "Hershey's unsweetened cocoa powder (for cake)" },
      { amount: 1, unit: "tsp", item: "baking soda (for cake)" },
      { amount: 1, unit: "tsp", item: "baking powder (for cake)" },
      { amount: 0.5, unit: "tsp", item: "salt (for cake)" },
      { amount: 2, unit: "cups", item: "shredded zucchini, excess moisture squeezed out (for cake)" },
      { amount: 0.5, unit: "cup", item: "semisweet chocolate chips (for cake)" },
      { amount: 1, unit: "cup", item: "heavy cream (for chocolate ganache topping)" },
      { amount: 1, unit: "cup", item: "semisweet chocolate chips (for chocolate ganache topping)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Zucchini & Batter: Squeeze excess moisture from the shredded zucchini so the cake does not turn soggy, then mix sugar, oil, butter, vanilla, and eggs, stir in flour, cocoa powder, baking soda, baking powder, and salt, and fold in the zucchini and 1/2 cup chocolate chips.",
      "Bake Cake: Pour batter into the prepared pan and bake for about 45 minutes until done, then cool as needed.",
      "Make & Pour Ganache: Heat heavy cream until hot but not boiling, pour over 1 cup semisweet chocolate chips until smooth and glossy, and pour over the cake (store in an airtight container up to 3 days at room temperature or up to 1 week in the fridge)."
    ], // Ends steps
    funFact: "Adding vegetables to sweet bakes spans centuries, with zucchini cake rising in popularity during the 1970s health food movement while keeping moisture high without changing the flavor." // Fun fact
  }, // Ends Chocolate Zucchini Cake

  { // Recipe 59: Desserts / Zucchini Lemon Cake
    id: "zucchini-lemon-cake", // Unique URL slug (#recipe=zucchini-lemon-cake)
    title: "Zucchini Lemon Cake", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Lemon", "#Zucchini", "#American"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "45 min", // Cook time (at 350°F until a toothpick inserted into the center comes out clean)
    totalTime: "1 hr 15 min", // Total time
    servingsLabel: "8 Servings", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "vteQGMshRVo", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/zucchini-lemon-cake2.webp", // Update to match your assets/ image filename
    summary: "Bright, moist lemon-scented Bundt cake made with sour cream and finely grated zucchini, finished with a dusting of powdered sugar once cooled—stores up to 3 days at room temperature or longer refrigerated.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "cup", item: "sugar" },
      { amount: 1, unit: "cup", item: "oil (or avocado oil)" },
      { amount: 3, unit: "", item: "eggs" },
      { amount: 2, unit: "tsps", item: "vanilla extract" },
      { amount: 2, unit: "cups", item: "all-purpose flour" },
      { amount: 1, unit: "tsp", item: "baking powder" },
      { amount: 1, unit: "tsp", item: "baking soda" },
      { amount: 1, unit: "tsp", item: "salt" },
      { amount: 0.5, unit: "cup", item: "sour cream" },
      { amount: 2, unit: "cups", item: "grated zucchini (finely grated to blend smoothly)" },
      { amount: 0.33, unit: "cup", item: "powdered sugar (for sprinkling/drizzling on top after baking)" },
      { amount: 1, unit: "serving", item: "fresh lemon zest and lemon juice (for mixing with sugar)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Mix Lemon Sugar & Wet Ingredients: Mix sugar with fresh lemon zest and lemon juice, then blend in eggs, vanilla extract, oil, and sour cream until combined.",
      "Fold Dry & Zucchini: Mix in flour, baking powder, baking soda, and salt until just combined, then remove from the mixer and gently fold in the finely grated zucchini.",
      "Bake & Finish: Generously coat a Bundt pan with non-stick baking spray, spoon in and smooth the batter, bake at 350°F for about 45 minutes until a toothpick comes out clean, cool completely so powdered sugar will not melt, and dust with powdered sugar (store in an airtight container up to 3 days at room temperature or refrigerate for longer freshness)."
    ], // Ends steps
    funFact: "Bundt pans were introduced in the 1950s and became a classic baking staple, while grated zucchini adds moisture without extra fat and lemon has brightened European desserts for centuries." // Fun fact
  }, // Ends Zucchini Lemon Cake

  { // Recipe 60: Desserts / Seasonal / Mini Apple Pies
    id: "mini-apple-pies", // Unique URL slug (#recipe=mini-apple-pies)
    title: "Mini Apple Pies", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Seasonal", "#ApplePie", "#American"], // Tag pills
    prepTime: "—", // Prep time (not listed in source)
    cookTime: "23 min", // Cook time (20–25 min at 375°F / 190°C)
    totalTime: "—", // Total time (not listed in source)
    servingsLabel: "8 Pies", // Display servings label
    calories: "—", // Calories (fill in later if desired)
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "BKO9BsSfj6g", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/mini-apple-pie.webp", // Update to match your assets/ image filename
    summary: "Bite-sized, portable spiced apple pies cut from rolled pie crust rounds, brushed with egg wash, and topped with turbinado sugar—great served with ice cream and caramel sauce.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 4, unit: "crusts", item: "pie crusts (store-bought or homemade)" },
      { amount: 4, unit: "", item: "baking apples, diced" },
      { amount: 0.25, unit: "cup", item: "granulated sugar" },
      { amount: 0.25, unit: "cup", item: "brown sugar" },
      { amount: 1, unit: "tsp", item: "ground cinnamon" },
      { amount: 0.25, unit: "tsp", item: "ground ginger" },
      { amount: 0.25, unit: "tsp", item: "ground nutmeg" },
      { amount: 1, unit: "pinch", item: "ground cloves" },
      { amount: 1, unit: "tsp", item: "lemon juice" },
      { amount: 1, unit: "tbsp", item: "cornstarch" },
      { amount: 1, unit: "", item: "egg (for egg wash)" },
      { amount: 0.5, unit: "cup", item: "turbinado sugar (for sprinkling before baking)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Filling & Oven: Preheat oven to 375°F (190°C), then toss diced apples with granulated sugar, brown sugar, cinnamon, ginger, nutmeg, cloves, lemon juice, and cornstarch in a mixing bowl.",
      "Cut & Assemble Mini Pies: Roll out pie crusts and cut matching pairs of ~4-inch circles for tops and bottoms (optionally cut decorative shapes in top crusts), spoon filling into the center of each bottom circle, cover with a top circle, and crimp edges with a fork.",
      "Bake & Serve: Brush with 2 coats of egg wash, sprinkle with turbinado sugar, bake for 20–25 minutes until golden brown and bubbling, and serve with ice cream and caramel sauce."
    ], // Ends steps
    funFact: "Apple pie dates back to 14th-century England and became an American cultural icon in the 20th century, while mini pies offer a portable modern spin on the classic." // Fun fact
  }, // Ends Mini Apple Pies

  { // Recipe 61: Dinner / Hamburger Buns
    id: "hamburger-buns", // Unique URL slug (#recipe=hamburger-buns)
    title: "Hamburger Buns", // Recipe title
    categories: ["dinner"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Dinner", "#HamburgerBuns", "#Baking", "#American"], // Tag pills
    prepTime: "45 min", // Prep time
    cookTime: "25 min", // Cook time (15–20 min at 375°F / 190°C)
    totalTime: "3 hr 10 min", // Total time
    servingsLabel: "8 Buns", // Display servings label
    calories: "280 kcal", // Calories per serving
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "CI3C1gJWTEw", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/hamburger-buns.webp", // Update to match your assets/ image filename
    summary: "Soft, homemade hamburger buns made from scratch with rapid-rise yeast and melted butter—great for BBQs, sandwiches, or dinner rolls and freezer-friendly for later.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "packet", item: "rapid rise yeast" },
      { amount: 3, unit: "tsps", item: "sugar" },
      { amount: 1, unit: "cup", item: "warm water" },
      { amount: 4, unit: "cups", item: "all-purpose flour" },
      { amount: 2, unit: "", item: "eggs (plus 1 egg for egg wash)" },
      { amount: 0.25, unit: "cup", item: "melted butter (plus extra melted butter for brushing after baking if desired)" },
      { amount: 1.25, unit: "tsps", item: "salt" },
      { amount: 1, unit: "tsp", item: "oil (for greasing the bowl)" },
      { amount: 1, unit: "tsp", item: "milk (for egg wash)" },
      { amount: 1, unit: "serving", item: "sesame seeds (optional, for topping)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Activate Yeast & Mix Dough: Mix warm water, rapid-rise yeast, and sugar and let sit 10 minutes until bubbly, then combine with flour, 2 eggs, melted butter, and salt until a dough ball forms.",
      "Knead & First Rise: Knead on a floured surface for about 10 minutes until smooth and elastic, place in an oil-greased bowl, cover, and let rise for 30 minutes until doubled in size.",
      "Shape & Second Rise: Divide dough into 8 equal pieces, shape into buns on a parchment-lined baking sheet, and let rise for another 30 minutes while preheating the oven to 375°F (190°C).",
      "Bake & Cool: Brush with 1 beaten egg mixed with 1 tsp milk, sprinkle optional sesame seeds, bake 15–20 minutes until golden brown, optionally brush with melted butter right out of the oven, and cool on a wire rack (freeze well for later use)."
    ], // Ends steps
    funFact: "The modern bun-and-burger pairing rose in the late 19th to early 20th century in the U.S.—with early claims linked to the 1904 St. Louis World's Fair as well as late-1800s eateries across several states." // Fun fact
  }, // Ends Hamburger Buns

  { // Recipe 62: Desserts / Strawberry Puff Pastries
    id: "strawberry-puff-pastries", // Unique URL slug (#recipe=strawberry-puff-pastries)
    title: "Strawberry Puff Pastries", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Strawberries", "#PuffPastry", "#American"], // Tag pills
    prepTime: "5 min", // Prep time
    cookTime: "20 min", // Cook time (17–20 min at 375°F / 190°C)
    totalTime: "35 min", // Total time
    servingsLabel: "6 Servings", // Display servings label
    calories: "180 kcal", // Calories per serving
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "q1GMBZvVMZ4", // YouTube video ID
    baseServings: 6, // Default serving count for ingredient scaling
    image: "assets/strawberry-puff-pastry.webp", // Update to match your assets/ image filename
    summary: "Light, flaky puff pastry squares topped with egg wash and shaved almonds or turbinado sugar, finished once cooled with cream Chantilly, fresh strawberries or fruit, and powdered sugar.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "sheet", item: "puff pastry (or both sheets in the box if making a larger batch)" },
      { amount: 1, unit: "", item: "egg (for egg wash brushing)" },
      { amount: 0.5, unit: "cup", item: "shaved almonds" },
      { amount: 1, unit: "serving", item: "turbinado sugar (optional, for topping)" },
      { amount: 1, unit: "serving", item: "cream Chantilly and fresh strawberries or fruit (for decorating; or whipped cream, frosting, pudding, cream cheese, custard, or chocolate)" },
      { amount: 1, unit: "serving", item: "powdered sugar (optional, for dusting before serving)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep & Cut Pastry: Preheat oven to 375°F (190°C), unfold puff pastry onto parchment paper on a baking sheet, and divide into 6 equal pieces.",
      "Brush, Top & Bake: Brush each piece with egg wash, top with shaved almonds or optional turbinado sugar, and bake for about 17–20 minutes until golden brown.",
      "Cool & Decorate: Cool puff pastry pieces completely, top with cream Chantilly and fresh strawberries or preferred fruit/fillings just before serving, and dust lightly with powdered sugar (store in an airtight container for a few days)."
    ], // Ends steps
    funFact: "French pastry chef Claude Lorrain is credited with inventing pâte feuilletée (puff pastry) in the 17th century while trying to bake a light bread for his sick father, creating flaky layers from butter expanding in the oven." // Fun fact
  }, // Ends Strawberry Puff Pastries

  { // Recipe 63: Desserts / Snacks / Cherry Madeleines
    id: "cherry-madeleines", // Unique URL slug (#recipe=cherry-madeleines)
    title: "Cherry Madeleines", // Recipe title
    categories: ["desserts", "snacks"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Snacks", "#Madeleines", "#French"], // Tag pills
    prepTime: "30 min", // Prep time
    cookTime: "20 min", // Cook time (about 12–13 min at 375°F)
    totalTime: "1 hr 50 min", // Total time
    servingsLabel: "24 Madeleines", // Display servings label
    calories: "80 kcal", // Calories per serving
    cuisine: "French", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "jh1ljUyX7FE", // YouTube video ID
    baseServings: 24, // Default serving count for ingredient scaling
    image: "assets/cherry-madeline.webp", // Update to match your assets/ image filename
    summary: "Delicate French shell-shaped cakes made with browned butter (beurre noisette), almond flour, and fresh cherry halves—best enjoyed slightly warm on the day of baking (consider doubling the batch).", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 0.5, unit: "cup", item: "sugar" },
      { amount: 3, unit: "", item: "egg whites" },
      { amount: 0.5, unit: "stick", item: "unsalted butter (for beurre noisette)" },
      { amount: 0.25, unit: "cup", item: "ground almonds (almond flour)" },
      { amount: 0.25, unit: "cup", item: "all-purpose flour" },
      { amount: 5, unit: "cherries", item: "cherries, washed, pitted, and halved" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Make Beurre Noisette & Batter: Gently heat unsalted butter in a saucepan until lightly browned, remove immediately, and whisk egg whites, sugar, ground almonds, and all-purpose flour until light and fluffy before mixing in the browned butter.",
      "Chill & Prep Cherries: Refrigerate the batter for 30 minutes while washing, pitting, and halving the cherries.",
      "Fill Mold & Bake: Stir chilled batter briefly, fill a prepared madeleine mold about 3/4 full, lay half a cherry on top without pressing down (it sinks while baking), and bake at 375°F for about 12–13 minutes.",
      "Cool & Serve: Cool for a few minutes and serve slightly warm the same day (doubling the recipe is recommended)."
    ], // Ends steps
    funFact: "Madeleines earned literary fame through Marcel Proust's novel In Search of Lost Time and are classically paired with tea for their signature shell shape." // Fun fact
  }, // Ends Cherry Madeleines

  { // Recipe 64: Desserts / Ice Cream Cone Cupcakes
    id: "ice-cream-cone-cupcakes", // Unique URL slug (#recipe=ice-cream-cone-cupcakes)
    title: "Ice Cream Cone Cupcakes", // Recipe title
    categories: ["desserts", "snacks"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Cupcakes", "#IceCreamCones", "#PartyTreat"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "25 min", // Cook time (about 20–25 min at 350°F / 175°C)
    totalTime: "45 min", // Total time
    servingsLabel: "14 Servings", // Display servings label
    calories: "220 kcal", // Calories per serving
    cuisine: "Desserts", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "NhRdKyAvZ38", // YouTube video ID
    baseServings: 14, // Default serving count for ingredient scaling
    image: "assets/ice-crem-cone-cupcake.webp", // Update to match your assets/ image filename
    summary: "Whimsical cupcakes baked directly inside flat-bottom ice cream cones and topped with frosting, sprinkles, and optional cherries—great for parties and kids.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "box", item: "favorite cake mix plus box-directed ingredients (typically ~1 cup water, 1/2 cup oil, and 3 eggs, though box instructions vary)" },
      { amount: 1, unit: "box", item: "flat-bottom ice cream cones (not sugar cones)" },
      { amount: 1, unit: "batch", item: "frosting or cream (such as store-bought frosting, Chantilly cream, or buttercream)" },
      { amount: 1, unit: "serving", item: "sprinkles of choice" },
      { amount: 1, unit: "serving", item: "cherries (optional, for topping)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Cones & Batter: Preheat oven to 350°F (175°C), stand the flat-bottom ice cream cones upright in cupcake pan wells without non-stick spray, and prepare the cake mix as directed on the box.",
      "Fill & Bake: Scoop about 2 small scoops of batter into each cone (use extra batter for extra cupcakes or cake donuts), then bake at 350°F (175°C) for about 20–25 minutes until a toothpick inserted into the center comes out clean.",
      "Cool & Decorate: Let cupcakes cool for 30 minutes, then top with frosting or cream, sprinkles, and an optional cherry."
    ], // Ends steps
    funFact: "Baking cake batter inside ice cream cones turned classic cupcakes into an easy-to-serve party favorite that looks like ice cream cones for kids and adults alike." // Fun fact
  }, // Ends Ice Cream Cone Cupcakes

  { // Recipe 65: Desserts / Blueberry Puff Pastries
    id: "blueberry-puff-pastries", // Unique URL slug (#recipe=blueberry-puff-pastries)
    title: "Blueberry Puff Pastries", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Blueberries", "#PuffPastry", "#American"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "30 min", // Cook time (about 17–20 min at 375°F / 190°C)
    totalTime: "50 min", // Total time
    servingsLabel: "8 Servings", // Display servings label
    calories: "200 kcal", // Calories per serving
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "IPS-Kc06SE4", // YouTube video ID
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/blueberry-puff-pastry2.webp", // Update to match your assets/ image filename
    summary: "Flaky puff pastry hand pies filled with sweetened cream cheese, blueberry jam, and blueberries (fresh or unthawed frozen), crimped and dusted with powdered sugar.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "sheet", item: "puff pastry (or both sheets in the box for 8 hand pies)" },
      { amount: 4, unit: "oz", item: "cream cheese (for filling)" },
      { amount: 1, unit: "tbsp", item: "cornstarch (for filling)" },
      { amount: 1, unit: "tbsp", item: "sugar (for filling)" },
      { amount: 0.5, unit: "tsp", item: "lemon juice (for filling)" },
      { amount: 0.5, unit: "tsp", item: "vanilla (for filling)" },
      { amount: 1, unit: "serving", item: "fresh blueberries or favorite fruit (if using frozen blueberries, do not thaw before filling)" },
      { amount: 0.5, unit: "cup", item: "blueberry jam or jelly (for filling)" },
      { amount: 1, unit: "", item: "egg (for brushing/egg wash)" },
      { amount: 0.5, unit: "cup", item: "shaved almonds (for topping)" },
      { amount: 1, unit: "serving", item: "turbinado sugar (optional, for topping)" },
      { amount: 1, unit: "serving", item: "powdered sugar (for dusting after baking)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep Oven & Filling: Preheat oven to 375°F (190°C) and whisk cream cheese, cornstarch, sugar, lemon juice, and vanilla until smooth.",
      "Divide & Fill Pastry: Unfold puff pastry onto parchment paper on a baking sheet, divide into 4 sections with a center fold mark on each, spoon about 2 tsps cream cheese filling into each center, and top with a few blueberries (or fruit) and about 2 tsps blueberry jam.",
      "Fold, Seal & Bake: Fold pastry over each filling, press around edges, trim/cut cleanly, seal with a fork, poke steam holes on top (repeating for the second sheet), brush with egg wash (and add shaved almonds or optional turbinado sugar if using), and bake at 375°F (190°C) for about 17–20 minutes until golden brown.",
      "Cool & Dust: Cool completely and lightly dust with powdered sugar before serving."
    ], // Ends steps
    funFact: "You can bake with either fresh or frozen blueberries in these puff pastry pies—just add frozen blueberries straight from the freezer without thawing first." // Fun fact
  }, // Ends Blueberry Puff Pastries

  { // Recipe 66: Desserts / Double Chocolate Muffins
    id: "double-chocolate-muffins", // Unique URL slug (#recipe=double-chocolate-muffins)
    title: "Double Chocolate Muffins", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Chocolate", "#Muffins", "#American"], // Tag pills
    prepTime: "10 min", // Prep time (plus 2–3 hr room-temperature prep for eggs, milk, and sour cream)
    cookTime: "30 min", // Cook time (5 min at 425°F, then 15 min at 350°F for standard muffins)
    totalTime: "45 min", // Total time
    servingsLabel: "12 Muffins", // Display servings label
    calories: "104 kcal", // Calories per serving
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "S2F-e0bo68w", // YouTube video ID
    baseServings: 12, // Default serving count for ingredient scaling
    image: "assets/double-chocolate-muffins.webp", // Update to match your assets/ image filename
    summary: "Rich, moist cocoa and chocolate-chip muffins made with sour cream and milk—great for breakfast or a sweet snack, easily scaled to 24 mini or 6 jumbo muffins, and freezer-friendly.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "cups", item: "all-purpose flour" },
      { amount: 1, unit: "cup", item: "granulated sugar" },
      { amount: 0.5, unit: "cup", item: "Hershey's unsweetened natural cocoa powder" },
      { amount: 1, unit: "tsp", item: "baking soda" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 1.75, unit: "cups", item: "semi-sweet chocolate chips" },
      { amount: 2, unit: "", item: "large eggs, room temperature" },
      { amount: 0.75, unit: "cup", item: "sour cream, room temperature" },
      { amount: 0.5, unit: "cup", item: "avocado oil (or preferred oil)" },
      { amount: 0.5, unit: "cup", item: "whole milk, room temperature" },
      { amount: 1.5, unit: "tsps", item: "vanilla extract" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep & Mix Batters: Bring eggs, milk, and sour cream to room temperature 2–3 hours ahead, preheat oven to 425°F, whisk flour, sugar, cocoa powder, baking soda, and salt in a large bowl, and combine eggs, oil, milk, and vanilla extract in a separate bowl.",
      "Combine & Fill Pan: Fold wet ingredients into dry ingredients with a spatula, stir in sour cream, gently mix in semi-sweet chocolate chips, line a 12-cup muffin pan with cupcake liners lightly sprayed with non-stick baking spray, and scoop batter to the top of each liner.",
      "Bake & Cool: Bake at 425°F for 5 minutes, lower heat to 350°F and bake for about 15 more minutes for standard muffins (or bake mini muffins about 14–15 minutes at 350°F), then cool before eating (freezes well and thaws overnight)."
    ], // Ends steps
    funFact: "Ancient Mesoamerican civilizations like the Olmecs, Mayans, and Aztecs first turned cacao into chocolate over 3,000 years ago—using it as a ceremonial drink and currency long before sugar and milk arrived in Europe in the 1500s." // Fun fact
  }, // Ends Double Chocolate Muffins

  { // Recipe 67: Desserts / Secret Kiss Cookies
    id: "secret-kiss-cookies", // Unique URL slug (#recipe=secret-kiss-cookies)
    title: "Secret Kiss Cookies", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Cookies", "#HersheysKisses", "#American"], // Tag pills
    prepTime: "20 min", // Prep time (plus 1 hr dough chill)
    cookTime: "15 min", // Cook time (15 min at 375°F)
    totalTime: "1 hr 3 min", // Total time
    servingsLabel: "5 Servings", // Display servings label
    calories: "170 kcal", // Calories per serving
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "TMbEuKsdIPs", // YouTube video ID
    baseServings: 5, // Default serving count for ingredient scaling
    image: "assets/secret-kiss-cookies.webp", // Update to match your assets/ image filename
    summary: "Buttery walnut cookies baked around a hidden milk chocolate kiss center and double-coated in powdered sugar (or optional cocoa-sugar) for a sweet surprise.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "sticks", item: "butter" },
      { amount: 0.5, unit: "cup", item: "granulated sugar" },
      { amount: 1, unit: "tsp", item: "vanilla extract" },
      { amount: 1.75, unit: "cups", item: "all-purpose flour" },
      { amount: 1, unit: "cup", item: "finely chopped walnuts" },
      { amount: 6, unit: "oz", item: "Hershey's Kisses milk chocolates (1 bag, unwrapped)" },
      { amount: 2, unit: "cups", item: "powdered sugar (for rolling; or 1/3 cup powdered sugar plus 1 tbsp Hershey's cocoa for a cocoa twist)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Mix & Chill Dough: Cream butter and sugar in a large bowl, mix in vanilla extract, blend in flour and finely chopped walnuts, cover with plastic wrap, and refrigerate for 1 hour.",
      "Wrap Kisses & Bake: Preheat oven to 375°F, unwrap the Hershey's Kisses, scoop and flatten small circles of chilled dough, enclose a chocolate kiss completely inside each, place on a parchment-lined baking sheet, and bake at 375°F for 15 minutes.",
      "Double Coat in Sugar: Cool baked cookies for 30 minutes until warm enough to handle without burning, roll in powdered sugar (or cocoa-powdered sugar mix) so the first coat sticks, cool completely, and roll once more in cold powdered sugar before serving so it does not melt."
    ], // Ends steps
    funFact: "Hiding chocolate inside cookie dough has long been a baking favorite, and tucking a whole Hershey's Kiss inside gives the classic treat a surprise center." // Fun fact
  }, // Ends Secret Kiss Cookies

  { // Recipe 68: Desserts / Snacks / Cake Pops
    id: "cake-pops", // Unique URL slug (#recipe=cake-pops)
    title: "Cake Pops", // Recipe title
    categories: ["desserts", "snacks"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Snacks", "#CakePops", "#NoBake", "#American"], // Tag pills
    prepTime: "20 min", // Prep time (plus 1 hr dough chill)
    cookTime: "—", // No-bake recipe
    totalTime: "1 hr 20 min", // Total time
    servingsLabel: "18 Cake Pops", // Display servings label
    calories: "150 kcal", // Calories per serving
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "l6bI5yJxQ3o", // YouTube video ID
    baseServings: 18, // Default serving count for ingredient scaling
    image: "assets/cake-pops.webp", // Update to match your assets/ image filename
    summary: "No-bake cake pops made by blending store-bought frosted sugar cookies and cream cheese into chilled balls, dipped in melted chocolate and sprinkles—freezer-friendly anytime treats.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 16, unit: "oz", item: "frosted sugar cookies (1 lb store-bought pack, crushed to fine crumbs)" },
      { amount: 8, unit: "oz", item: "cream cheese, room temperature (remove foil wrapper before microwaving briefly if cold)" },
      { amount: 1, unit: "bag", item: "white or dark melting chocolate or chocolate chips (melt in small batches, starting with ~1/3 bag)" },
      { amount: 18, unit: "sticks", item: "cake pop sticks (plus bags and ties for wrapping)" },
      { amount: 1, unit: "serving", item: "sprinkles of choice (for decorating)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Crush & Mix Dough: Crush frosted sugar cookies into fine crumbs in a mixing bowl (by hand or with a mixer), add room-temperature cream cheese (unwrapped if warmed briefly in the microwave), and mix into a smooth paste.",
      "Scoop & Chill: Scoop small dough balls onto a baking sheet, refrigerate for about 1 hour, and set out sprinkles in small bowls while chilling.",
      "Dip, Decorate & Set: Melt chocolate in small batches in the microwave in 30-second bursts stirring between intervals, dip stick tips in chocolate and insert into chilled balls (let set longer if sticks slip), dip each pop in chocolate to coat while letting excess drip, add sprinkles while wet, and set upright to harden before bagging or freezing."
    ], // Ends steps
    funFact: "No-bake cake pops skip the oven altogether while keeping the playful, customizable party appeal that made cake pops a favorite for celebrations." // Fun fact
  }, // Ends Cake Pops

  { // Recipe 69: Desserts / CheeseCake (NY)
    id: "cheesecake-ny", // Unique URL slug (#recipe=cheesecake-ny)
    title: "CheeseCake (NY)", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Cheesecake", "#NewYorkStyle", "#American"], // Tag pills
    prepTime: "20 min", // Prep time (plus 6–8 hr or overnight oven cool)
    cookTime: "1 hr", // Cook time (8 min crust bake + 45 min filling bake at 325°F)
    totalTime: "1 hr 40 min", // Total time
    servingsLabel: "12 Servings", // Display servings label
    calories: "205 kcal", // Calories per serving
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "_m2003o1EaY", // YouTube video ID
    baseServings: 12, // Default serving count for ingredient scaling
    image: "assets/cheesecake-ny.webp", // Update to match your assets/ image filename
    summary: "Rich, creamy New York-style cheesecake with a shortbread cookie crust and sour cream filling, slowly cooled in a cracked oven to prevent surface cracks.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "box", item: "shortbread cookies (Lorna Doone brand recommended, crushed into fine crumbs)" },
      { amount: 1, unit: "stick", item: "butter, melted (for crust)" },
      { amount: 32, unit: "oz", item: "cream cheese (four 8 oz packs, for filling)" },
      { amount: 1, unit: "cup", item: "sugar (for filling)" },
      { amount: 2, unit: "tsps", item: "lemon juice (for filling)" },
      { amount: 2, unit: "", item: "eggs (for filling)" },
      { amount: 16, unit: "oz", item: "full-fat sour cream (1 container, for filling)" },
      { amount: 2, unit: "tsps", item: "cornstarch (for filling)" },
      { amount: 0.5, unit: "tsp", item: "salt (for filling)" },
      { amount: 1, unit: "tsp", item: "vanilla (for filling)" },
      { amount: 1, unit: "serving", item: "favorite fruits and whipped cream (for decorating after cooling)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep & Bake Crust: Crush shortbread cookies into fine crumbs (in a gallon Ziploc bag with a rolling pin or in a food processor), mix with melted butter, press evenly into the bottom of a cheesecake mold, and bake at 325°F for 8 minutes before setting aside on the stove.",
      "Mix & Bake Filling: Blend cream cheese and sugar until smooth, mix in lemon juice and eggs until combined, then gently mix in full-fat sour cream, cornstarch, salt, and vanilla without overmixing; pour over the crust and bake at 325°F for 45 minutes.",
      "Slow Cool & Decorate: Turn off the oven, prop the door open slightly with a wooden spoon without moving the cheesecake, let it cool undisturbed in the oven for at least 6–8 hours or overnight to help prevent cracking, and top with preferred fruits and whipped cream."
    ], // Ends steps
    funFact: "While cheesecake dates back to ancient Greece—where it was served to athletes at the first Olympic Games in 776 BC—the dense, creamy New York style was born in the late 1920s when restaurateur Arnold Reuben swapped cottage cheese for cream cheese." // Fun fact
  }, // Ends CheeseCake (NY)

  { // Recipe 70: Desserts / Seasonal / Sugar Cookies
    id: "sugar-cookies", // Unique URL slug (#recipe=sugar-cookies)
    title: "Sugar Cookies", // Recipe title
    categories: ["desserts", "seasonal"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Seasonal", "#SugarCookies", "#American"], // Tag pills
    prepTime: "30 min", // Prep time (plus at least 3 hr room-temp prep and 1 hr to overnight dough chill)
    cookTime: "40 min", // Cook time (8–10 min at 400°F)
    totalTime: "1 hr 20 min", // Total time
    servingsLabel: "24 Cookies", // Display servings label
    calories: "160 kcal", // Calories per serving
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "Uq_zVrXDqhQ", // YouTube video ID
    baseServings: 24, // Default serving count for ingredient scaling
    image: "assets/sugar-cookies.webp", // Update to match your assets/ image filename
    summary: "Classic roll-and-cut sugar cookies made for holiday shaping and decorating, or sandwiching with jelly or Nutella and powdered sugar as Linzer-style cookies.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "cup", item: "butter, room temperature (set out at least 3 hours or overnight; or microwave 1 stick at a time for 20–30 seconds)" },
      { amount: 1, unit: "cup", item: "sugar" },
      { amount: 2, unit: "", item: "eggs, room temperature (set out at least 3 hours or place in warm water for 30 minutes)" },
      { amount: 2, unit: "tsps", item: "vanilla" },
      { amount: 2.75, unit: "cups", item: "all-purpose flour" },
      { amount: 1, unit: "tsp", item: "baking powder" },
      { amount: 1, unit: "tsp", item: "salt" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Bring Ingredients to Room Temp & Mix Dough: Let butter and eggs sit out at least 3 hours (or warm eggs in water for 30 minutes and soften butter in 20–30 second microwave bursts per stick), cream butter and sugar, mix in eggs and vanilla, and blend in flour, baking powder, and salt until combined.",
      "Chill & Cut Shapes: Refrigerate dough for 1 hour or overnight (let overnight dough sit 30 minutes before rolling so it is not too firm), preheat oven to 400°F, roll dough on parchment paper to 1/8-inch thickness, cut shapes with cookie cutters, and transfer with a spatula to a parchment-lined baking sheet.",
      "Bake, Cool & Decorate: Bake at 400°F for 8–10 minutes, cool completely, and decorate for holidays or sandwich with jelly or Nutella and a light dusting of confectioners' sugar."
    ], // Ends steps
    funFact: "Sugar cookies trace back to German settlers in mid-1700s Nazareth, Pennsylvania—where they were first known as 'Nazareth Cookies'—before becoming a lasting holiday baking tradition." // Fun fact
  }, // Ends Sugar Cookies

  { // Recipe 71: Desserts / Breakfast / Snacks / Blueberry Scones
    id: "blueberry-scones", // Unique URL slug (#recipe=blueberry-scones)
    title: "Blueberry Scones", // Recipe title
    categories: ["desserts", "breakfast", "snacks"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Breakfast", "#Snacks", "#Blueberries", "#Scottish"], // Tag pills
    prepTime: "10 min", // Prep time
    cookTime: "15 min", // Cook time (25 min at 400°F listed in instructions)
    totalTime: "30 min", // Total time
    servingsLabel: "10 Scones", // Display servings label
    calories: "160 kcal", // Calories per serving
    cuisine: "Scottish", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "yBChitGawpM", // YouTube video ID
    baseServings: 10, // Default serving count for ingredient scaling
    image: "assets/blueberry-scones2.webp", // Update to match your assets/ image filename
    summary: "Tender, fruit-filled scones made with grated frozen butter to hold their shape, brushed with heavy cream and coarse sugar, and finished with a vanilla glaze.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 2, unit: "cups", item: "all-purpose flour (plus extra for flouring hands/counter if dough is sticky)" },
      { amount: 0.5, unit: "cup", item: "granulated sugar" },
      { amount: 2.5, unit: "tsps", item: "baking powder" },
      { amount: 1, unit: "tsp", item: "ground cinnamon" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 0.5, unit: "cup", item: "unsalted butter, frozen (grated with a cheese grater so scones keep their shape instead of spreading)" },
      { amount: 0.5, unit: "cup", item: "heavy cream (plus 2 tbsps for brushing scones)" },
      { amount: 1, unit: "", item: "large egg" },
      { amount: 2, unit: "tsps", item: "vanilla extract" },
      { amount: 1, unit: "cup", item: "fresh or frozen blueberries" },
      { amount: 4, unit: "tsps", item: "turbinado sugar (optional, for sprinkling)" },
      { amount: 1, unit: "cup", item: "powdered sugar (for vanilla glaze after baking)" },
      { amount: 4, unit: "tbsps", item: "milk (for vanilla glaze after baking)" },
      { amount: 0.25, unit: "tsp", item: "vanilla (for vanilla glaze after baking)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Grate Butter & Mix Dough: Grate frozen butter on a cheese grater, whisk flour, sugar, baking powder, cinnamon, and salt in a large bowl, cut in the grated butter with a pastry cutter or fork, and mix in heavy cream, egg, vanilla extract, and blueberries.",
      "Shape & Prep Pan: Turn dough onto a counter, shape into a ball with floured hands (adding a little flour if sticky), press onto parchment paper into an 8-inch disk, cut into wedges, place 1–2 inches apart on a parchment-lined or sprayed baking sheet, brush with remaining heavy cream, and sprinkle with coarse/turbinado sugar.",
      "Bake & Glaze: Bake at 400°F for about 25 minutes, cool for a few minutes, whisk powdered sugar, milk, and vanilla into a glaze, and drizzle over the scones with a sprinkle of coarse sugar."
    ], // Ends steps
    funFact: "Scones are a classic British and Irish tea-time staple traditionally leavened with baking powder and made with wheat or oatmeal." // Fun fact
  }, // Ends Blueberry Scones

  { // Recipe 72: Desserts / Breakfast / Snacks / Banana Bread
    id: "banana-bread", // Unique URL slug (#recipe=banana-bread)
    title: "Banana Bread", // Recipe title
    categories: ["desserts", "breakfast", "snacks"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Breakfast", "#Snacks", "#BananaBread", "#American"], // Tag pills
    prepTime: "15 min", // Prep time
    cookTime: "1 hr", // Cook time (60 min at 350°F / 175°C)
    totalTime: "1 hr 15 min", // Total time
    servingsLabel: "12 Slices", // Display servings label
    calories: "102 kcal", // Calories per serving
    cuisine: "American", // Cuisine type
    difficulty: "Easy", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "", // No YouTube video for this recipe
    baseServings: 12, // Default serving count for ingredient scaling
    image: "assets/bannana-bread.webp", // Update to match your assets/ image filename
    summary: "Moist, classic walnut banana bread made with ripe mashed bananas and sour cream, topped with extra walnuts and turbinado sugar before baking.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "stick", item: "unsalted butter" },
      { amount: 1, unit: "cup", item: "white sugar" },
      { amount: 2, unit: "", item: "eggs, room temperature" },
      { amount: 2, unit: "tsps", item: "vanilla extract" },
      { amount: 1.5, unit: "cups", item: "all-purpose flour" },
      { amount: 1, unit: "tsp", item: "baking soda" },
      { amount: 0.5, unit: "tsp", item: "salt" },
      { amount: 3, unit: "bananas", item: "ripe bananas with dark spots (3 large or 4 medium)" },
      { amount: 0.5, unit: "cup", item: "sour cream" },
      { amount: 1, unit: "cup", item: "chopped walnuts (plus extra for sprinkling on top before baking)" },
      { amount: 2, unit: "tsps", item: "turbinado sugar (for sprinkling on top)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Prep & Mash Bananas: Preheat oven to 350°F (175°C), grease a 9×5-inch non-stick loaf pan, and mash peeled ripe bananas inside a gallon zip-top bag until smooth.",
      "Mix Batter: Cream butter, sugar, eggs, and vanilla extract in a large bowl, stir in mashed bananas, whisk flour, baking soda, and salt in a smaller bowl and fold into the wet mixture, then mix in sour cream and fold in chopped walnuts.",
      "Bake & Cool: Pour batter into the greased loaf pan (sprinkle top with extra walnuts and turbinado sugar), bake for 60 minutes until a toothpick inserted in the center comes out clean, cool in the pan for a few minutes (covering loosely with foil helps lock in moisture), and transfer to a wire rack to cool completely before slicing."
    ], // Ends steps
    funFact: "Banana bread surged in popularity across the United States in the 1930s as baking soda and baking powder became kitchen staples and home bakers looked for ways to use overripe bananas." // Fun fact
  }, // Ends Banana Bread

  { // Recipe 73: Desserts / Rustic Apple Tart
    id: "rustic-apple-tart", // Unique URL slug (#recipe=rustic-apple-tart)
    title: "Rustic Apple Tart", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#AppleTart", "#Apples", "#American"], // Tag pills
    prepTime: "10 min", // Prep time (plus at least 30 min dough chill)
    cookTime: "20 min", // Cook time (35–40 min at 375°F / 190°C listed in instructions)
    totalTime: "35 min", // Total time
    servingsLabel: "8 Slices", // Display servings label
    calories: "200 kcal", // Calories per serving
    cuisine: "American", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "", // No YouTube video for this recipe
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/rustic-apple-tart.webp", // Update to match your assets/ image filename
    summary: "Free-form rustic tart with a flaky all-butter crust filled with cinnamon-spiced sliced apples, brushed with egg wash and turbinado sugar, and glazed warm with apricot jelly.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1.5, unit: "cups", item: "all-purpose flour, spooned and leveled (for crust)" },
      { amount: 0.5, unit: "tsp", item: "salt (for crust)" },
      { amount: 2, unit: "tbsps", item: "granulated sugar (for crust)" },
      { amount: 12, unit: "tbsps", item: "very cold unsalted butter, cut into 1/2-inch pieces (1 1/2 sticks, for crust)" },
      { amount: 0.25, unit: "cup", item: "very cold water (for crust)" },
      { amount: 1.75, unit: "lbs", item: "baking apples, peeled, cored, and sliced (about 3 large apples)" },
      { amount: 0.33, unit: "cup", item: "sugar (for filling)" },
      { amount: 1, unit: "tsp", item: "vanilla extract (for filling)" },
      { amount: 2, unit: "tsps", item: "cinnamon (for filling)" },
      { amount: 2, unit: "tsps", item: "cold unsalted butter, cut into small cubes (for dotting filling)" },
      { amount: 0.125, unit: "tsp", item: "salt (about a pinch, for filling)" },
      { amount: 2, unit: "tsps", item: "cornstarch (for filling)" },
      { amount: 2, unit: "tsps", item: "lemon juice (for filling)" },
      { amount: 0.25, unit: "cup", item: "raw turbinado sugar (optional, for sprinkling crust edge)" },
      { amount: 1, unit: "", item: "egg, beaten (for egg wash before baking)" },
      { amount: 1, unit: "serving", item: "apricot jelly thinned with 1 tsp water (warmed for glazing after baking)" },
      { amount: 1, unit: "serving", item: "powdered sugar (optional, for dusting before serving)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Make & Chill Crust: Whisk flour, salt, and granulated sugar in a mixing bowl, cut in cold cubed butter until coarse crumbs form, add ice-cold water 1 spoon at a time until dough holds together when pinched without overmixing, gently shape into a ball, flatten into a wrapped disc, and chill at least 30 minutes (up to 24 hours).",
      "Prep Filling & Roll Dough: Preheat oven to 375°F (190°C), toss peeled, cored, and sliced apples with sugar, cinnamon, lemon juice, vanilla, cornstarch, and pinch of salt, and roll chilled dough directly on parchment paper on a baking sheet into a 12-inch circle.",
      "Assemble & Bake: Arrange apples over the center of the dough (dotting with small cold butter cubes if desired), fold/leave exposed crust edges, brush edges with beaten egg wash, sprinkle with optional raw turbinado sugar, and bake at 375°F (190°C) for 35–40 minutes until golden and tender.",
      "Glaze & Serve: Microwave apricot jelly with 1 tsp water for 30 seconds, brush over the hot tart immediately out of the oven for a glossy finish, and lightly dust with powdered sugar before serving if desired."
    ], // Ends steps
    funFact: "The word 'tart' comes from the French 'tarte'—originally referring to either a pie or open-topped pastry—with medieval European roots dating back to at least 1550." // Fun fact
  }, // Ends Rustic Apple Tart

  { // Recipe 74: Desserts / Choco Flan
    id: "choco-flan", // Unique URL slug (#recipe=choco-flan)
    title: "Choco Flan", // Recipe title
    categories: ["desserts"], // Category slugs (seasonal, vegetarian, desserts, lunch, dinner, breakfast, snacks, healthy)
    tags: ["#Desserts", "#Chocoflan", "#ImpossibleCake", "#Flan", "#Mexican"], // Tag pills
    prepTime: "20 min", // Prep time
    cookTime: "1 hr 30 min", // Cook time (1.5 hr at 350°F in a water bath)
    totalTime: "4 hr 50 min", // Total time (includes 3 hr cooling time)
    servingsLabel: "8 Servings", // Display servings label
    calories: "", // Calories not specified in source
    cuisine: "Mexican", // Cuisine type
    difficulty: "Medium", // Difficulty ("Easy", "Medium", or "Hard")
    videoId: "", // No YouTube video for this recipe
    baseServings: 8, // Default serving count for ingredient scaling
    image: "assets/choco-flan.webp", // Update to match your assets/ image filename
    summary: "Mexico's famous 'Impossible Cake'—rich chocolate cake and creamy cream-cheese flan layered in a Bundt pan over caramel sauce that magically swap places while baking in a water bath.", // Short summary
    ingredients: [ // Scalable ingredient list
      { amount: 1, unit: "box", item: "chocolate cake mix" },
      { amount: 1, unit: "cup", item: "water (for cake)" },
      { amount: 0.5, unit: "cup", item: "vegetable oil (for cake)" },
      { amount: 3, unit: "", item: "eggs (for cake)" },
      { amount: 4, unit: "oz", item: "cream cheese (for flan)" },
      { amount: 4, unit: "", item: "eggs (for flan)" },
      { amount: 1, unit: "can", item: "sweetened condensed milk (for flan)" },
      { amount: 1, unit: "can", item: "evaporated milk (for flan)" },
      { amount: 1, unit: "tsp", item: "vanilla extract (for flan)" },
      { amount: 1, unit: "cup", item: "caramel sauce (1/2 cup for the bottom of the pan before baking + 1/2 cup for drizzling before serving)" }
    ], // Ends ingredients
    steps: [ // Short, clear cooking steps
      "Blend Flan & Mix Cake: Blend cream cheese, 4 eggs, sweetened condensed milk, evaporated milk, and vanilla extract until smooth; in a separate bowl, mix chocolate cake mix, water, vegetable oil, and 3 eggs until smooth.",
      "Layer in Bundt Pan: Spray a Bundt cake pan with non-stick baking spray, pour 1/2 cup caramel sauce into the bottom, set the Bundt pan in a water bath reaching halfway up the pan, pour in the chocolate cake batter first, and slowly pour the flan mixture on top.",
      "Bake in Water Bath: Cover tightly with aluminum foil and bake at 350°F for 1 hour 30 minutes.",
      "Cool Completely & Serve: Let cool completely for at least 3 hours or overnight, loosen edges gently with a knife and tap the mold before unmolding onto a platter, and drizzle with the remaining 1/2 cup caramel sauce before serving (store leftovers refrigerated)."
    ], // Ends steps
    funFact: "Originating in Mexico, Chocoflan is nicknamed the 'Impossible Cake' because two liquid batters poured into the same pan naturally separate and swap layers in the oven—combining creamy custard flan with chocolate rooted in Mesoamerican cacao history." // Fun fact
  }, // Ends Choco Flan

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