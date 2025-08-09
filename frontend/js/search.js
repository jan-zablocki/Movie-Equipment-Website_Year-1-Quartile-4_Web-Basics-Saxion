const searchForm = document.getElementById('search-form');
const inputBox = document.getElementById('inputBox');

searchForm.addEventListener('submit',event => {
    event.preventDefault();

    const searchQuery = inputBox.value.trim();

    if (searchQuery !== '') {
        window.location.href = 'index.html?search=' + encodeURIComponent(searchQuery);
    }
});

