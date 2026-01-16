(() => {

    const filters = document.querySelectorAll('.filter-item');
    const defaultContent = document.getElementById('default-content');
    const categoryView = document.getElementById('category-view');

    // Filters
    filters.forEach(item => {
        item.addEventListener('click', () => {
            filters.forEach(f => f.classList.remove('active'));
            item.classList.add('active');

            const filter = item.dataset.filter;

            if (filter === 'all') {
                defaultContent.style.display = '';
                categoryView.style.display = 'none';
            } else {
                defaultContent.style.display = 'none';
                categoryView.style.display = 'block';
                renderCategory(filter);
            }
        });
    });

    function renderCategory(name) {
        let html = `
            <h1 class="text-4xl font-bold mb-8">${name}</h1>
            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        `;

        for (let i = 1; i <= 8; i++) {
            html += `
                <div class="media-card">
                    <div class="media-cover"
                        style="background-image:url('https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?q=80&w=800')">
                    </div>
                    <div class="media-title">${name} ${i}</div>
                </div>
            `;
        }

        html += `</div>`;
        categoryView.innerHTML = html;
    }

    /* Search */
    const openSearch = document.getElementById('open-search');
    const closeSearch = document.getElementById('close-search');
    const overlay = document.getElementById('search-overlay');

    openSearch.addEventListener('click', () => {
        overlay.style.display = 'flex';
    });

    closeSearch.addEventListener('click', () => {
        overlay.style.display = 'none';
    });

})();