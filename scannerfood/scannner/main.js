const foodSearchInput = document.getElementById('foodSearch');
const searchBtn = document.getElementById('searchBtn');
const barcodeSearchInput = document.getElementById('barcodeSearch');
const barcodeBtn = document.getElementById('barcodeBtn');
const loadingEl = document.getElementById('loading');
const resultsEl = document.getElementById('results');
const errorEl = document.getElementById('error');
const toastContainer = document.getElementById('toast-container');

// API Functions
async function searchFoodByName(query) {
    const response = await fetch(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=5`);
    const data = await response.json();
    return data.products || [];
}

async function searchFoodByBarcode(barcode) {
    const response = await fetch(`https://world.openfoodfacts.org/api/v0/product/${barcode}.json`);
    const data = await response.json();
    return data.status === 1 ? [data.product] : [];
}

// UI Functions
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<p>${message}</p>`;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function showLoading() {
    loadingEl.classList.remove('hidden');
    resultsEl.classList.add('hidden');
    errorEl.classList.add('hidden');
}

function hideLoading() {
    loadingEl.classList.add('hidden');
}

function showError() {
    errorEl.classList.remove('hidden');
    resultsEl.classList.add('hidden');
}

function showResults() {
    resultsEl.classList.remove('hidden');
    errorEl.classList.add('hidden');
}

function getNutriScore(nutriScore) {
    if (!nutriScore) return null;
    
    const grade = nutriScore.toLowerCase();
    const gradeMap = {
        'a': { label: 'A', class: 'grade-a' },
        'b': { label: 'B', class: 'grade-b' },
        'c': { label: 'C', class: 'grade-c' },
        'd': { label: 'D', class: 'grade-d' },
        'e': { label: 'E', class: 'grade-e' }
    };
    
    return gradeMap[grade] || null;
}

function formatNutrientValue(value, unit = 'g') {
    if (value === undefined || value === null) return 'N/A';
    return `${parseFloat(value).toFixed(1)}${unit}`;
}

function createNutritionCard(product) {
    const nutriments = product.nutriments || {};
    const nutriScore = getNutriScore(product.nutriscore_grade);
    
    const card = document.createElement('div');
    card.className = 'nutrition-card';
    
    card.innerHTML = `
        <div class="nutrition-header">
            <h3>${product.product_name || 'Unknown Product'}</h3>
            ${nutriScore ? `<span class="nutri-score ${nutriScore.class}">Nutri-Score ${nutriScore.label}</span>` : ''}
        </div>
        
        <div class="nutrition-grid">
            <div class="nutrition-item calories">
                <div class="label">Calories</div>
                <div class="value">${formatNutrientValue(nutriments.energy_kcal_100g, ' kcal')}</div>
            </div>
            
            <div class="nutrition-item protein">
                <div class="label">Protein</div>
                <div class="value">${formatNutrientValue(nutriments.proteins_100g)}</div>
            </div>
            
            <div class="nutrition-item carbs">
                <div class="label">Carbohydrates</div>
                <div class="value">${formatNutrientValue(nutriments.carbohydrates_100g)}</div>
            </div>
            
            <div class="nutrition-item fat">
                <div class="label">Fat</div>
                <div class="value">${formatNutrientValue(nutriments.fat_100g)}</div>
            </div>
            
            <div class="nutrition-item">
                <div class="label">Fiber</div>
                <div class="value">${formatNutrientValue(nutriments.fiber_100g)}</div>
            </div>
            
            <div class="nutrition-item">
                <div class="label">Sugars</div>
                <div class="value">${formatNutrientValue(nutriments.sugars_100g)}</div>
            </div>
            
            <div class="nutrition-item">
                <div class="label">Salt</div>
                <div class="value">${formatNutrientValue(nutriments.salt_100g)}</div>
            </div>
            
            <div class="nutrition-item">
                <div class="label">Sodium</div>
                <div class="value">${formatNutrientValue(nutriments.sodium_100g, ' mg')}</div>
            </div>
        </div>
    `;
    
    return card;
}

function displayResults(products) {
    resultsEl.innerHTML = '';
    
    if (products.length === 0) {
        showError();
        return;
    }
    
    products.forEach(product => {
        const card = createNutritionCard(product);
        resultsEl.appendChild(card);
    });
    
    showResults();
}

// Search Functions
async function handleFoodSearch() {
    const query = foodSearchInput.value.trim();
    
    if (!query) {
        showToast('Please enter a food name', 'error');
        return;
    }
    
    try {
        showLoading();
        const products = await searchFoodByName(query);
        displayResults(products);
        
        if (products.length > 0) {
            showToast(`Found ${products.length} result(s) for "${query}"`);
        }
    } catch (error) {
        console.error('Search error:', error);
        showError();
        showToast('Search failed. Please try again.', 'error');
    } finally {
        hideLoading();
    }
}

async function handleBarcodeSearch() {
    const barcode = barcodeSearchInput.value.trim();
    
    if (!barcode) {
        showToast('Please enter a barcode', 'error');
        return;
    }
    
    try {
        showLoading();
        const products = await searchFoodByBarcode(barcode);
        displayResults(products);
        
        if (products.length > 0) {
            showToast(`Found product for barcode "${barcode}"`);
        }
    } catch (error) {
        console.error('Barcode search error:', error);
        showError();
        showToast('Barcode search failed. Please try again.', 'error');
    } finally {
        hideLoading();
    }
}

// Event Listeners
searchBtn.addEventListener('click', handleFoodSearch);
barcodeBtn.addEventListener('click', handleBarcodeSearch);

foodSearchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleFoodSearch();
    }
});

barcodeSearchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleBarcodeSearch();
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('NutriScan app initialized');
});