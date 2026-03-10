//script.js

const productsData = [
        {
            id: 1,
            name: "Whey Protein Isolate",
            category: "Protein",
            description: "Premium quality whey protein isolate for muscle growth",
            price: 49.99,
            originalPrice: 69.99,
            discount: 29,
            rating: 4.8,
            reviews: 1250,
            image: "https://images.unsplash.com/photo-1579722820308-d74e571900a9?w=500&h=500&fit=crop",
        },
        {
            id: 2,
            name: "Pre-Workout Explosion",
            category: "Pre-Workout",
            description: "High-energy pre-workout formula for intense training",
            price: 39.99,
            originalPrice: 54.99,
            discount: 27,
            rating: 4.6,
            reviews: 890,
            image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=500&h=500&fit=crop",
        },
        {
            id: 3,
            name: "Creatine Monohydrate",
            category: "Creatine",
            description: "Pure creatine monohydrate for strength and power",
            price: 24.99,
            originalPrice: 34.99,
            discount: 29,
            rating: 4.9,
            reviews: 2100,
            image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=500&h=500&fit=crop",
        },
        {
            id: 4,
            name: "BCAA Recovery",
            category: "BCAA",
            description: "Essential amino acids for muscle recovery",
            price: 34.99,
            originalPrice: 49.99,
            discount: 30,
            rating: 4.5,
            reviews: 650,
            image: "https://images.unsplash.com/photo-1605296867424-35fc25c9212a?w=500&h=500&fit=crop",
        },
        {
            id: 5,
            name: "Multivitamin Complete",
            category: "Vitamins",
            description: "Complete daily vitamin and mineral supplement",
            price: 29.99,
            originalPrice: 39.99,
            discount: 25,
            rating: 4.7,
            reviews: 1450,
            image: "https://images.unsplash.com/photo-1605296867424-35fc25c9212a?w=500&h=500&fit=crop",
            
          
        },
        {
            id: 6,
            name: "Thermogenic Fat Burner",
            category: "Fat Burner",
            description: "Advanced thermogenic formula for fat loss",
            price: 44.99,
            originalPrice: 64.99,
            discount: 31,
            rating: 4.4,
            reviews: 780,
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop",
        },
        {
            id: 7,
            name: "Plant Protein Blend",
            category: "Protein",
            description: "Vegan protein blend from pea and rice",
            price: 54.99,
            originalPrice: 74.99,
            discount: 27,
            rating: 4.6,
            reviews: 920,
            image: "https://images.unsplash.com/photo-1605296867424-35fc25c9212a?w=500&h=500&fit=crop",
        },
        {
            id: 8,
            name: "Mass Gainer Pro",
            category: "Protein",
            description: "High-calorie mass gainer for bulking",
            price: 59.99,
            originalPrice: 79.99,
            discount: 25,
            rating: 4.5,
            reviews: 560,
            image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=500&h=500&fit=crop", 
        },
        {
            id: 9,
            name: "Energy Booster",
            category: "Pre-Workout",
            description: "Natural energy boost without crash",
            price: 32.99,
            originalPrice: 44.99,
            discount: 27,
            rating: 4.3,
            reviews: 440,
            image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=500&h=500&fit=crop",
        },
        {
            id: 10,
            name: "Omega-3 Fish Oil",
            category: "Vitamins",
            description: "High-potency omega-3 fatty acids",
            price: 27.99,
            originalPrice: 37.99,
            discount: 26,
            rating: 4.8,
            reviews: 1680,
            image: "https://images.unsplash.com/photo-1605296867424-35fc25c9212a?w=500&h=500&fit=crop",
        },
        {
            id: 11,
            name: "Glutamine Pure",
            category: "BCAA",
            description: "L-Glutamine for recovery and immunity",
            price: 29.99,
            originalPrice: 39.99,
            discount: 25,
            rating: 4.6,
            reviews: 720,
            image: "https://images.unsplash.com/photo-1605296867424-35fc25c9212a?w=500&h=500&fit=crop",
        },
        {
            id: 12,
            name: "CLA Softgels",
            category: "Fat Burner",
            description: "Conjugated linoleic acid for body composition",
            price: 34.99,
            originalPrice: 49.99,
            discount: 30,
            rating: 4.2,
            reviews: 380,
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=500&fit=crop",
        },
        {
            id: 13,
            name: "Casein Protein",
            category: "Protein",
            description: "Slow-digesting protein for overnight recovery",
            price: 52.99,
            originalPrice: 69.99,
            discount: 24,
            rating: 4.7,
            reviews: 1050,
            image: "https://images.unsplash.com/photo-1605296867424-35fc25c9212a?w=500&h=500&fit=crop",
        },
        {
            id: 14,
            name: "Vitamin D3 + K2",
            category: "Vitamins",
            description: "Essential vitamin combo for bone health",
            price: 19.99,
            originalPrice: 27.99,
            discount: 29,
            rating: 4.9,
            reviews: 2340,
            image: "https://images.unsplash.com/photo-1605296867424-35fc25c9212a?w=500&h=500&fit=crop",
        },
        {
            id: 15,
            name: "Nitric Oxide Booster",
            category: "Pre-Workout",
            description: "Enhance blood flow and muscle pumps",
            price: 37.99,
            originalPrice: 52.99,
            discount: 28,
            rating: 4.4,
            reviews: 510,
            image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=500&h=500&fit=crop",
        }
    ];



let cart = JSON.parse(localStorage.getItem('nutritionxp_cart')) || [];

// Get Stars HTML
function getStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '★';
    }
    if (hasHalfStar) {
        stars += '★';
    }
    while (stars.length < 5) {
        stars += '☆';
    }
    
    return stars;
}


// Clear All Filters
function clearAllFilters() {
    // Clear category checkboxes
    document.querySelectorAll('.filter-option input[type="checkbox"]').forEach(cb => cb.checked = false);
    
    // Reset price range
    document.getElementById('minPrice').value = 0;
    document.getElementById('maxPrice').value = 5000;
    document.getElementById('rangeMin').value = 0;
    document.getElementById('rangeMax').value = 5000;
    updatePriceRange();
    
    // Reset rating
    document.getElementById('rating-all').checked = true;
    
    // Reset sort
    document.getElementById('sortDropdown').value = 'default';
    
    applyFilters();
}



// Update Price Range
function updatePriceRange() {
    const rangeMin = document.getElementById('rangeMin');
    const rangeMax = document.getElementById('rangeMax');
    const minPrice = document.getElementById('minPrice');
    const maxPrice = document.getElementById('maxPrice');
    const rangeProgress = document.getElementById('rangeProgress');
    
    let minVal = parseInt(rangeMin.value);
    let maxVal = parseInt(rangeMax.value);
    
    if (maxVal - minVal < 100) {
        if (event.target === rangeMin) {
            rangeMin.value = maxVal - 100;
            minVal = maxVal - 100;
        } else {
            rangeMax.value = minVal + 100;
            maxVal = minVal + 100;
        }
    }
    
    minPrice.value = minVal;
    maxPrice.value = maxVal;
    
    const percentMin = (minVal / 5000) * 100;
    const percentMax = (maxVal / 5000) * 100;
    rangeProgress.style.left = percentMin + '%';
    rangeProgress.style.width = (percentMax - percentMin) + '%';
    
    applyFilters();
}



