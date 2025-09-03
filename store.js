// --- STATE MANAGEMENT ---

// Favorites
export let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

export function addToFavorites(photoId) {
    if (!favorites.includes(photoId)) {
        favorites.push(photoId);
        saveFavorites();
    }
}

export function removeFromFavorites(photoId) {
    const index = favorites.indexOf(photoId);
    if (index > -1) {
        favorites.splice(index, 1);
        saveFavorites();
    }
}

function saveFavorites() {
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// Follow State
export function isFollowing() {
    return localStorage.getItem('following') === 'true';
}

export function setFollowing(state) {
    localStorage.setItem('following', state);
}

// Profile
const defaultProfile = { name: 'Guest User' };

export function getProfile() {
    return JSON.parse(localStorage.getItem('profile')) || defaultProfile;
}

export function saveProfile(profile) {
    localStorage.setItem('profile', JSON.stringify(profile));
}