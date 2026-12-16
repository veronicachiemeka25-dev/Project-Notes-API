// Account page JavaScript
const menuToggle = document.getElementById('menu-toggle');
const dashboardMenu = document.getElementById('dashboard-menu');

// Toast notification
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const title = document.getElementById('toast-title');
    const text = document.getElementById('toast-message');

    if (title && text) {
        title.textContent = type === 'error' ? 'Error' : 'Info';
        text.textContent = message;
        container.hidden = false;

        setTimeout(() => {
            container.hidden = true;
        }, 4000);
    }
}

// Get saved login token
function getToken() {
    return localStorage.getItem('token') || sessionStorage.getItem('token');
}
// Get user data
function getUserData() {
    const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}
// API request helper
async function apiRequest(url, options = {}) {
    const token = getToken();
    if (!token) {
        window.location.href = 'login.html';
        throw new Error('Please log in to continue.');
    }
    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
            ...options.headers
        }
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new Error(data.message || data.error || 'Request failed.');
    }
    return data;
}
// Load account information
async function loadAccountInfo() {
    const user = getUserData();
    if (user) {
        document.getElementById('user-name').textContent = user.name || 'N/A';
        document.getElementById('user-email').textContent = user.email || 'N/A';
        if (user.createdAt) {
            const joinDate = new Date(user.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            document.getElementById('user-joined').textContent = joinDate;
        }
    }
    // Load statistics
    try {
        const result = await apiRequest('/api/notes');
        const allNotes = Array.isArray(result)
            ? result
            : Array.isArray(result.data)
                ? result.data
                : Array.isArray(result.notes)
                    ? result.notes
                    : [];
        document.getElementById('stats-notes').textContent = allNotes.length;
        const categories = new Set(
            allNotes.map(note => note.category).filter(Boolean)
        );
        document.getElementById('stats-categories').textContent = categories.size;
    } catch (error) {
        console.error('Error loading statistics:', error);
    }
}
// Change password handler
document.getElementById('change-password-btn')?.addEventListener('click', () => {
    showToast('Change password feature coming soon!', 'info');
});
// Edit profile handler
document.getElementById('edit-profile-btn')?.addEventListener('click', () => {
    showToast('Edit profile feature coming soon!', 'info');
});
// Delete account handler
document.getElementById('delete-account-btn')?.addEventListener('click', () => {
    showToast('Delete account feature coming soon!', 'info');
});
// Dashboard menu toggle
menuToggle?.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    if (dashboardMenu) {
        dashboardMenu.hidden = isExpanded;
    }
});
// Logout
document.getElementById('logout-button')?.addEventListener('click', () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    window.location.href = 'login.html';
});
// Initialize
if (!getToken()) {
    window.location.href = 'login.html';
} else {
    loadAccountInfo();
}
