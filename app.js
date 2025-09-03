import { photos } from './data/photos.js';
import * as store from './store.js';
import * as galleryUI from './ui/gallery.js';
import * as profileUI from './ui/profile.js';
import { initializeDarkMode } from './ui/theme.js';
import { initializeBubbleEffect } from './ui/effects.js';
import { initializePwa } from './core/pwa.js';
import { initializeModalController } from './core/modal-controller.js';
import { initializeEventListeners } from './core/events.js';

document.addEventListener('DOMContentLoaded', () => {
    // PWA Setup
    initializePwa();

    // UI Initializations
    initializeDarkMode();
    initializeBubbleEffect();
    profileUI.initializeProfileSlider();

    // State
    const state = {
        photos: photos,
        favorites: store.favorites,
        activeCategory: 'all',
        categories: ['all', 'casual', 'formal', 'streetwear', 'jackets', 'suits', 'outdoor', 'studio', 'professional'],
    };

    // Modal Controller
    initializeModalController(state);
    
    // Initial Render
    galleryUI.renderCategories(state.categories, state.activeCategory);
    galleryUI.renderApp(state);
    
    // Setup all event listeners for the app
    initializeEventListeners(state);

    // Auto-shuffle photos periodically
    setInterval(() => {
        const isModalOpen = document.querySelector('.modal[style*="display: block"]');
        const isSearching = document.getElementById('search-input')?.value.length > 0;
        
        if (!isModalOpen && !isSearching) {
            // Fisher-Yates shuffle for better randomness
            for (let i = state.photos.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [state.photos[i], state.photos[j]] = [state.photos[j], state.photos[i]];
            }
            galleryUI.renderApp(state, { animations: false });
        }
    }, 5000);

    // Hide loader and show app
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        const appContainer = document.getElementById('app-container');
        if (loader) loader.style.display = 'none';
        if (appContainer) appContainer.style.display = 'block';
    });
});