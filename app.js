// ------------------ Recipe data ------------------
const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 25,
        difficulty: "easy",
        description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
        category: "pasta"
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        time: 45,
        difficulty: "medium",
        description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
        category: "curry"
    },
    {
        id: 3,
        title: "Homemade Croissants",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience but deliver amazing results.",
        category: "baking"
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
        category: "salad"
    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
        category: "meat"
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        time: 20,
        difficulty: "easy",
        description: "Colorful mixed vegetables cooked quickly in a savory sauce.",
        category: "vegetarian"
    },
    {
        id: 7,
        title: "Pad Thai",
        time: 30,
        difficulty: "medium",
        description: "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.",
        category: "noodles"
    },
    {
        id: 8,
        title: "Margherita Pizza",
        time: 60,
        difficulty: "medium",
        description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
        category: "pizza"
    }
];

// ------------------ DOM Selection ------------------
const recipeContainer = document.querySelector('#recipe-container');

// NEW: Select filter and sort buttons (Added)
const filterButtons = document.querySelectorAll('.filters button');
const sortButtons = document.querySelectorAll('.sorts button');

// ------------------ Create Recipe Card ------------------
const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span> ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">
                    ${recipe.difficulty}
                </span>
            </div>
            <p>${recipe.description}</p>
        </div>
    `;
};

// ------------------ Render Recipes ------------------
const renderRecipes = (recipesToRender) => {
    const allCardsHTML = recipesToRender
        .map(createRecipeCard)
        .join('');
    recipeContainer.innerHTML = allCardsHTML;
};

// ------------------ Filter & Sort Logic ------------------

// Keep track of current filter & sort
let currentFilter = 'all';
let currentSort = 'none';

// Function to apply filter & sort
const updateRecipes = () => {
    let filtered = [...recipes];

    // Filter
    if (currentFilter !== 'all') {
        if(currentFilter === 'quick'){
            filtered = filtered.filter(r => r.time <= 30);
        } else {
            filtered = filtered.filter(r => r.difficulty === currentFilter);
        }
    }

    // Sort
    if (currentSort === 'name') {
        filtered.sort((a,b) => a.title.localeCompare(b.title));
    } else if (currentSort === 'time') {
        filtered.sort((a,b) => a.time - b.time);
    }

    renderRecipes(filtered);
};

// ------------------ Event Listeners ------------------

// Filter buttons
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active')); // remove active from all
        btn.classList.add('active'); // mark clicked as active
        currentFilter = btn.dataset.filter;
        updateRecipes();
    });
});

// Sort buttons
sortButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        sortButtons.forEach(b => b.classList.remove('active')); // remove active from all
        btn.classList.add('active'); // mark clicked as active
        currentSort = btn.dataset.sort;
        updateRecipes();
    });
});

// ------------------ Initialize App ------------------
renderRecipes(recipes);  // initial render
