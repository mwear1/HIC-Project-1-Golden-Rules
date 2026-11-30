/*
    OPTIMIZATION CHANGES:
    Article information is cached when the page loads -> Reduces repeated DOM reads
*/


// Find the Knowledge Base search controls and article elements.
const searchForm = document.querySelector("#search-form");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const clearSearchButton = document.querySelector("#clear-search");
const resultCount = document.querySelector("#result-count");
const articlesContainer = document.querySelector("#articles");
const noResultsMessage = document.querySelector("#no-results");

// Get all articles displayed inside the articles container.
const articles = articlesContainer
    ? Array.from(articlesContainer.querySelectorAll(".article"))
    : [];


// OPTIMIZATION ADDITION:
// Cache each article's element, searchable text, and category
const articleData = articles.map(function (article) {
    return {
        element: article,
        searchText: article.textContent.toLowerCase(),
        category: article.dataset.category
    };
}) 

// OPTIMIZATION ADDITION:
// Stores total number of articles once instead of recalculating
const totalArticles = articleData.length;
// Store the debounce timer so previous scheduled search can be canceled while the user is typing
let searchTimer;


// Search articles by their text and the selected category.
function filterArticles() {
    // Convert the search text to lowercase for case-insensitive matching.
    const searchText = searchInput.value.trim().toLowerCase();

    // Read the selected category from the dropdown.
    const selectedCategory = categorySelect.value;

    // OPTIMIZATION ADDITION:
    // Split the search into seperate keywords, each keyword must match for an article to display
    const searchTerms = searchText.split(/\s+/).filter(Boolean);

    // Track how many articles match the current filters.
    let visibleCount = 0;

    // OPTIMIZATION CHANGE: Use the cached text and category instead of repeatedly retrieving the values 
    // Check each article against the search text and category.
    articleData.forEach(function (article) {

        // Check whether the article matches the selected category
        const matchesCategory =
            selectedCategory === "all" ||
            article.category === selectedCategory;


        // OPTIMIZATION ADDITION:
        // Checks all search keywords against the cached article text
        const matchesSearch = searchTerms.every(function (term) {
            return article.searchText.includes(term);
        });

        // Show the article only when it matches both filters.
        const shouldShow = matchesSearch && matchesCategory;

        article.element.hidden = !shouldShow;

        // Count articles that remain visible.
        if (shouldShow) {
            visibleCount++;
        }
    });

    // OPTIMIZATION CHANGE: Displays a clear message for both filtered and unfiltered results
    // Update the number of matching articles.
    if (resultCount !== null) {
        if (searchText === "" && selectedCategory === "all") {
            resultCount.textContent = "Showing all " + totalArticles + " articles.";
        } else {
            resultCount.textContent = "Showing " + visibleCount + " of " + totalArticles + " articles.";
        }
    }

    // Show a message when no articles match.
    if (noResultsMessage !== null) {
        noResultsMessage.hidden = visibleCount !== 0;
    }
}

// OPTIMIZATION ADDITION:
// Debounce the search input to reduce repeated filtering
// Filtering is scheduled after the user pauses typing for 180ms
function debounceSearch() {
    // Cancel the previous scheduled filter operations
    clearTimeout(searchTimer);

    // Schedule filtering after a short pause from the user
    searchTimer = setTimeout(function () {
        filterArticles();
    }, 180);
}

// OPTIMIZATION ADDITION:
// Search automatically when the user types
// Debounce function prevents filtering on every keystroke
if (searchInput !== null) {
    searchInput.addEventListener("input", debounceSearch);
}

// OPTIMIZATION ADDITION:
// Apply category filtering immediately when the category changes
if (categorySelect !== null) {
    categorySelect.addEventListener("change", function () {
        // Canceling any pending search operation
        clearTimeout(searchTimer);

        // Applying the filters immediately
        filterArticles();
    });
}


// Preserve the Search button and Enter-key funtionality
if (searchForm !== null) {
    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        clearTimeout(searchTimer);
        filterArticles();
    });
}

// Clear the search text and restore all articles.
if (clearSearchButton !== null) {
    clearSearchButton.addEventListener("click", function () {
        // OPTIMIZATION ADDITION:
        // Cancel any pending searches before resetting
        clearTimeout(searchTimer);

        searchInput.value = "";
        categorySelect.value = "all";

        // Refresh the results after clearing the filters.
        filterArticles();

        // Return the cursor to the search field.
        searchInput.focus();
    });
}

// Display the initial article count when the page first loads.
filterArticles();
