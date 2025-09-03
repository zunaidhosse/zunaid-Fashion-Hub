export function openModal(modal) {
    if (modal) modal.style.display = 'block';
}

export function closeModal(modal) {
    if (modal) modal.style.display = 'none';
}

export function openPhotoModal(photo) {
    const photoModal = document.getElementById('photo-detail-modal');
    const modalBody = document.getElementById('modal-body-photo');
    if (!modalBody || !photo) return;
    
    let shopItemsHTML = '';
    if (photo.shop_items && photo.shop_items.length > 0) {
        shopItemsHTML = `
            <div class="shop-the-look">
                <h3>Shop the Look</h3>
                <div class="shop-items-list">
                    ${photo.shop_items.map(item => `<div class="shop-item">${item}</div>`).join('')}
                </div>
            </div>
        `;
    }

    modalBody.innerHTML = `
        <div class="photo-detail-view">
            <img src="${photo.image}" alt="${photo.name}" class="photo-detail-image">
            <div class="photo-detail-info">
                <h2>${photo.name}</h2>
                <p class="description">${photo.description}</p>
                ${shopItemsHTML}
            </div>
        </div>
    `;
    openModal(photoModal);
}

export function renderFavoritesItems(state, toggleFavoriteCallback) {
    const favoritesItemsContainer = document.getElementById('favorites-items');
    if (!favoritesItemsContainer) return;
    
    favoritesItemsContainer.innerHTML = '';
    if (state.favorites.length === 0) {
        favoritesItemsContainer.innerHTML = '<p class="empty-message">You have no favorite photos yet. Tap the heart on any photo to add it!</p>';
        return;
    }

    const favoritedPhotos = state.photos.filter(p => state.favorites.includes(p.id));
    favoritedPhotos.forEach(photo => {
        const favoriteItemEl = document.createElement('div');
        favoriteItemEl.className = 'favorite-item';
        favoriteItemEl.innerHTML = `
            <img src="${photo.image}" alt="${photo.name}" class="favorite-item-img">
            <div class="favorite-item-info">
                <h4>${photo.name}</h4>
            </div>
            <div class="favorite-item-actions">
                 <button class="favorite-item-remove" data-photo-id="${photo.id}">&times;</button>
            </div>
        `;
        favoritesItemsContainer.appendChild(favoriteItemEl);
    });
    
    if (!favoritesItemsContainer.dataset.listenerAttached) {
        favoritesItemsContainer.addEventListener('click', e => {
            if(e.target.closest('.favorite-item-remove')) {
                const button = e.target.closest('.favorite-item-remove');
                const photoId = parseInt(button.dataset.photoId, 10);
                toggleFavoriteCallback(photoId);
            }
        });
        favoritesItemsContainer.dataset.listenerAttached = 'true';
    }
}

export function initializeModalController(state) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        const closeBtn = modal.querySelector('.close-btn');
        closeBtn?.addEventListener('click', () => closeModal(modal));
    });
}

