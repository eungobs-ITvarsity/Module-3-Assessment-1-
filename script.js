// Recipe data
const recipes = [
    {
        id: 1,
        title: "Creamy Cajun Pasta",
        image: "https://i.pinimg.com/736x/8f/c6/3e/8fc63ecde415fc7e8119ee2b46c07be9.jpg",
        time: "30 min",
        servings: "4 people",
        difficulty: "Medium",
        category: "pasta",
        description: "Spicy and creamy pasta dish with Cajun seasonings",
        tags: ["Spicy", "Creamy", "Quick"],
        ingredients: [
            "1 lb penne pasta",
            "2 chicken breasts, sliced",
            "2 tbsp Cajun seasoning",
            "1 cup heavy cream",
            "1/2 cup parmesan cheese",
            "2 cloves garlic, minced",
            "1 bell pepper, sliced",
            "2 tbsp olive oil",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Cook pasta according to package directions. Drain and set aside.",
            "Season chicken with Cajun seasoning, salt, and pepper.",
            "Heat olive oil in a large skillet over medium-high heat.",
            "Cook chicken until golden brown and cooked through, about 6-8 minutes.",
            "Add garlic and bell pepper, cook for 2-3 minutes.",
            "Pour in heavy cream and bring to a simmer.",
            "Add parmesan cheese and stir until melted.",
            "Toss in cooked pasta and mix well.",
            "Serve immediately with extra parmesan if desired."
        ]
    },
    {
        id: 2,
        title: "Flame Grilled Chicken with Chips and Rice",
        image: "https://i.pinimg.com/736x/cd/62/74/cd627422d8d006152ba9aa66dcc2c44d.jpg",
        time: "45 min",
        servings: "3 people",
        difficulty: "Easy",
        category: "chicken",
        description: "Perfectly grilled chicken served with crispy chips and fluffy rice",
        tags: ["Grilled", "Comfort Food", "Complete Meal"],
        ingredients: [
            "3 chicken breasts",
            "2 cups jasmine rice",
            "4 large potatoes",
            "2 tbsp olive oil",
            "1 tsp paprika",
            "1 tsp garlic powder",
            "1 tsp onion powder",
            "Salt and black pepper",
            "Fresh herbs for garnish"
        ],
        instructions: [
            "Preheat grill to medium-high heat.",
            "Season chicken with paprika, garlic powder, onion powder, salt, and pepper.",
            "Cut potatoes into chip-sized pieces and toss with olive oil and salt.",
            "Cook rice according to package instructions.",
            "Grill chicken for 6-7 minutes per side until cooked through.",
            "Fry potato chips until golden and crispy.",
            "Let chicken rest for 5 minutes before slicing.",
            "Serve chicken with rice and chips.",
            "Garnish with fresh herbs and enjoy!"
        ]
    },
    {
        id: 3,
        title: "Grilled Chicken Breast with Green Peas and Salad",
        image: "https://i.pinimg.com/736x/09/5f/4d/095f4d56fb94ecb7e389b604d0cacfd6.jpg",
        time: "25 min",
        servings: "2 people",
        difficulty: "Easy",
        category: "healthy",
        description: "Healthy grilled chicken with fresh vegetables and green peas",
        tags: ["Healthy", "Low Carb", "Protein Rich"],
        ingredients: [
            "2 chicken breasts",
            "1 cup green peas",
            "4 cups mixed salad greens",
            "1 cucumber, sliced",
            "2 tomatoes, diced",
            "2 tbsp olive oil",
            "1 lemon, juiced",
            "1 tsp dried herbs",
            "Salt and pepper to taste",
            "Your favorite sauce for serving"
        ],
        instructions: [
            "Season chicken breasts with herbs, salt, and pepper.",
            "Heat 1 tbsp olive oil in a grill pan over medium heat.",
            "Grill chicken for 6-8 minutes per side until cooked through.",
            "Steam or boil green peas until tender, about 4-5 minutes.",
            "Prepare salad with mixed greens, cucumber, and tomatoes.",
            "Make dressing with remaining olive oil and lemon juice.",
            "Let chicken rest for 3 minutes, then slice.",
            "Serve chicken with peas and salad on the side.",
            "Drizzle with your favorite sauce and enjoy!"
        ]
    },
    // Breakfast recipes
    {
        id: 4,
        title: "Full English Breakfast",
        image: "https://i.pinimg.com/1200x/d5/9a/bd/d59abd704a27f12d4aeda7373a90583d.jpg",
        time: "35 min",
        servings: "2 people",
        difficulty: "Medium",
        category: "breakfast",
        description: "A popular breakfast from Ireland, Britain or England with toast, homemade baked beans, tomatoes, mushrooms, sausages & eggs",
        tags: ["Traditional", "Hearty", "British"],
        ingredients: [
            "4 slices thick bread",
            "4 pork sausages",
            "4 eggs",
            "4 rashers bacon",
            "200g mushrooms, sliced",
            "2 large tomatoes, halved",
            "1 can baked beans",
            "2 tbsp vegetable oil",
            "Butter for frying",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Heat oil in a large frying pan over medium heat.",
            "Add sausages and cook for 12-15 minutes, turning occasionally.",
            "Add bacon to the pan and cook for 3-4 minutes each side.",
            "In another pan, fry mushrooms until golden brown.",
            "Grill tomato halves cut-side up for 5-6 minutes.",
            "Heat baked beans in a small saucepan.",
            "Fry eggs to your liking in butter.",
            "Toast bread slices until golden.",
            "Arrange everything on plates and serve immediately."
        ]
    },
    {
        id: 5,
        title: "Scrambled Egg Power Plate with Beef Sausage & Avocado",
        image: "https://i.pinimg.com/1200x/53/b0/d3/53b0d3b98354e2a025c151b4dcc5096d.jpg",
        time: "15 min",
        servings: "2 people",
        difficulty: "Easy",
        category: "breakfast",
        description: "Protein-packed breakfast with fluffy scrambled eggs, beef sausages, and creamy avocado",
        tags: ["Protein Rich", "Quick", "Healthy"],
        ingredients: [
            "6 large eggs",
            "4 beef sausages",
            "1 ripe avocado, sliced",
            "1 cup cherry tomatoes",
            "3 tbsp butter",
            "2 tbsp cream or milk",
            "Salt and pepper to taste",
            "Fresh chives for garnish"
        ],
        instructions: [
            "Heat a non-stick pan and cook beef sausages until golden brown.",
            "Remove sausages and set aside, keep warm.",
            "Crack eggs into a bowl, add cream, salt and pepper.",
            "Whisk eggs until well combined.",
            "Add butter to the pan and melt over low heat.",
            "Pour in eggs and gently scramble until fluffy.",
            "Slice avocado and arrange on plates.",
            "Add scrambled eggs, sausages, and cherry tomatoes.",
            "Garnish with fresh chives and serve immediately."
        ]
    },
    {
        id: 6,
        title: "Avocado Sweet Corn Half-Done Egg Bowl",
        image: "https://i.pinimg.com/736x/14/c1/ea/14c1ea005dc498e060875ddd5334c88a.jpg",
        time: "12 min",
        servings: "1 person",
        difficulty: "Easy",
        category: "breakfast",
        description: "Nutritious breakfast bowl with creamy avocado, sweet corn, and perfectly cooked half-done egg",
        tags: ["Healthy", "Quick", "Nutritious"],
        ingredients: [
            "1 ripe avocado",
            "1/2 cup sweet corn kernels",
            "1 large egg",
            "2 slices whole grain bread",
            "1 tsp olive oil",
            "Salt and pepper to taste",
            "Red pepper flakes (optional)",
            "Fresh herbs for garnish"
        ],
        instructions: [
            "Toast bread slices until golden brown.",
            "Bring water to boil and carefully add egg.",
            "Cook egg for 6-7 minutes for half-done consistency.",
            "Heat corn kernels in a small pan with olive oil.",
            "Mash avocado with salt and pepper.",
            "Spread avocado on toast.",
            "Top with warm corn kernels.",
            "Carefully peel and halve the soft-boiled egg.",
            "Place egg on top, season and garnish with herbs."
        ]
    },
    {
        id: 7,
        title: "Yogurt Muesli Berry Bowl",
        image: "https://i.pinimg.com/736x/46/cd/19/46cd19535f3afd8af41b2485da8b8a91.jpg",
        time: "5 min",
        servings: "1 person",
        difficulty: "Easy",
        category: "breakfast",
        description: "Healthy breakfast bowl with yogurt, muesli, fresh berries, strawberries, and banana",
        tags: ["Healthy", "Quick", "Fresh"],
        ingredients: [
            "1 cup Greek yogurt",
            "1/2 cup muesli",
            "1/2 cup mixed berries",
            "3-4 strawberries, sliced",
            "1 banana, sliced",
            "2 tbsp honey",
            "1 tbsp chopped nuts",
            "Mint leaves for garnish"
        ],
        instructions: [
            "Place Greek yogurt in a serving bowl.",
            "Sprinkle muesli over the yogurt.",
            "Arrange sliced strawberries and banana on top.",
            "Add mixed berries around the bowl.",
            "Drizzle with honey.",
            "Sprinkle chopped nuts over everything.",
            "Garnish with fresh mint leaves.",
            "Serve immediately for best texture."
        ]
    },
    // Dessert recipes
    {
        id: 8,
        title: "Red Velvet Strawberry Cheesecake",
        image: "https://i.pinimg.com/1200x/1e/92/70/1e92708d4c30a0c225cd6e2a8d6aac8b.jpg",
        time: "4 hours",
        servings: "8 people",
        difficulty: "Hard",
        category: "desserts",
        description: "Luxurious red velvet cake base with creamy cheesecake layer and fresh strawberries",
        tags: ["Elegant", "Special Occasion", "Creamy"],
        ingredients: [
            "1½ cups all-purpose flour",
            "1 cup granulated sugar",
            "1 tsp baking powder",
            "1 tsp baking soda",
            "½ tsp salt",
            "1 tbsp cocoa powder",
            "1 cup vegetable oil",
            "1 cup buttermilk",
            "2 large eggs",
            "24oz cream cheese, softened",
            "1 cup powdered sugar",
            "2 cups heavy cream",
            "Fresh strawberries for topping"
        ],
        instructions: [
            "Preheat oven to 350°F. Grease and flour cake pan.",
            "Mix dry ingredients in a large bowl.",
            "Combine wet ingredients in another bowl.",
            "Mix wet and dry ingredients until smooth.",
            "Pour into prepared pan and bake 25-30 minutes.",
            "Cool completely before removing from pan.",
            "Beat cream cheese until smooth, add powdered sugar.",
            "Whip cream and fold into cream cheese mixture.",
            "Layer cheesecake mixture over cooled cake.",
            "Chill for at least 3 hours before serving with strawberries."
        ]
    },
    {
        id: 9,
        title: "Mango Tango Shake",
        image: "https://i.pinimg.com/736x/9d/9d/95/9d9d9506ab667ffecca34ed43e25f327.jpg",
        time: "5 min",
        servings: "2 people",
        difficulty: "Easy",
        category: "desserts",
        description: "Refreshing and tropical mango shake perfect for hot summer days",
        tags: ["Refreshing", "Tropical", "Cold"],
        ingredients: [
            "2 large ripe mangoes, peeled and diced",
            "1 cup vanilla ice cream",
            "1/2 cup whole milk",
            "2 tbsp honey",
            "1/4 tsp cardamom powder",
            "Ice cubes as needed",
            "Whipped cream for topping",
            "Mint leaves for garnish"
        ],
        instructions: [
            "Add diced mangoes to blender.",
            "Add vanilla ice cream and milk.",
            "Add honey and cardamom powder.",
            "Blend until smooth and creamy.",
            "Add ice cubes if you want it colder.",
            "Blend again until well mixed.",
            "Pour into tall glasses.",
            "Top with whipped cream and garnish with mint."
        ]
    },
    {
        id: 10,
        title: "Ferrero Rocher Fantasy Trifle",
        image: "https://i.pinimg.com/736x/60/7f/a0/607fa0653e766490b6d7813a5d7a678d.jpg",
        time: "2 hours",
        servings: "6 people",
        difficulty: "Medium",
        category: "desserts",
        description: "Luxurious trifle with layers of chocolate cake, Nutella cream, and Ferrero Rocher chocolates",
        tags: ["Luxurious", "Chocolate", "Layered"],
        ingredients: [
            "1 box chocolate cake mix",
            "1½ cups Nutella",
            "4 cups heavy cream, chilled",
            "½ cup powdered sugar",
            "1 tsp vanilla extract",
            "8 Ferrero Rocher chocolates, halved",
            "½ cup toasted hazelnuts, chopped",
            "1 cup chocolate ganache",
            "Chocolate shavings for garnish"
        ],
        instructions: [
            "Bake chocolate cake according to package instructions and cool completely.",
            "Crumble cake into small pieces.",
            "Whip 2 cups cream with Nutella until fluffy.",
            "Whip remaining cream with powdered sugar and vanilla.",
            "Layer crumbled cake in trifle dish.",
            "Add Nutella cream layer, then whipped cream.",
            "Add halved Ferrero Rocher and chopped hazelnuts.",
            "Repeat layers until dish is full.",
            "Top with chocolate ganache and shavings, chill for 2 hours."
        ]
    },
    {
        id: 11,
        title: "Rich Chocolate Ice Cream",
        image: "https://i.pinimg.com/736x/1a/7f/30/1a7f301a77551580495109372810d18a.jpg",
        time: "6 hours",
        servings: "4 people",
        difficulty: "Medium",
        category: "desserts",
        description: "Creamy, rich homemade chocolate ice cream that's perfect for any occasion",
        tags: ["Creamy", "Rich", "Homemade"],
        ingredients: [
            "2 cups heavy cream",
            "1 cup whole milk",
            "3/4 cup granulated sugar",
            "6 large egg yolks",
            "1/2 cup unsweetened cocoa powder",
            "4 oz dark chocolate, melted",
            "1 tsp vanilla extract",
            "Pinch of salt"
        ],
        instructions: [
            "Heat milk and cream in a saucepan until steaming.",
            "Whisk egg yolks and sugar until pale.",
            "Slowly add hot milk mixture to egg yolks, whisking constantly.",
            "Return mixture to pan and cook until it coats the back of a spoon.",
            "Whisk in cocoa powder and melted chocolate.",
            "Add vanilla and salt, mix well.",
            "Strain mixture and chill completely.",
            "Churn in ice cream maker according to manufacturer's instructions.",
            "Freeze for at least 4 hours before serving."
        ]
    },
    // Other meals
    {
        id: 12,
        title: "Authentic German Frikadellen",
        image: "https://i.pinimg.com/1200x/07/01/08/07010853b619fa6cfd3a543ae083c688.jpg",
        time: "40 min",
        servings: "4 people",
        difficulty: "Medium",
        category: "other",
        description: "Traditional German hamburgers with seasoned ground meat, perfect for a hearty meal",
        tags: ["Traditional", "German", "Hearty"],
        ingredients: [
            "1 lb ground beef",
            "1/2 lb ground pork",
            "1 large onion, finely chopped",
            "2 bread rolls, soaked in milk",
            "2 eggs",
                        "2 tsp German mustard",
            "1 tsp marjoram",
            "Salt and pepper to taste",
            "2 tbsp vegetable oil",
            "Fresh parsley for garnish"
        ],
        instructions: [
            "Soak bread rolls in milk, then squeeze out excess liquid.",
            "Sauté onions until translucent and cool.",
            "Mix ground beef, pork, soaked bread, and cooled onions.",
            "Add eggs, mustard, marjoram, salt, and pepper.",
            "Mix thoroughly and form into oval patties.",
            "Heat oil in a large skillet over medium heat.",
            "Cook frikadellen for 4-5 minutes per side until golden.",
            "Reduce heat and cook through, about 10 more minutes.",
            "Garnish with fresh parsley and serve with potatoes or bread."
        ]
    },
    {
        id: 13,
        title: "Herb-Crusted Lamb Chops with Garlic Mashed Potatoes",
        image: "https://i.pinimg.com/736x/32/82/4a/32824aa81ae4872261f65ab376ccd016.jpg",
        time: "50 min",
        servings: "4 people",
        difficulty: "Hard",
        category: "other",
        description: "Tender lamb chops with herbs, served over garlic mashed potatoes with red wine reduction",
        tags: ["Elegant", "Gourmet", "Special Occasion"],
        ingredients: [
            "8 lamb chops",
            "2 lbs potatoes, peeled",
            "4 cloves garlic, minced",
            "1/2 cup heavy cream",
            "4 tbsp butter",
            "2 tbsp fresh rosemary, chopped",
            "2 tbsp fresh thyme",
            "1 cup red wine",
            "2 tbsp olive oil",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Boil potatoes until tender, about 20 minutes.",
            "Season lamb chops with herbs, salt, and pepper.",
            "Heat olive oil in a large skillet over high heat.",
            "Sear lamb chops 3-4 minutes per side for medium-rare.",
            "Remove lamb and rest for 5 minutes.",
            "Deglaze pan with red wine, reduce by half.",
            "Mash potatoes with garlic, cream, and butter.",
            "Season mashed potatoes with salt and pepper.",
            "Serve lamb over mashed potatoes with wine reduction."
        ]
    },
    {
        id: 14,
        title: "Beef and Potato Casserole",
        image: "https://i.pinimg.com/1200x/64/fb/27/64fb2741fcbdbf663bf88542eb98b5ea.jpg",
        time: "1 hour",
        servings: "6 people",
        difficulty: "Medium",
        category: "other",
        description: "Hearty beef and potato casserole perfect for family dinners",
        tags: ["Comfort Food", "Hearty", "Family Meal"],
        ingredients: [
            "2 lbs beef chuck, cubed",
            "4 large potatoes, sliced",
            "2 onions, sliced",
            "2 cups beef broth",
            "1 cup shredded cheese",
            "2 tbsp flour",
            "3 tbsp olive oil",
            "1 tsp garlic powder",
            "Salt and pepper to taste",
            "Fresh herbs for garnish"
        ],
        instructions: [
            "Preheat oven to 375°F.",
            "Heat oil in a large skillet, brown beef cubes.",
            "Season beef with salt, pepper, and garlic powder.",
            "Layer half the potatoes in a greased baking dish.",
            "Add browned beef and onions.",
            "Top with remaining potatoes.",
            "Mix flour with beef broth until smooth.",
            "Pour broth mixture over casserole.",
            "Cover and bake for 45 minutes, then add cheese and bake 15 more minutes."
        ]
    },
    {
        id: 15,
        title: "Applebee's Zombie Drink",
        image: "https://i.pinimg.com/1200x/31/16/7b/31167bfad32977363d17c9831a067106.jpg",
        time: "10 min",
        servings: "1 serving",
        difficulty: "Easy",
        category: "drinks",
        description: "A tropical and colorful layered cocktail inspired by Applebee's famous Zombie drink",
        tags: ["Cocktail", "Tropical", "Party"],
        ingredients: [
            "1 oz light rum",
            "1 oz dark rum",
            "1 oz apricot brandy",
            "2 oz pineapple juice",
            "2 oz orange juice",
            "1/2 oz grenadine",
            "Pineapple wedge for garnish",
            "Maraschino cherry for garnish",
            "Ice cubes"
        ],
        instructions: [
            "Fill a tall glass with ice cubes.",
            "Pour grenadine slowly to the bottom of the glass.",
            "In a shaker, combine light rum, dark rum, and apricot brandy.",
            "Add pineapple juice and orange juice to shaker.",
            "Shake well with ice.",
            "Slowly pour the mixture over the back of a spoon to create layers.",
            "Garnish with pineapple wedge and cherry.",
            "Serve with a straw and enjoy responsibly."
        ]
    },
    {
        id: 16,
        title: "Refreshing Watermelon Slushie",
        image: "https://i.pinimg.com/1200x/5b/14/f3/5b14f3f0a66fbf431cfda0ed4221d557.jpg",
        time: "10 min",
        servings: "4 servings",
        difficulty: "Easy",
        category: "drinks",
        description: "This refreshing Watermelon Slushie Recipe is made with only 4 healthy ingredients! It's easy to make and perfect for a hot summer day. Vegan, Gluten free, Paleo",
        tags: ["Vegan", "Gluten-free", "Paleo", "Healthy"],
        ingredients: [
            "4 cups frozen watermelon cubes",
            "1 cup coconut water",
            "2 tbsp lime juice",
            "1-2 tbsp honey or maple syrup (optional)",
            "Fresh mint leaves for garnish",
            "Lime wedges for garnish"
        ],
        instructions: [
            "Cut watermelon into cubes and freeze for at least 2 hours.",
            "Add frozen watermelon cubes to a blender.",
            "Pour in coconut water and lime juice.",
            "Add sweetener if desired.",
            "Blend on high until smooth and slushy consistency.",
            "If too thick, add more coconut water.",
            "Pour into glasses immediately.",
            "Garnish with mint leaves and lime wedges."
        ]
    },
    {
        id: 17,
        title: "Tropical Pineapple Paradise",
        image: "https://i.pinimg.com/736x/20/82/81/208281238c686aee33bd4e9f93f4f349.jpg",
        time: "5 min",
        servings: "2 servings",
        difficulty: "Easy",
        category: "drinks",
        description: "A refreshing tropical pineapple drink perfect for summer days",
        tags: ["Tropical", "Refreshing", "Summer"],
        ingredients: [
            "2 cups fresh pineapple chunks",
            "1 cup coconut milk",
            "1/2 cup ice cubes",
            "2 tbsp sugar or honey",
            "1/4 tsp vanilla extract",
            "Pineapple slices for garnish",
            "Toasted coconut flakes (optional)"
        ],
        instructions: [
            "Add pineapple chunks to blender.",
            "Pour in coconut milk.",
            "Add sugar and vanilla extract.",
            "Add ice cubes.",
            "Blend until smooth and creamy.",
            "Taste and adjust sweetness if needed.",
            "Pour into glasses.",
            "Garnish with pineapple slices and coconut flakes."
        ]
    },
    {
        id: 18,
        title: "Detox Orange Juice for Weight Loss",
        image: "https://i.pinimg.com/736x/14/25/22/142522b8b7fd8b4fca80870e94c48362.jpg",
        time: "5 min",
        servings: "1 serving",
        difficulty: "Easy",
        category: "drinks",
        description: "Detox drink for rapid weight loss with fresh orange juice and metabolism-boosting ingredients",
        tags: ["Detox", "Healthy", "Weight Loss"],
        ingredients: [
            "2 large oranges, juiced",
            "1/2 lemon, juiced",
            "1 inch fresh ginger, grated",
            "1/2 tsp turmeric powder",
            "Pinch of cayenne pepper",
            "1 tbsp honey",
            "1/2 cup warm water",
            "Ice cubes (optional)"
        ],
        instructions: [
            "Juice the oranges and lemon into a glass.",
            "Grate fresh ginger and add to the juice.",
            "Add turmeric powder and cayenne pepper.",
            "Stir in honey until dissolved.",
            "Add warm water and mix well.",
            "Strain if you prefer no pulp.",
            "Add ice cubes if desired.",
            "Drink immediately on an empty stomach for best results."
        ]
    }
];

let currentCategory = 'all';
let searchQuery = '';

function renderRecipes() {
    const grid = document.getElementById('recipeGrid');
    const filteredRecipes = recipes.filter(recipe => {
        const matchesCategory = currentCategory === 'all' || recipe.category === currentCategory;
        const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            recipe.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    grid.innerHTML = filteredRecipes.map(recipe => `
        <div class="recipe-card" onclick="openModal(${recipe.id})">
            <img class="recipe-image" src="${recipe.image}" alt="${recipe.title}">
            <div class="recipe-info">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <span><i class="fas fa-clock"></i> ${recipe.time}</span>
                    <span><i class="fas fa-users"></i> ${recipe.servings}</span>
                </div>
                <p class="recipe-description">${recipe.description}</p>
                <div class="recipe-tags">
                    ${recipe.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <div class="recipe-actions">
                    <button class="btn btn-primary">
                        <i class="fas fa-eye"></i>
                        View Recipe
                    </button>
                    <button class="btn btn-outline">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function openModal(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return;

    document.getElementById('modalImage').src = recipe.image;
    document.getElementById('modalTitle').textContent = recipe.title;
    document.getElementById('modalTime').textContent = recipe.time;
    document.getElementById('modalServings').textContent = recipe.servings;
    document.getElementById('modalDifficulty').textContent = recipe.difficulty;

    const ingredientsList = document.getElementById('modalIngredients');
    ingredientsList.innerHTML = recipe.ingredients.map(ingredient => `
        <li>
            <input type="checkbox" class="ingredient-checkbox">
            ${ingredient}
        </li>
    `).join('');

    const instructionsList = document.getElementById('modalInstructions');
    instructionsList.innerHTML = recipe.instructions.map(instruction => `
        <li>${instruction}</li>
    `).join('');

    const modalImage = document.getElementById('modalImage');
    modalImage.onclick = () => openFullscreen(recipe.image);

    document.getElementById('recipeModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('recipeModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Fullscreen image functionality
function createFullscreenViewer() {
    const fullscreenDiv = document.createElement('div');
    fullscreenDiv.className = 'fullscreen-image';
    fullscreenDiv.id = 'fullscreenViewer';
    
    const closeBtn = document.createElement('span');
    closeBtn.className = 'fullscreen-close';
    closeBtn.innerHTML = '&times;';
    closeBtn.onclick = closeFullscreen;
    
    const img = document.createElement('img');
    img.id = 'fullscreenImg';
    
    fullscreenDiv.appendChild(closeBtn);
    fullscreenDiv.appendChild(img);
    fullscreenDiv.onclick = (e) => {
        if (e.target === fullscreenDiv) {
            closeFullscreen();
        }
    };
    
    document.body.appendChild(fullscreenDiv);
}

function openFullscreen(imageSrc) {
    const viewer = document.getElementById('fullscreenViewer');
    const img = document.getElementById('fullscreenImg');
    
    if (!viewer) {
        createFullscreenViewer();
        openFullscreen(imageSrc);
        return;
    }
    
    img.src = imageSrc;
    viewer.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeFullscreen() {
    const viewer = document.getElementById('fullscreenViewer');
    if (viewer) {
        viewer.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Event listeners
document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentCategory = tab.dataset.category;
        renderRecipes();
    });
});

document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderRecipes();
});

// Close modal when clicking outside
document.getElementById('recipeModal').addEventListener('click', (e) => {
    if (e.target.id === 'recipeModal') {
        closeModal();
    }
});

// Close fullscreen with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const fullscreenViewer = document.getElementById('fullscreenViewer');
        if (fullscreenViewer && fullscreenViewer.classList.contains('active')) {
            closeFullscreen();
        } else {
            closeModal();
        }
    }
});

// Initial render
renderRecipes();
