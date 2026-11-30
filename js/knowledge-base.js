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


// OPTIMIZATION ADDITION
// Cache each article's element, searchable text, and category
const articleData = articles.map(function (article) {
    return {
        element: article,
        searchText: article.textContent.toLowerCase(),
        category: article.dataset.category
    };
}) 

// OPTIMIZATION ADDITION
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

    // OPTIMIZATION ADDITION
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


        // OPTIMIZATION ADDITION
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
        resultCount.textContent =
            visibleCount + (visibleCount === 1
                ? " article found."
                : " articles found.");
    }

    // Show a message when no articles match.
    if (noResultsMessage !== null) {
        noResultsMessage.hidden = visibleCount !== 0;
    }
}

// Prevent the form from reloading the page when Search is clicked.
if (searchForm !== null) {
    searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        filterArticles();
    });
}

// Clear the search text and restore all articles.
if (clearSearchButton !== null) {
    clearSearchButton.addEventListener("click", function () {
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
