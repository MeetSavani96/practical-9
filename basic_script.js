// Basic JavaScript Template for Meet Savani - Web Development Practices

// Utility Functions
function $(id) {
    return document.getElementById(id);
}

// Form Validation
function validateForm(formId) {
    const form = $(formId);
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            showMessage('Please fill in all required fields', 'error');
            input.focus();
            isValid = false;
            return false;
        }
    });
    
    return isValid;
}

// Email validation
function validateEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Password validation
function validatePassword(password) {
    return password.length >= 6;
}

// Show messages
function showMessage(message, type = 'info') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Insert at top of container
    const container = document.querySelector('.container') || document.body;
    container.insertBefore(messageDiv, container.firstChild);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Confirm dialogs
function confirmAction(message) {
    return confirm(message);
}

// Toggle visibility
function toggleVisibility(elementId) {
    const element = $(elementId);
    if (element) {
        element.classList.toggle('hidden');
    }
}

// Form submission with AJAX (basic)
function submitForm(formId, successCallback, errorCallback) {
    const form = $(formId);
    if (!form) return;
    
    if (!validateForm(formId)) return;
    
    const formData = new FormData(form);
    
    fetch(form.action || window.location.href, {
        method: form.method || 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        if (successCallback) successCallback(data);
        else showMessage('Form submitted successfully!', 'success');
    })
    .catch(error => {
        if (errorCallback) errorCallback(error);
        else showMessage('An error occurred. Please try again.', 'error');
    });
}

// Table sorting (basic)
function sortTable(tableId, columnIndex) {
    const table = $(tableId);
    if (!table) return;
    
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    rows.sort((a, b) => {
        const aText = a.cells[columnIndex].textContent.trim();
        const bText = b.cells[columnIndex].textContent.trim();
        return aText.localeCompare(bText);
    });
    
    rows.forEach(row => tbody.appendChild(row));
}

// Auto-refresh functionality
let refreshInterval;
function startAutoRefresh(seconds, callback) {
    if (refreshInterval) clearInterval(refreshInterval);
    refreshInterval = setInterval(callback, seconds * 1000);
}

function stopAutoRefresh() {
    if (refreshInterval) {
        clearInterval(refreshInterval);
        refreshInterval = null;
    }
}

// Print functionality
function printPage() {
    window.print();
}

// Export table to CSV (basic)
function exportTableToCSV(tableId, filename = 'data.csv') {
    const table = $(tableId);
    if (!table) return;
    
    let csv = [];
    const rows = table.querySelectorAll('tr');
    
    rows.forEach(row => {
        const cols = row.querySelectorAll('td, th');
        const rowData = Array.from(cols).map(col => 
            '"' + col.textContent.replace(/"/g, '""') + '"'
        );
        csv.push(rowData.join(','));
    });
    
    const csvContent = csv.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Search functionality
function searchTable(tableId, searchInputId) {
    const table = $(tableId);
    const searchInput = $(searchInputId);
    
    if (!table || !searchInput) return;
    
    searchInput.addEventListener('keyup', function() {
        const filter = this.value.toLowerCase();
        const rows = table.querySelectorAll('tbody tr');
        
        rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            row.style.display = text.includes(filter) ? '' : 'none';
        });
    });
}

// Initialize common functionality when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize search functionality if elements exist
    const searchInput = document.querySelector('input[type="search"], .search-input');
    const table = document.querySelector('table');
    
    if (searchInput && table) {
        searchInput.addEventListener('keyup', function() {
            const filter = this.value.toLowerCase();
            const rows = table.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(filter) ? '' : 'none';
            });
        });
    }
    
    // Add click handlers for sortable tables
    const sortableHeaders = document.querySelectorAll('th[data-sort]');
    sortableHeaders.forEach((header, index) => {
        header.style.cursor = 'pointer';
        header.addEventListener('click', () => {
            sortTable(header.closest('table').id, index);
        });
    });
    
    // Auto-hide messages after 5 seconds
    const messages = document.querySelectorAll('.message');
    messages.forEach(message => {
        setTimeout(() => {
            message.style.display = 'none';
        }, 5000);
    });
});

// Console message for developer
console.log('Basic JavaScript loaded for Meet Savani - Web Development Practices');
