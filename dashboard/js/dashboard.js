// Collis Dashboard JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    initializeDashboard();
    
    // Set active navigation
    setActiveNavigation();
    
    // Initialize message functionality
    initializeMessages();
    
    // Initialize notifications
    initializeNotifications();
    
    // Initialize profile functionality
    initializeProfile();
    
});

// Submit trip function
function submitTrip() {
    const form = document.getElementById('postTripForm');
    const formData = new FormData(form);
    
    // Basic validation
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.classList.add('is-invalid');
            isValid = false;
        } else {
            field.classList.remove('is-invalid');
        }
    });
    
    if (!isValid) {
        showToast('Please fill in all required fields', 'error');
        return;
    }
    
    // Simulate API call
    showToast('Posting your trip...', 'info');
    
    setTimeout(() => {
        showToast('Trip posted successfully!', 'success');
        
        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('postTripModal'));
        modal.hide();
        
        // Reset form
        form.reset();
        
        // Optionally refresh the page or add the new trip to the list
        // location.reload();
    }, 1500);
}

// Show toast notification
function showToast(message, type = 'info') {
    // Create toast element if it doesn't exist
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
        toastContainer.style.zIndex = '9999';
        document.body.appendChild(toastContainer);
    }
    
    const toastId = 'toast-' + Date.now();
    const toastHtml = `
        <div id="${toastId}" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="toast-header">
                <i class="fas fa-${type === 'success' ? 'check-circle text-success' : type === 'error' ? 'exclamation-circle text-danger' : 'info-circle text-info'} me-2"></i>
                <strong class="me-auto">Collis</strong>
                <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
            <div class="toast-body">
                ${message}
            </div>
        </div>
    `;
    
    toastContainer.insertAdjacentHTML('beforeend', toastHtml);
    
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
    
    // Remove toast element after it's hidden
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastElement.remove();
    });
}

// Filter functions
function applyFilters() {
    const from = document.getElementById('filterFrom').value;
    const to = document.getElementById('filterTo').value;
    const date = document.getElementById('filterDate').value;
    const weight = document.getElementById('filterWeight').value;
    
    // Simulate filtering
    showToast('Searching for travelers...', 'info');
    
    setTimeout(() => {
        showToast('Found 4 travelers matching your criteria!', 'success');
    }, 1000);
}

function applyAdvancedFilters() {
    showToast('Applying advanced filters...', 'info');
    
    setTimeout(() => {
        showToast('Advanced filters applied successfully!', 'success');
    }, 800);
}

function clearFilters() {
    document.getElementById('filterFrom').value = '';
    document.getElementById('filterTo').value = '';
    document.getElementById('filterDate').value = '';
    document.getElementById('filterWeight').value = '';
    
    // Clear advanced filters
    const advancedSelects = document.querySelectorAll('#advancedFilters select');
    advancedSelects.forEach(select => select.value = '');
    
    showToast('All filters cleared', 'info');
}

// Navigation functionality
function setActiveNavigation() {
    const navItems = document.querySelectorAll('.bottom-nav .nav-item');
    const currentPage = window.location.pathname.split('/').pop();
    
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Messages functionality
function initializeMessages() {
    const chatItems = document.querySelectorAll('.chat-item');
    const messageInput = document.getElementById('messageInput');
    const sendButton = document.getElementById('sendMessage');
    const chatMessages = document.getElementById('chatMessages');
    
    // Chat item selection
    chatItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            chatItems.forEach(i => i.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
            
            // Remove unread badge
            const badge = this.querySelector('.unread-badge');
            if (badge) {
                badge.remove();
            }
            
            // Load chat for selected user
            const chatId = this.getAttribute('data-chat');
            loadChat(chatId);
        });
    });
    
    // Send message functionality
    if (sendButton && messageInput) {
        sendButton.addEventListener('click', sendMessage);
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Auto-scroll to bottom of messages
    if (chatMessages) {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

function loadChat(chatId) {
    // This would typically load chat data from an API
    console.log('Loading chat for:', chatId);
    
    // For demo purposes, we'll just scroll to bottom
    const chatMessages = document.getElementById('chatMessages');
    if (chatMessages) {
        setTimeout(() => {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 100);
    }
}

function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const chatMessages = document.getElementById('chatMessages');
    
    if (messageInput && messageInput.value.trim() !== '') {
        const messageText = messageInput.value.trim();
        
        // Create new message element
        const messageElement = document.createElement('div');
        messageElement.className = 'message sent';
        messageElement.innerHTML = `
            <div class="message-content">
                <div class="message-bubble">
                    <p>${messageText}</p>
                </div>
                <small class="message-time">Just now</small>
            </div>
        `;
        
        // Add message to chat
        if (chatMessages) {
            // Remove typing indicator if present
            const typingIndicator = chatMessages.querySelector('.typing');
            if (typingIndicator) {
                typingIndicator.remove();
            }
            
            chatMessages.appendChild(messageElement);
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        // Clear input
        messageInput.value = '';
        
        // Simulate typing response after 2 seconds
        setTimeout(() => {
            simulateTypingResponse();
        }, 2000);
    }
}

function simulateTypingResponse() {
    const chatMessages = document.getElementById('chatMessages');
    if (!chatMessages) return;
    
    // Add typing indicator
    const typingElement = document.createElement('div');
    typingElement.className = 'message received typing';
    typingElement.innerHTML = `
        <div class="message-avatar">
            <img src="https://randomuser.me/api/portraits/women/32.jpg" alt="Sarah">
        </div>
        <div class="message-content">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(typingElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Remove typing indicator and add response after 3 seconds
    setTimeout(() => {
        typingElement.remove();
        
        const responseElement = document.createElement('div');
        responseElement.className = 'message received';
        responseElement.innerHTML = `
            <div class="message-avatar">
                <img src="https://randomuser.me/api/portraits/women/32.jpg" alt="Sarah">
            </div>
            <div class="message-content">
                <div class="message-bubble">
                    <p>Thanks for your message! I'll get back to you soon.</p>
                </div>
                <small class="message-time">Just now</small>
            </div>
        `;
        
        chatMessages.appendChild(responseElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 3000);
}

// Notifications functionality
function initializeNotifications() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const notificationItems = document.querySelectorAll('.notification-item');
    const markAllReadBtn = document.getElementById('markAllRead');
    
    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            filterNotifications(filter);
        });
    });
    
    // Mark all as read functionality
    if (markAllReadBtn) {
        markAllReadBtn.addEventListener('click', function() {
            notificationItems.forEach(item => {
                item.classList.remove('unread');
            });
            
            // Update badge counts
            updateBadgeCounts();
        });
    }
    
    // Individual notification actions
    notificationItems.forEach(item => {
        const actions = item.querySelectorAll('.notification-actions .btn');
        actions.forEach(action => {
            action.addEventListener('click', function(e) {
                e.stopPropagation();
                handleNotificationAction(this, item);
            });
        });
    });
}

function filterNotifications(filter) {
    const notificationItems = document.querySelectorAll('.notification-item');
    
    notificationItems.forEach(item => {
        if (filter === 'all') {
            item.style.display = 'flex';
        } else {
            const itemType = item.getAttribute('data-type');
            if (itemType === filter) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        }
    });
}

function handleNotificationAction(button, notificationItem) {
    const action = button.textContent.toLowerCase();
    
    if (action.includes('accept')) {
        // Handle trip request acceptance
        button.textContent = 'Accepted';
        button.classList.remove('btn-primary');
        button.classList.add('btn-success');
        button.disabled = true;
        
        // Mark as read
        notificationItem.classList.remove('unread');
        
        showToast('Trip request accepted successfully!', 'success');
    } else if (action.includes('reply')) {
        // Redirect to messages
        window.location.href = 'messages.html';
    } else if (action.includes('view')) {
        // Handle view actions
        showToast('Opening details...', 'info');
    }
}

// Profile functionality
function initializeProfile() {
    const profileTabs = document.querySelectorAll('#profileTabs .nav-link');
    const changeAvatarBtn = document.querySelector('.change-avatar-btn');
    const changeCoverBtn = document.querySelector('.change-cover-btn');
    
    // Tab switching animation
    profileTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const target = this.getAttribute('data-bs-target');
            const tabPane = document.querySelector(target);
            
            if (tabPane) {
                // Add fade-in animation
                tabPane.style.opacity = '0';
                setTimeout(() => {
                    tabPane.style.opacity = '1';
                }, 150);
            }
        });
    });
    
    // Avatar and cover change functionality
    if (changeAvatarBtn) {
        changeAvatarBtn.addEventListener('click', function() {
            // Create file input
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.onchange = function(e) {
                handleImageUpload(e, 'avatar');
            };
            fileInput.click();
        });
    }
    
    if (changeCoverBtn) {
        changeCoverBtn.addEventListener('click', function() {
            // Create file input
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.onchange = function(e) {
                handleImageUpload(e, 'cover');
            };
            fileInput.click();
        });
    }
}

function handleImageUpload(event, type) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            if (type === 'avatar') {
                const avatarImages = document.querySelectorAll('.profile-avatar, .profile-avatar-large, .header-avatar');
                avatarImages.forEach(img => {
                    img.src = e.target.result;
                });
            } else if (type === 'cover') {
                const coverImages = document.querySelectorAll('.cover-image, .cover-image-large');
                coverImages.forEach(img => {
                    img.src = e.target.result;
                });
            }
            
            showToast(`${type.charAt(0).toUpperCase() + type.slice(1)} updated successfully!`, 'success');
        };
        reader.readAsDataURL(file);
    }
}

// Modal functionality
function initializeModals() {
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
        modal.addEventListener('shown.bs.modal', function() {
            // Focus on first input when modal opens
            const firstInput = modal.querySelector('input, textarea');
            if (firstInput) {
                firstInput.focus();
            }
        });
    });
    
    // Handle form submissions in modals
    const modalForms = document.querySelectorAll('.modal form');
    modalForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleModalFormSubmit(this);
        });
    });
}

function handleModalFormSubmit(form) {
    const modal = form.closest('.modal');
    const modalTitle = modal.querySelector('.modal-title').textContent;
    
    // Simulate form processing
    const submitBtn = form.querySelector('.btn-primary');
    const originalText = submitBtn.textContent;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i>Processing...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Close modal
        const bsModal = bootstrap.Modal.getInstance(modal);
        bsModal.hide();
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showToast(`${modalTitle} completed successfully!`, 'success');
        
        // Reset form
        form.reset();
    }, 2000);
}

// Interactive functionality
function initializeInteractions() {
    // Like button functionality
    const likeButtons = document.querySelectorAll('.action-btn');
    likeButtons.forEach(button => {
        if (button.querySelector('.fa-heart')) {
            button.addEventListener('click', function() {
                const icon = this.querySelector('i');
                const count = this.querySelector('span');
                
                if (this.classList.contains('active')) {
                    // Unlike
                    this.classList.remove('active');
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    count.textContent = parseInt(count.textContent) - 1;
                } else {
                    // Like
                    this.classList.add('active');
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                    count.textContent = parseInt(count.textContent) + 1;
                    
                    // Add heart animation
                    animateHeart(icon);
                }
            });
        }
    });
    
    // Smooth scrolling for internal links
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Auto-hide alerts
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            alert.style.opacity = '0';
            setTimeout(() => {
                alert.remove();
            }, 300);
        }, 5000);
    });
}

function animateHeart(element) {
    element.style.transform = 'scale(1.3)';
    element.style.color = '#e74c3c';
    
    setTimeout(() => {
        element.style.transform = 'scale(1)';
    }, 200);
}

// Utility functions
function updateBadgeCounts() {
    const unreadNotifications = document.querySelectorAll('.notification-item.unread').length;
    const unreadMessages = document.querySelectorAll('.chat-item .unread-badge').length;
    
    // Update notification badges in bottom nav
    const notificationBadges = document.querySelectorAll('.bottom-nav .nav-item[href="notifications.html"] .badge');
    notificationBadges.forEach(badge => {
        if (unreadNotifications > 0) {
            badge.textContent = unreadNotifications;
            badge.style.display = 'block';
        } else {
            badge.style.display = 'none';
        }
    });
    
    const messageBadges = document.querySelectorAll('.bottom-nav .nav-item[href="messages.html"] .badge');
    messageBadges.forEach(badge => {
        if (unreadMessages > 0) {
            badge.textContent = unreadMessages;
            badge.style.display = 'block';
        } else {
            badge.style.display = 'none';
        }
    });
}

function showToast(message, type = 'info') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'primary'} border-0`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} me-2"></i>
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    // Add to page
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
        toastContainer.style.zIndex = '9999';
        document.body.appendChild(toastContainer);
    }
    
    toastContainer.appendChild(toast);
    
    // Initialize and show toast
    const bsToast = new bootstrap.Toast(toast, {
        autohide: true,
        delay: 3000
    });
    bsToast.show();
    
    // Remove toast after it's hidden
    toast.addEventListener('hidden.bs.toast', function() {
        toast.remove();
    });
}

// Load more functionality for notifications
const loadMoreBtn = document.getElementById('loadMore');
if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', function() {
        this.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i>Loading...';
        
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-chevron-down me-1"></i>Load More Notifications';
            showToast('No more notifications to load', 'info');
        }, 1500);
    });
}

// Initialize badge counts on page load
updateBadgeCounts();

// Refresh badge counts periodically
setInterval(updateBadgeCounts, 30000); // Every 30 seconds
