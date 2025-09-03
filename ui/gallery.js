const photoGrid = document.getElementById('photo-grid');
const searchInput = document.getElementById('search-input');
const categoryTabsContainer = document.getElementById('category-tabs');

export function renderPhotos(photos, favorites) {
    if (!photoGrid) return;
    photoGrid.innerHTML = '';
    if (photos.length === 0) {
        photoGrid.innerHTML = '<p class="empty-message">No photos found matching your search.</p>';
        return;
    }
    photos.forEach((photo, index) => {
        const isFavorited = favorites.includes(photo.id);
        const card = document.createElement('div');
        card.className = 'photo-card';
        card.dataset.photoId = photo.id;
        card.style.animationDelay = `${index * 50}ms`;
        card.innerHTML = `
            <img src="${photo.image}" alt="${photo.name}" class="photo-card-image">
            <button class="favorite-btn ${isFavorited ? 'active' : ''}">
                 <svg class="favorite-icon" viewBox="0 0 24 24"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
            </button>
            <div class="photo-card-overlay">
                <h3>${photo.name}</h3>
            </div>
        `;
        photoGrid.appendChild(card);
    });
}

export function renderCategories(categories, activeCategory) {
    if (!categoryTabsContainer) return;
    categoryTabsContainer.innerHTML = '';
    categories.forEach(category => {
        const tab = document.createElement('button');
        tab.className = 'tab-btn';
        if (category === activeCategory) {
            tab.classList.add('active');
        }
        tab.dataset.category = category;
        tab.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        categoryTabsContainer.appendChild(tab);
    });
}

export function renderApp(state, options = { animations: true }) {
    if (options.animations) {
        photoGrid?.classList.remove('no-animation');
    } else {
        photoGrid?.classList.add('no-animation');
    }

    const searchTerm = searchInput.value.toLowerCase();
    let filtered = state.photos;

    if (state.activeCategory !== 'all') {
        filtered = state.photos.filter(p => p.categories.includes(state.activeCategory));
    }

    if (searchTerm) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(searchTerm) || p.description.toLowerCase().includes(searchTerm));
    }

    renderPhotos(filtered, state.favorites);
}