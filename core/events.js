import * as store from '../store.js';
import * as galleryUI from '../ui/gallery.js';
import * as profileUI from '../ui/profile.js';
import { showToast } from '../ui/effects.js';
import { openModal, closeModal, openPhotoModal, renderFavoritesItems } from './modal-controller.js';
import QRCode from 'qrcode';
import confetti from 'canvas-confetti';

function toggleFavorite(photoId, state) {
    const photoCard = document.querySelector(`.photo-card[data-photo-id="${photoId}"]`);
    const favoriteBtn = photoCard ? photoCard.querySelector('.favorite-btn') : null;
    
    if (store.favorites.includes(photoId)) {
        store.removeFromFavorites(photoId);
        if(favoriteBtn) favoriteBtn.classList.remove('active');
        showToast('💔 Removed from favorites');
    } else {
        store.addToFavorites(photoId);
        if(favoriteBtn) {
            favoriteBtn.classList.add('active');
            favoriteBtn.classList.add('popping');
            favoriteBtn.addEventListener('animationend', () => {
                favoriteBtn.classList.remove('popping');
            }, { once: true });
        }
        showToast('❤️ Added to favorites');
    }
    
    const favoritesModal = document.getElementById('favorites-modal');
    if (favoritesModal.style.display === 'block') {
        renderFavoritesItems(state, (id) => toggleFavorite(id, state));
    }
}

function setActiveNav(targetBtn) {
    const bottomNavBar = document.querySelector('.bottom-nav-bar');
    if (!bottomNavBar) return;
    bottomNavBar.querySelectorAll('.nav-item').forEach(btn => btn.classList.remove('active'));
    if (targetBtn) {
        targetBtn.classList.add('active');
    }
}

function initializeProfileActions() {
    const contactDetails = {
        name: 'Zunaid Hossen',
        phone: '+9660581991368',
        email: 'zunaid.hossen@example.com',
        social: {
            youtube: 'https://youtube.com/@gnsesports?si=trWv7tFYJwtGULkZ',
            facebook: 'https://www.facebook.com/Zunaid6472',
            tiktok: 'https://www.tiktok.com/@zunaibhossenmeraj?_t=ZS-8yln16Kn3gH&_r=1',
        }
    };
    
    document.getElementById('share-profile-btn')?.addEventListener('click', () => {
        if (navigator.share) {
            navigator.share({
                title: 'Zunaid Hossen | Digital Creator',
                text: `Connect with Zunaid Hossen. Here are the contact details.`,
                url: window.location.href,
            }).catch(console.error);
        } else {
            showToast("Sharing is not supported on this browser.");
        }
    });

    document.getElementById('qr-code-btn')?.addEventListener('click', async () => {
        const vCardData = `BEGIN:VCARD\nVERSION:3.0\nFN:${contactDetails.name}\nTEL;TYPE=CELL:${contactDetails.phone}\nEMAIL:${contactDetails.email}\nURL;type=youtube:${contactDetails.social.youtube}\nURL;type=facebook:${contactDetails.social.facebook}\nURL;type=tiktok:${contactDetails.social.tiktok}\nEND:VCARD`;
        const qrContainer = document.getElementById('qrcode-container');
        qrContainer.innerHTML = '';
        try {
            const canvas = await QRCode.toCanvas(vCardData, { width: 220, margin: 1 });
            qrContainer.appendChild(canvas);
            openModal(document.getElementById('qr-code-modal'));
        } catch (err) {
            console.error(err);
            showToast('Could not generate QR Code.');
        }
    });

    document.getElementById('save-contact-btn')?.addEventListener('click', () => {
        const vCardData = `BEGIN:VCARD\nVERSION:3.0\nFN:${contactDetails.name}\nTEL;TYPE=CELL:${contactDetails.phone}\nEMAIL:${contactDetails.email}\nURL;type=youtube:${contactDetails.social.youtube}\nURL;type=facebook:${contactDetails.social.facebook}\nURL;type=tiktok:${contactDetails.social.tiktok}\nEND:VCARD`;
        const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Zunaid_Hossen.vcf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        showToast('Contact card downloaded!');
    });

    document.getElementById('follow-btn')?.addEventListener('click', () => {
        const isCurrentlyFollowing = store.isFollowing();
        store.setFollowing(!isCurrentlyFollowing);
        profileUI.updateFollowButton(!isCurrentlyFollowing);
        if (!isCurrentlyFollowing) {
            showToast('✅ Followed Zunaid Hossen!');
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        } else {
            showToast('👋 Unfollowed Zunaid Hossen.');
        }
    });

    document.getElementById('hire-me-btn')?.addEventListener('click', () => {
        const email = 'zunaid.hossen@example.com';
        const subject = 'Job Opportunity / Collaboration Inquiry';
        const body = 'Hello Zunaid,\n\nI saw your portfolio and I am interested in working with you.\n\n';
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
}

export function initializeEventListeners(state) {
    const searchInput = document.getElementById('search-input');
    const photoGrid = document.getElementById('photo-grid');
    const categoryTabsContainer = document.getElementById('category-tabs');
    
    searchInput.addEventListener('input', () => galleryUI.renderApp(state));

    categoryTabsContainer.addEventListener('click', e => {
        if (e.target.matches('.tab-btn')) {
            state.activeCategory = e.target.dataset.category;
            categoryTabsContainer.querySelector('.active')?.classList.remove('active');
            e.target.classList.add('active');
            galleryUI.renderApp(state);
        }
    });

    photoGrid.addEventListener('click', e => {
        const card = e.target.closest('.photo-card');
        if (!card) return;

        const photoId = parseInt(card.dataset.photoId, 10);
        const photo = state.photos.find(p => p.id === photoId);

        if (e.target.closest('.favorite-btn')) {
            toggleFavorite(photoId, state);
        } else {
            openPhotoModal(photo);
        }
    });
    
    const homeBtnNav = document.getElementById('home-btn-nav');
    homeBtnNav?.addEventListener('click', e => {
        e.preventDefault();
        setActiveNav(homeBtnNav);
        searchInput.value = '';
        state.activeCategory = 'all';
        galleryUI.renderCategories(state.categories, state.activeCategory);
        galleryUI.renderApp(state);
    });

    const favoritesBtnNav = document.getElementById('favorites-btn-nav');
    favoritesBtnNav?.addEventListener('click', e => {
        e.preventDefault();
        setActiveNav(favoritesBtnNav);
        renderFavoritesItems(state, (id) => toggleFavorite(id, state));
        openModal(document.getElementById('favorites-modal'));
    });

    const profileBtn = document.getElementById('profile-btn');
    profileBtn?.addEventListener('click', e => {
        e.preventDefault();
        setActiveNav(profileBtn);
        profileUI.updateFollowButton(store.isFollowing());
        
        const featuredProjects = state.photos.slice(0, 6);
        profileUI.renderFeaturedProjects(featuredProjects);

        openModal(document.getElementById('profile-modal'));
    });

    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (!modal) return;
        modal.querySelector('.close-btn')?.addEventListener('click', () => {
             closeModal(modal);
             setActiveNav(document.getElementById('home-btn-nav'));
             if (modal.id === 'favorites-modal') {
                galleryUI.renderApp(state);
             }
        });

        window.addEventListener('click', e => {
            if (e.target === modal) {
                closeModal(modal);
                setActiveNav(document.getElementById('home-btn-nav'));
                if (modal.id === 'favorites-modal') {
                    galleryUI.renderApp(state);
                }
            }
        });
    });

    document.getElementById('profile-modal')?.addEventListener('click', e => {
        const projectCard = e.target.closest('.project-card');
        if (projectCard) {
            const photoId = parseInt(projectCard.dataset.photoId, 10);
            const photo = state.photos.find(p => p.id === photoId);
            if (photo) {
                closeModal(document.getElementById('profile-modal'));
                openPhotoModal(photo);
            }
        }
    });

    initializeProfileActions();
}