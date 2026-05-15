const EDAMAM_CONFIG = {
    ID: '39c1941a',
    KEY: '8b343f630ee1e27b6cda05500c06a104'
};

async function fetchFoodData(query) {
    const url = `https://api.edamam.com/api/food-database/v2/parser?app_id=${EDAMAM_CONFIG.ID}&app_key=${EDAMAM_CONFIG.KEY}&ingr=${encodeURIComponent(query)}&nutrition-type=logging`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.hints && data.hints.length > 0) {
            const food = data.hints[0].food;
            return {
                label: food.label,
                kcal: Math.round(food.nutrients.ENERC_KCAL),
                protein: Math.round(food.nutrients.PROCNT),
                fat: Math.round(food.nutrients.FAT),
                carb: Math.round(food.nutrients.CHOCDF)
            };
        }
        return null;
    } catch (error) {
        console.error("API Hatası:", error);
        return null;
    }
}