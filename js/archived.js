// Archived Notes page JavaScript
const notesContainer = document.getElementById('notes-container');
const searchInput = document.getElementById('note-search');
const notesCount = document.getElementById('notes-count');
const menuToggle = document.getElementById('menu-toggle');
const dashboardMenu = document.getElementById('dashboard-menu');

let allNotes = [];

// Get saved login token
function getToken() {
    return localStorage.getItem('token') || sessionStorage.getItem('token');
}

// Toast notification
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const title = document.getElementById('toast-title');
    const text = document.getElementById('toast-message');

    if (title && text) {
        title.textContent = type === 'error' ? 'Error' : 'Success';
        text.textContent = message;
        container.hidden = false;

        setTimeout(() => {
            container.hidden = true;
        }, 4000);
    }
}

// Close toast
document.getElementById('toast-close')?.addEventListener('click', () => {
    document.getElementById('toast-container').hidden = true;
});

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

// Load archived notes
async function loadArchivedNotes() {
    try {
        const result = await apiRequest('/api/notes/archived');

        allNotes = Array.isArray(result)
            ? result
            : Array.isArray(result.data)
                ? result.data
                : Array.isArray(result.notes)
                    ? result.notes
                    : [];

        console.log('Archived notes loaded:', allNotes.length);

        displayNotes();

    } catch (error) {
        showToast(error.message, 'error');
        notesContainer.innerHTML = `
            <div class="empty-state">
                <h3>Error loading archived notes</h3>
                <p>${escapeHTML(error.message)}</p>
            </div>
        `;
    }
}

// Display notes
function displayNotes() {
    if (!notesContainer) return;

    const searchTerm = searchInput?.value.trim().toLowerCase() || '';

    let filteredNotes = [...allNotes];

    // Apply search
    if (searchTerm) {
        filteredNotes = filteredNotes.filter(note =>
            `${note.title} ${note.content} ${note.category || ''} ${(note.tags || []).join(' ')}`
                .toLowerCase()
                .includes(searchTerm)
        );
    }

    // Update count
    if (notesCount) {
        const displayCount = filteredNotes.length;
        notesCount.textContent = `${displayCount} archived ${displayCount === 1 ? 'note' : 'notes'}`;
    }

    if (filteredNotes.length === 0) {
        notesContainer.innerHTML = `
            <div class="empty-state">
                <h3>No archived notes found</h3>
                <p>${searchTerm ? 'Try a different search term.' : 'You have no archived notes yet.'}</p>
                ${!searchTerm ? '<a href="notes.html" class="new-note-button">View All Notes</a>' : ''}
            </div>
        `;
        return;
    }

    notesContainer.innerHTML = filteredNotes.map(note => {
        const archivedDate = note.archivedAt || note.updatedAt;
        const dateString = archivedDate 
            ? new Date(archivedDate).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
              })
            : '';

        return `
        <article class="note-card archived-note" data-id="${escapeHTML(note._id)}">
            <div class="note-card-header">
                <h3>${escapeHTML(note.title)}</h3>
                <span class="archived-badge">🗄️ Archived</span>
            </div>

            <p>${escapeHTML(note.content.substring(0, 150))}${note.content.length > 150 ? '...' : ''}</p>

            <small>
                ${escapeHTML(note.category || 'Uncategorised')}
                ${dateString ? ` • Archived ${dateString}` : ''}
            </small>

            <div class="note-tags">
                ${(note.tags || []).map(tag =>
                    `<span>${escapeHTML(tag)}</span>`
                ).join('')}
            </div>

            <div class="note-actions">
                <button type="button" data-action="view">View</button>
                <button type="button" data-action="unarchive" class="primary-action">Unarchive</button>
                <button type="button" data-action="delete">Delete</button>
            </div>
        </article>
    `;
    }).join('');
}

// Safely display text
function escapeHTML(value = '') {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

// Search notes
searchInput?.addEventListener('input', displayNotes);

// Note actions
notesContainer?.addEventListener('click', async event => {
    const button = event.target.closest('[data-action]');

    if (!button) return;

    const card = button.closest('[data-id]');
    const noteId = card?.dataset.id;
    const action = button.dataset.action;

    if (!noteId) return;

    const note = allNotes.find(item => item._id === noteId);

    if (!note) return;

    try {
        if (action === 'view') {
            window.location.href = `editor.html?id=${encodeURIComponent(noteId)}`;
            return;
        }

        if (action === 'unarchive') {
            await apiRequest(`/api/notes/${noteId}/unarchive`, {
                method: 'PATCH'
            });

            showToast('Note unarchived successfully!');
            await loadArchivedNotes();
        }

        if (action === 'delete') {
            await apiRequest(`/api/notes/${noteId}`, {
                method: 'DELETE'
            });

            showToast('Note deleted successfully!');
            await loadArchivedNotes();
        }

    } catch (error) {
        showToast(error.message, 'error');
    }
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
    loadArchivedNotes();
}
