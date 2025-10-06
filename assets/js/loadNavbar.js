document.addEventListener("DOMContentLoaded", function() {
    const navbarContainer = document.getElementById('navbarContainer');
    if (navbarContainer) {
        fetch('navbar.html')
            .then(response => response.text())
            .then(data => {
                navbarContainer.innerHTML = data;
                // After injecting HTML, initialize any JavaScript components here, e.g., dropdowns
            })
            .catch(error => console.error('Error loading the navbar:', error));
    }
});
