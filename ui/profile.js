export function renderFeaturedProjects(projects) {
    const container = document.querySelector('.projects-container');
    if (!container) return;

    container.innerHTML = '';
    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.dataset.photoId = project.id;
        card.innerHTML = `
            <img src="${project.image}" alt="${project.name}">
            <div class="project-card-info">
                <h4>${project.name}</h4>
                <p>${project.categories[0].charAt(0).toUpperCase() + project.categories[0].slice(1)}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

export function initializeProfileSlider() {
    let currentIndex = 0;
    const photos = document.querySelectorAll('.profile-photo');
    if (photos.length <= 1) return;

    if (!photos[0].classList.contains('active')) {
        photos[0].classList.add('active');
    }

    setInterval(() => {
        const profileModal = document.getElementById('profile-modal');
        if (profileModal && profileModal.style.display === 'block') {
            photos[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % photos.length;
            photos[currentIndex].classList.add('active');
        }
    }, 10000);
}

export function updateFollowButton(isFollowing) {
    const followBtn = document.getElementById('follow-btn');
    if (followBtn) {
        if (isFollowing) {
            followBtn.textContent = 'Following';
            followBtn.classList.add('active');
        } else {
            followBtn.textContent = 'Follow';
            followBtn.classList.remove('active');
        }
    }
}