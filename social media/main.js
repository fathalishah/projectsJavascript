document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupPostCreation();
    setupSearchFunctionality();
    setupNavigationInteractions();
    setupResponsiveMenu();
    setupStoryInteractions();
    setupPostInteractions();
    setupSidebarInteractions();
    setupNotifications();
}

// Post Creation Functionality
function setupPostCreation() {
    const postInput = document.querySelector('.post-input');
    const postActionBtns = document.querySelectorAll('.post-action-btn');
    
    // Post input focus effect
    postInput.addEventListener('focus', function() {
        this.parentElement.parentElement.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.15)';
    });
    
    postInput.addEventListener('blur', function() {
        this.parentElement.parentElement.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.1)';
    });
    
    // Post creation on Enter key
    postInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && this.value.trim()) {
            createPost(this.value.trim());
            this.value = '';
        }
    });
    
    // Post action buttons
    postActionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.classList.contains('live-video') ? 'Live Video' :
                          this.classList.contains('photo-video') ? 'Photo/Video' : 'Feeling/Activity';
            
            showPostModal(action);
        });
    });
}

// Create New Post
function createPost(content, mediaData = []) {
    const newsFeed = document.querySelector('.news-feed');
    const currentTime = new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
    });
    
    // Generate media HTML
    let mediaHTML = '';
    if (mediaData && mediaData.length > 0) {
        mediaHTML = '<div class="post-media">';
        mediaData.forEach(media => {
            if (media.type === 'img') {
                mediaHTML += `<img src="${media.src}" alt="${media.alt}" class="post-image" onclick="openPhotoViewer('${media.src}')">`;
            } else if (media.type === 'video') {
                mediaHTML += `<video src="${media.src}" class="post-video" controls></video>`;
            }
        });
        mediaHTML += '</div>';
    }
    
    const postHTML = `
        <article class="post">
            <div class="post-header">
                <img src="girl.avif" alt="John Nicholson" class="post-author-pic">
                <div class="post-author-info">
                    <h4 class="post-author-name">Maryam Tanha</h4>
                    <p class="post-time">${currentTime}</p>
                </div>
                <button class="post-options">
                    <i class="fas fa-ellipsis-h"></i>
                </button>
            </div>
            
            <div class="post-content">
                ${content ? `<p class="post-text">${content}</p>` : ''}
                ${mediaHTML}
            </div>
            
            <div class="post-actions-bar">
                <button class="post-action like">
                    <i class="fas fa-thumbs-up"></i>
                    <span>Like</span>
                </button>
                <button class="post-action comment">
                    <i class="fas fa-comment"></i>
                    <span>Comment</span>
                </button>
                <button class="post-action share">
                    <i class="fas fa-share"></i>
                    <span>Share</span>
                </button>
            </div>
        </article>
    `;
    
    newsFeed.insertAdjacentHTML('afterbegin', postHTML);
    setupPostInteractions(); // Re-setup interactions for new post
    
    // Show success notification
    showNotification('Post created successfully!', 'success');
}

// Search Functionality
function setupSearchFunctionality() {
    const searchInput = document.querySelector('.search-input');
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        const query = this.value.trim();
        
        if (query.length > 0) {
            searchTimeout = setTimeout(() => {
                performSearch(query);
            }, 300);
        } else {
            clearSearchResults();
        }
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = this.value.trim();
            if (query) {
                performSearch(query);
            }
        }
    });
}

// Perform Search
function performSearch(query) {
    // Simulate search results
    const searchResults = [
        { name: 'John Nicholson', type: 'People' },
        { name: 'Web Developers Group', type: 'Groups' },
        { name: 'Social Media Marketing', type: 'Pages' },
        { name: 'JavaScript Tutorial', type: 'Posts' }
    ].filter(item => item.name.toLowerCase().includes(query.toLowerCase()));
    
    showSearchResults(searchResults);
}

// Show Search Results
function showSearchResults(results) {
    // Create search dropdown if it doesn't exist
    let searchDropdown = document.querySelector('.search-dropdown');
    if (!searchDropdown) {
        searchDropdown = document.createElement('div');
        searchDropdown.className = 'search-dropdown';
        searchDropdown.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 1000;
            max-height: 300px;
            overflow-y: auto;
            margin-top: 4px;
        `;
        document.querySelector('.search-container').appendChild(searchDropdown);
    }
    
    searchDropdown.innerHTML = results.map(result => `
        <div class="search-result-item" style="padding: 12px 16px; cursor: pointer; border-bottom: 1px solid #f0f0f0;">
            <div style="font-weight: 600; color: #1c1e21;">${result.name}</div>
            <div style="font-size: 13px; color: #65676b;">${result.type}</div>
        </div>
    `).join('');
    
    // Add click handlers
    searchDropdown.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', function() {
            const name = this.querySelector('div').textContent;
            document.querySelector('.search-input').value = name;
            clearSearchResults();
        });
    });
}

// Clear Search Results
function clearSearchResults() {
    const searchDropdown = document.querySelector('.search-dropdown');
    if (searchDropdown) {
        searchDropdown.remove();
    }
}

// Navigation Interactions
function setupNavigationInteractions() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
            
            const navText = this.querySelector('.nav-text').textContent;
            showNotification(`Navigated to ${navText}`, 'info');
        });
    });
    
    // Header icons
    const headerIcons = document.querySelectorAll('.header-icon');
    headerIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            const iconClass = this.querySelector('i').className;
            let action = 'Unknown';
            
            if (iconClass.includes('home')) action = 'Home';
            else if (iconClass.includes('bell')) action = 'Notifications';
            else if (iconClass.includes('envelope')) action = 'Messages';
            else if (iconClass.includes('video')) action = 'Video';
            
            showNotification(`${action} clicked`, 'info');
        });
    });
}

// Responsive Menu
function setupResponsiveMenu() {
    // Create mobile menu toggle button
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    mobileMenuBtn.style.cssText = `
        display: none;
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 8px;
        border-radius: 4px;
    `;
    
    // Add to header
    document.querySelector('.header-left').appendChild(mobileMenuBtn);
    
    // Toggle sidebar on mobile
    mobileMenuBtn.addEventListener('click', function() {
        const sidebar = document.querySelector('.left-sidebar');
        sidebar.classList.toggle('open');
    });
    
    // Show/hide mobile menu button based on screen size
    function checkScreenSize() {
        if (window.innerWidth <= 900) {
            mobileMenuBtn.style.display = 'block';
        } else {
            mobileMenuBtn.style.display = 'none';
            document.querySelector('.left-sidebar').classList.remove('open');
        }
    }
    
    window.addEventListener('resize', checkScreenSize);
    checkScreenSize();
}

// Story Interactions
function setupStoryInteractions() {
    const storyItems = document.querySelectorAll('.story-item');
    
    storyItems.forEach(story => {
        story.addEventListener('click', function() {
            if (this.classList.contains('create-story')) {
                showStoryModal();
            } else {
                const storyName = this.querySelector('.story-name')?.textContent || 'Story';
                viewStory(storyName);
            }
        });
    });
}

// View Story
function viewStory(storyName) {
    showNotification(`Viewing ${storyName}'s story`, 'info');
    // Here you could implement a story viewer modal
}

// Show Story Modal
function showStoryModal() {
    showNotification('Story creation modal would open here', 'info');
    // Here you could implement a story creation modal
}

// Post Interactions
function setupPostInteractions() {
    const postActions = document.querySelectorAll('.post-action');
    
    postActions.forEach(action => {
        action.addEventListener('click', function() {
            const actionType = this.querySelector('span').textContent;
            const post = this.closest('.post');
            
            if (actionType === 'Like') {
                toggleLike(this);
            } else if (actionType === 'Comment') {
                showCommentModal(post);
            } else if (actionType === 'Share') {
                sharePost(post);
            }
        });
    });
    
    // Post options
    const postOptions = document.querySelectorAll('.post-options');
    postOptions.forEach(option => {
        option.addEventListener('click', function() {
            showPostOptionsMenu(this);
        });
    });
}

// Toggle Like
function toggleLike(likeBtn) {
    const icon = likeBtn.querySelector('i');
    const span = likeBtn.querySelector('span');
    
    if (likeBtn.classList.contains('liked')) {
        likeBtn.classList.remove('liked');
        icon.style.color = '#65676b';
        span.style.color = '#65676b';
        span.textContent = 'Like';
    } else {
        likeBtn.classList.add('liked');
        icon.style.color = '#1877f2';
        span.style.color = '#1877f2';
        span.textContent = 'Liked';
    }
}

// Sidebar Interactions
function setupSidebarInteractions() {
    const shortcutItems = document.querySelectorAll('.shortcut-item');
    const contactItems = document.querySelectorAll('.contact-item');
    
    shortcutItems.forEach(item => {
        item.addEventListener('click', function() {
            const shortcutName = this.querySelector('.shortcut-text').textContent;
            showNotification(`Opening ${shortcutName}`, 'info');
        });
    });
    
    contactItems.forEach(item => {
        item.addEventListener('click', function() {
            const contactName = this.querySelector('.contact-name').textContent;
            openChat(contactName);
        });
    });
    
    // Event items
    const eventItems = document.querySelectorAll('.event-item');
    eventItems.forEach(item => {
        item.addEventListener('click', function() {
            const eventTitle = this.querySelector('.event-title').textContent;
            showNotification(`Opening ${eventTitle} event`, 'info');
        });
    });
}

// Open Chat
function openChat(contactName) {
    showNotification(`Opening chat with ${contactName}`, 'info');
    // Here you could implement a chat modal or redirect to messages
}

// Notification System
function setupNotifications() {
    // Create notification container
    const notificationContainer = document.createElement('div');
    notificationContainer.className = 'notification-container';
    notificationContainer.style.cssText = `
        position: fixed;
        top: 70px;
        right: 20px;
        z-index: 10000;
        max-width: 300px;
    `;
    document.body.appendChild(notificationContainer);
}

// Show Notification
function showNotification(message, type = 'info') {
    const container = document.querySelector('.notification-container');
    const notification = document.createElement('div');
    
    const colors = {
        success: '#42b883',
        error: '#e74c3c',
        info: '#1877f2',
        warning: '#f39c12'
    };
    
    notification.style.cssText = `
        background: ${colors[type]};
        color: white;
        padding: 12px 16px;
        border-radius: 8px;
        margin-bottom: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-size: 14px;
        font-weight: 500;
    `;
    
    notification.textContent = message;
    container.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Show Post Modal
function showPostModal(action) {
    showNotification(`${action} feature would open here`, 'info');
}

// Show Comment Modal
function showCommentModal(post) {
    showNotification('Comment modal would open here', 'info');
}

// Share Post
function sharePost(post) {
    showNotification('Share options would appear here', 'info');
}

// Show Post Options Menu
function showPostOptionsMenu(button) {
    showNotification('Post options menu would appear here', 'info');
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('.search-container')) {
        clearSearchResults();
    }
});

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Lazy loading for images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading if supported
if ('IntersectionObserver' in window) {
    setupLazyLoading();
}

// Performance monitoring
function logPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
            }, 0);
        });
    }
}

logPerformance();


// Enhanced functionality for stories, profiles, and more

// Global variables
let currentStoryIndex = 0;
let stories = [];
let currentPostId = null;
let users = {
    'john': {
        name: 'John Nicholson',
        pic: 'boy1.jpg',
        bio: 'Web Developer & UI/UX Designer',
        cover: 'https://via.placeholder.com/800x300/4267B2/ffffff?text=Cover+Photo',
        friends: 1234,
        followers: 5678,
        posts: [],
        about: {
            work: 'Tech Company',
            education: 'University',
            location: 'New York, NY',
            relationship: 'Single',
            joined: 'January 2020'
        }
    },
    'alison': {
        name: 'Alison Mina',
        pic: 'boy2.jpg',
        bio: 'Digital Marketing Specialist',
        cover: 'https://via.placeholder.com/800x300/E74C3C/ffffff?text=Cover+Photo',
        friends: 892,
        followers: 1456
    },
    'jackson': {
        name: 'Jackson Aston',
        pic: 'boy1.jpg',
        bio: 'Software Engineer',
        cover: 'myimage1.jpg',
        friends: 567,
        followers: 2341
    },
    'samona': {
        name: 'Samona Rose',
        pic: 'boy1.jpg',
        bio: 'Graphic Designer',
        cover: 'https://via.placeholder.com/800x300/F39C12/ffffff?text=Cover+Photo',
        friends: 743,
        followers: 1876
    }
};

// Initialize stories data
stories = [
    {
        id: 1,
        user: 'alison',
        type: 'text',
        content: 'Having a great day! 🌟',
        background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
        timestamp: Date.now() - 3600000
    },
    {
        id: 2,
        user: 'jackson',
        type: 'photo',
        content: 'https://via.placeholder.com/400x600/3498DB/ffffff?text=Jackson+Story',
        caption: 'Beautiful sunset today!',
        timestamp: Date.now() - 7200000
    },
    {
        id: 3,
        user: 'samona',
        type: 'text',
        content: 'Working on new designs ✨',
        background: 'linear-gradient(45deg, #667eea, #764ba2)',
        timestamp: Date.now() - 10800000
    }
];

// Modal Management
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        
        // Reset modal content
        if (modalId === 'storyModal') {
            resetStoryModal();
        } else if (modalId === 'postModal') {
            resetPostModal();
        }
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        const modalId = e.target.id;
        closeModal(modalId);
    }
});

// Story Creation Functions
function showStoryModal() {
    openModal('storyModal');
}

function selectStoryType(type) {
    // Hide all creators
    document.querySelectorAll('.story-creator').forEach(creator => {
        creator.classList.add('hidden');
    });
    
    // Remove selected class from all options
    document.querySelectorAll('.story-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Show selected creator and mark option as selected
    document.getElementById(`${type}StoryCreator`).classList.remove('hidden');
    event.target.closest('.story-option').classList.add('selected');
}

function resetStoryModal() {
    document.querySelectorAll('.story-creator').forEach(creator => {
        creator.classList.add('hidden');
    });
    document.querySelectorAll('.story-option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Reset form fields
    document.getElementById('storyText').value = '';
    document.getElementById('photoStoryCaption').value = '';
    document.getElementById('videoStoryCaption').value = '';
    
    // Reset file inputs
    document.getElementById('storyPhoto').value = '';
    document.getElementById('storyVideo').value = '';
    
    // Hide previews
    document.getElementById('storyPhotoPreview').classList.add('hidden');
    document.getElementById('storyVideoPreview').classList.add('hidden');
}

// Background selection for text stories
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.bg-option').forEach(option => {
        option.addEventListener('click', function() {
            const bg = this.dataset.bg;
            const preview = document.querySelector('.text-story-preview');
            
            // Remove selected class from all options
            document.querySelectorAll('.bg-option').forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            
            // Apply background
            const backgrounds = {
                'gradient1': 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
                'gradient2': 'linear-gradient(45deg, #667eea, #764ba2)',
                'gradient3': 'linear-gradient(45deg, #f093fb, #f5576c)',
                'gradient4': 'linear-gradient(45deg, #4facfe, #00f2fe)'
            };
            
            preview.style.background = backgrounds[bg];
        });
    });
        // Post media file input handling
    document.getElementById('postMedia').addEventListener('change', function(e) {
        const files = Array.from(e.target.files);
        const preview = document.getElementById('postMediaPreview');
        
        if (files.length > 0) {
            preview.innerHTML = '';
            preview.classList.add('has-content');
            
            files.forEach((file, index) => {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const mediaItem = document.createElement('div');
                    mediaItem.className = 'media-item';
                    
                    let mediaElement;
                    if (file.type.startsWith('image/')) {
                        mediaElement = document.createElement('img');
                        mediaElement.src = e.target.result;
                        mediaElement.alt = `Uploaded image ${index + 1}`;
                    } else if (file.type.startsWith('video/')) {
                        mediaElement = document.createElement('video');
                        mediaElement.src = e.target.result;
                        mediaElement.controls = true;
                    }
                    
                    if (mediaElement) {
                        const removeBtn = document.createElement('button');
                        removeBtn.className = 'remove-media';
                        removeBtn.innerHTML = '×';
                        removeBtn.onclick = function() {
                            mediaItem.remove();
                            if (preview.children.length === 0) {
                                preview.classList.remove('has-content');
                            }
                        };
                        
                        mediaItem.appendChild(mediaElement);
                        mediaItem.appendChild(removeBtn);
                        preview.appendChild(mediaItem);
                    }
                };
                reader.readAsDataURL(file);
            });
        } else {
            preview.classList.remove('has-content');
        }
    });
    
    // Story photo upload handling
    document.getElementById('storyPhoto').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const preview = document.getElementById('storyPhotoPreview');
                preview.src = e.target.result;
                preview.classList.remove('hidden');
                document.querySelector('#photoStoryCreator .upload-placeholder').style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    });
    
    document.getElementById('storyVideo').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const preview = document.getElementById('storyVideoPreview');
                preview.src = e.target.result;
                preview.classList.remove('hidden');
                document.querySelector('#videoStoryCreator .upload-placeholder').style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    });
});

function publishStory() {
    const selectedType = document.querySelector('.story-option.selected');
    if (!selectedType) {
        showToast('Please select a story type', 'warning');
        return;
    }
    
    const type = selectedType.querySelector('span').textContent.toLowerCase().split(' ')[0];
    let storyData = {
        id: Date.now(),
        user: 'john',
        type: type,
        timestamp: Date.now()
    };
    
    if (type === 'text') {
        const text = document.getElementById('storyText').value.trim();
        if (!text) {
            showToast('Please enter some text for your story', 'warning');
            return;
        }
        storyData.content = text;
        storyData.background = document.querySelector('.text-story-preview').style.background;
    } else if (type === 'photo') {
        const file = document.getElementById('storyPhoto').files[0];
        if (!file) {
            showToast('Please select a photo', 'warning');
            return;
        }
        storyData.content = document.getElementById('storyPhotoPreview').src;
        storyData.caption = document.getElementById('photoStoryCaption').value.trim();
    } else if (type === 'video') {
        const file = document.getElementById('storyVideo').files[0];
        if (!file) {
            showToast('Please select a video', 'warning');
            return;
        }
        storyData.content = document.getElementById('storyVideoPreview').src;
        storyData.caption = document.getElementById('videoStoryCaption').value.trim();
    }
    
    // Add story to beginning of stories array
    stories.unshift(storyData);
    
    // Update stories display
    updateStoriesDisplay();
    
    closeModal('storyModal');
    showToast('Story published successfully!', 'success');
}

function updateStoriesDisplay() {
    // This would update the stories section in the main feed
    // For now, we'll just show a notification
    console.log('Stories updated:', stories);
}

// Story Viewing Functions
function viewStory(storyName) {
    const storyIndex = stories.findIndex(story => users[story.user]?.name === storyName);
    if (storyIndex !== -1) {
        currentStoryIndex = storyIndex;
        showStoryViewer();
    }
}

function showStoryViewer() {
    const story = stories[currentStoryIndex];
    if (!story) return;
    
    const user = users[story.user];
    if (!user) return;
    
    // Update story viewer content
    document.getElementById('storyUserPic').src = user.pic;
    document.getElementById('storyUserName').textContent = user.name;
    document.getElementById('storyTime').textContent = formatTime(story.timestamp);
    
    const storyContent = document.getElementById('storyContent');
    
    if (story.type === 'text') {
        storyContent.innerHTML = `
            <div style="
                background: ${story.background};
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 40px;
                box-sizing: border-box;
            ">
                <div style="
                    color: white;
                    font-size: 24px;
                    font-weight: bold;
                    text-align: center;
                    text-shadow: 0 2px 4px rgba(0,0,0,0.3);
                ">${story.content}</div>
            </div>
        `;
    } else if (story.type === 'photo') {
        storyContent.innerHTML = `
            <img src="${story.content}" alt="Story" style="width: 100%; height: 100%; object-fit: cover;">
            ${story.caption ? `<div style="position: absolute; bottom: 60px; left: 16px; right: 16px; color: white; text-align: center; font-size: 16px; text-shadow: 0 2px 4px rgba(0,0,0,0.8);">${story.caption}</div>` : ''}
        `;
    } else if (story.type === 'video') {
        storyContent.innerHTML = `
            <video src="${story.content}" style="width: 100%; height: 100%; object-fit: cover;" autoplay muted loop></video>
            ${story.caption ? `<div style="position: absolute; bottom: 60px; left: 16px; right: 16px; color: white; text-align: center; font-size: 16px; text-shadow: 0 2px 4px rgba(0,0,0,0.8);">${story.caption}</div>` : ''}
        `;
    }
    
    openModal('storyViewerModal');
    startStoryProgress();
}

function startStoryProgress() {
    const progressBar = document.querySelector('.progress-fill');
    progressBar.style.width = '0%';
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += 1;
        progressBar.style.width = progress + '%';
        
        if (progress >= 100) {
            clearInterval(interval);
            nextStory();
        }
    }, 50); // 5 second story duration
    
    // Store interval for cleanup
    progressBar.dataset.interval = interval;
}

function previousStory() {
    if (currentStoryIndex > 0) {
        currentStoryIndex--;
        showStoryViewer();
    }
}

function nextStory() {
    if (currentStoryIndex < stories.length - 1) {
        currentStoryIndex++;
        showStoryViewer();
    } else {
        closeModal('storyViewerModal');
    }
}

// Profile Functions
function showProfile(username) {
    const user = users[username];
    if (!user) return;
    
    // Update profile modal content
    document.getElementById('profilePicture').src = user.pic;
    document.getElementById('profileName').textContent = user.name;
    document.getElementById('profileBio').textContent = user.bio || '';
    document.getElementById('profileCover').src = user.cover;
    document.getElementById('friendsCount').textContent = user.friends || 0;
    document.getElementById('followersCount').textContent = user.followers || 0;
    
    // Load profile tabs content
    loadProfilePosts(username);
    loadProfileAbout(user);
    loadProfileFriends(username);
    loadProfilePhotos(username);
    
    openModal('profileModal');
}

function showProfileTab(tabName) {
    // Remove active class from all tabs and content
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to selected tab and content
    event.target.classList.add('active');
    document.getElementById(`profile${tabName.charAt(0).toUpperCase() + tabName.slice(1)}`).classList.add('active');
}

function loadProfilePosts(username) {
    const postsContainer = document.querySelector('.profile-posts-list');
    // This would load actual posts from the user
    postsContainer.innerHTML = `
        <div class="post">
            <div class="post-header">
                <img src="${users[username].pic}" alt="${users[username].name}" class="post-author-pic">
                <div class="post-author-info">
                    <h4 class="post-author-name">${users[username].name}</h4>
                    <p class="post-time">2 hours ago</p>
                </div>
            </div>
            <div class="post-content">
                <p class="post-text">Just finished working on an amazing project! Excited to share it with everyone soon. 🚀</p>
            </div>
            <div class="post-actions-bar">
                <button class="post-action like"><i class="fas fa-thumbs-up"></i><span>Like</span></button>
                <button class="post-action comment"><i class="fas fa-comment"></i><span>Comment</span></button>
                <button class="post-action share"><i class="fas fa-share"></i><span>Share</span></button>
            </div>
        </div>
    `;
}

function loadProfileAbout(user) {
    const aboutSection = document.querySelector('#profileAbout .about-section');
    aboutSection.innerHTML = `
        <h4>About</h4>
        <div class="about-item">
            <i class="fas fa-briefcase"></i>
            <span>Works at <strong>${user.about?.work || 'Not specified'}</strong></span>
        </div>
        <div class="about-item">
            <i class="fas fa-graduation-cap"></i>
            <span>Studied at <strong>${user.about?.education || 'Not specified'}</strong></span>
        </div>
        <div class="about-item">
            <i class="fas fa-map-marker-alt"></i>
            <span>Lives in <strong>${user.about?.location || 'Not specified'}</strong></span>
        </div>
        <div class="about-item">
            <i class="fas fa-heart"></i>
            <span>${user.about?.relationship || 'Not specified'}</span>
        </div>
        <div class="about-item">
            <i class="fas fa-calendar-alt"></i>
            <span>Joined <strong>${user.about?.joined || 'Unknown'}</strong></span>
        </div>
    `;
}

function loadProfileFriends(username) {
    const friendsGrid = document.querySelector('.friends-grid');
    const friendsList = Object.keys(users).filter(key => key !== username).slice(0, 6);
    
    friendsGrid.innerHTML = friendsList.map(friendKey => {
        const friend = users[friendKey];
        return `
            <div class="friend-card" onclick="showProfile('${friendKey}')">
                <img src="${friend.pic}" alt="${friend.name}">
                <h5>${friend.name}</h5>
            </div>
        `;
    }).join('');
}

function loadProfilePhotos(username) {
    const photosGrid = document.querySelector('.photos-grid');
    // Generate some sample photos
    const photos = Array.from({length: 9}, (_, i) => 
        `https://via.placeholder.com/200x200/4267B2/ffffff?text=Photo+${i + 1}`
    );
    
    photosGrid.innerHTML = photos.map(photo => `
        <div class="photo-item">
            <img src="${photo}" alt="Photo">
        </div>
    `).join('');
}

// Enhanced Post Creation
function showPostModal(action) {
    if (action) {
        // Pre-select the action type
        const postContent = document.getElementById('postContent');
        if (action === 'Live Video') {
            postContent.placeholder = "What would you like to share in your live video?";
        } else if (action === 'Photo/Video') {
            postContent.placeholder = "Say something about this photo/video...";
            // Trigger file input
            setTimeout(() => document.getElementById('postMedia').click(), 100);
        } else if (action === 'Feeling/Activity') {
            postContent.placeholder = "How are you feeling or what are you doing?";
        }
    }
    openModal('postModal');
}

function addToPost(type) {
    if (type === 'photo') {
        document.getElementById('postMedia').click();
    } else if (type === 'tag') {
        showToast('Tag people feature would open here', 'info');
    } else if (type === 'feeling') {
        showToast('Feeling/Activity selector would open here', 'info');
    } else if (type === 'location') {
        showToast('Location picker would open here', 'info');
    }
}

function resetPostModal() {
    document.getElementById('postContent').value = '';
    document.getElementById('postContent').placeholder = "What's on your mind, John?";
    document.getElementById('postMediaPreview').innerHTML = '';
    document.getElementById('postMedia').value = '';
}

function publishPost() {
    const content = document.getElementById('postContent').value.trim();
    const mediaFiles = document.getElementById('postMedia').files;
    
    if (!content && mediaFiles.length === 0) {
        showToast('Please write something or add media to share', 'warning');
        return;
    }
    
    // Collect media data
    const mediaData = [];
    const mediaPreview = document.getElementById('postMediaPreview');
    const mediaElements = mediaPreview.querySelectorAll('img, video');
    
    mediaElements.forEach(element => {
        mediaData.push({
            type: element.tagName.toLowerCase(),
            src: element.src,
            alt: element.alt || 'Media content'
        });
    });
    
    // Create the post with content and media
    createPost(content, mediaData);
    closeModal('postModal');
}

// Comments System
function showCommentModal(post) {
    currentPostId = post.dataset.postId || Date.now();
    loadComments(currentPostId);
    openModal('commentsModal');
}

function loadComments(postId) {
    const commentsList = document.getElementById('commentsList');
    
    // Sample comments data
    const comments = [
        {
            id: 1,
            user: 'alison',
            text: 'you can make her correct',
            timestamp: Date.now() - 3600000,
            likes: 5
        },
        {
            id: 2,
            user: 'jackson',
            text: 'i dont think she should be the wife of living!',
            timestamp: Date.now() - 1800000,
            likes: 3
        },
        {
            id: 3,
            user: 'samona',
            text: 'so beautiful but looks stubborn 👏',
            timestamp: Date.now() - 900000,
            likes: 2
        }
    ];
    
    commentsList.innerHTML = comments.map(comment => {
        const user = users[comment.user];
        return `
            <div class="comment-item">
                <img src="${user.pic}" alt="${user.name}" class="comment-user-pic">
                <div class="comment-content">
                    <div class="comment-bubble">
                        <div class="comment-author">${user.name}</div>
                        <p class="comment-text">${comment.text}</p>
                    </div>
                    <div class="comment-actions">
                        <span class="comment-action" onclick="likeComment(${comment.id})">Like</span>
                        <span class="comment-action" onclick="replyToComment(${comment.id})">Reply</span>
                        <span class="comment-action">${formatTime(comment.timestamp)}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function submitComment() {
    const commentInput = document.getElementById('commentInput');
    const text = commentInput.value.trim();
    
    if (!text) return;
    
    // Add comment to the list
    const commentsList = document.getElementById('commentsList');
    const newComment = `
        <div class="comment-item">
            <img src="${users.john.pic}" alt="${users.john.name}" class="comment-user-pic">
            <div class="comment-content">
                <div class="comment-bubble">
                    <div class="comment-author">${users.john.name}</div>
                    <p class="comment-text">${text}</p>
                </div>
                <div class="comment-actions">
                    <span class="comment-action">Like</span>
                    <span class="comment-action">Reply</span>
                    <span class="comment-action">Just now</span>
                </div>
            </div>
        </div>
    `;
    
    commentsList.insertAdjacentHTML('beforeend', newComment);
    commentInput.value = '';
    
    // Scroll to bottom
    commentsList.scrollTop = commentsList.scrollHeight;
    
    showToast('Comment added!', 'success');
}

function likeComment(commentId) {
    showToast('Comment liked!', 'success');
}

function replyToComment(commentId) {
    const commentInput = document.getElementById('commentInput');
    commentInput.focus();
    commentInput.placeholder = 'Write a reply...';
}

// Enhanced Toast System
function showToast(message, type = 'info', title = null) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    toast.innerHTML = `
        <i class="toast-icon ${icons[type]}"></i>
        <div class="toast-content">
            ${title ? `<div class="toast-title">${title}</div>` : ''}
            <p class="toast-message">${message}</p>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">&times;</button>
    `;
    
    container.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Auto remove after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, 4000);
}

// Utility Functions
function formatTime(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    return new Date(timestamp).toLocaleDateString();
}

// Enhanced event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Update existing story interactions
    const storyItems = document.querySelectorAll('.story-item');
    storyItems.forEach(story => {
        story.addEventListener('click', function() {
            if (this.classList.contains('create-story')) {
                showStoryModal();
            } else {
                const storyName = this.querySelector('.story-name')?.textContent;
                if (storyName) {
                    viewStory(storyName);
                }
            }
        });
    });
    
    // Add profile click handlers
    document.querySelectorAll('.post-author-pic, .post-author-name').forEach(element => {
        element.addEventListener('click', function() {
            showProfile('john'); // Default to john for demo
        });
    });
    
    // Add enhanced post creation
    document.querySelector('.post-input').addEventListener('click', function() {
        showPostModal();
    });
    
    // Comment input enter key
    document.addEventListener('keypress', function(e) {
        if (e.target.id === 'commentInput' && e.key === 'Enter') {
            submitComment();
        }
    });
    
    // File upload preview for post modal
    document.getElementById('postMedia').addEventListener('change', function(e) {
        const files = Array.from(e.target.files);
        const preview = document.getElementById('postMediaPreview');
        
        preview.innerHTML = files.map(file => {
            const url = URL.createObjectURL(file);
            if (file.type.startsWith('image/')) {
                return `<img src="${url}" alt="Preview" style="max-width: 100%; max-height: 200px; border-radius: 8px; margin: 4px;">`;
            } else if (file.type.startsWith('video/')) {
                return `<video src="${url}" controls style="max-width: 100%; max-height: 200px; border-radius: 8px; margin: 4px;"></video>`;
            }
            return '';
        }).join('');
    });
});

// Initialize enhanced features
function initializeEnhancedFeatures() {
    console.log('Enhanced features initialized');
    
    // Add sample data
    users.john.posts = [
        {
            id: 1,
            content: 'Just finished working on an amazing project!',
            timestamp: Date.now() - 7200000,
            likes: 15,
            comments: 3
        }
    ];
    
    // Update stories display
    updateStoriesDisplay();
}

// Call initialization
initializeEnhancedFeatures();


// Enhanced Interactive Features

// Global state for new features
let notifications = [];
let friendRequests = [];
let conversations = [];
let currentConversation = null;
let photos = [];
let currentPhotoIndex = 0;
let settings = {
    theme: 'light',
    language: 'en',
    autoplayVideos: true,
    postPrivacy: 'public',
    friendRequestPrivacy: 'everyone',
    showOnlineStatus: true,
    emailNotifications: true,
    pushNotifications: true,
    soundNotifications: false
};

// Initialize sample data
function initializeSampleData() {
    // Sample notifications
    notifications = [
        {
            id: 1,
            user: 'alison',
            type: 'like',
            text: 'Alison Mina liked your post',
            timestamp: Date.now() - 1800000,
            read: false
        },
        {
            id: 2,
            user: 'jackson',
            type: 'comment',
            text: 'Jackson Aston commented on your post',
            timestamp: Date.now() - 3600000,
            read: false
        },
        {
            id: 3,
            user: 'samona',
            type: 'friend_request',
            text: 'Samona Rose sent you a friend request',
            timestamp: Date.now() - 7200000,
            read: true
        }
    ];
    
    // Sample friend requests
    friendRequests = [
        {
            id: 1,
            user: 'samona',
            mutualFriends: 5,
            timestamp: Date.now() - 86400000
        },
        {
            id: 2,
            user: 'jackson',
            mutualFriends: 12,
            timestamp: Date.now() - 172800000
        }
    ];
    
    // Sample conversations
    conversations = [
        {
            id: 1,
            user: 'alison',
            lastMessage: 'Hey! How are you doing?',
            timestamp: Date.now() - 1800000,
            unread: 2,
            messages: [
                { id: 1, sender: 'alison', text: 'Hey! How are you doing?', timestamp: Date.now() - 1800000 },
                { id: 2, sender: 'john', text: "I'm doing great! Thanks for asking 😊", timestamp: Date.now() - 1200000 }
            ]
        },
        {
            id: 2,
            user: 'jackson',
            lastMessage: 'Did you see the latest project updates?',
            timestamp: Date.now() - 3600000,
            unread: 0,
            messages: [
                { id: 1, sender: 'jackson', text: 'Did you see the latest project updates?', timestamp: Date.now() - 3600000 },
                { id: 2, sender: 'john', text: 'Yes, looks great!', timestamp: Date.now() - 3000000 }
            ]
        },
        {
            id: 3,
            user: 'samona',
            lastMessage: 'Thanks for the design feedback!',
            timestamp: Date.now() - 7200000,
            unread: 0,
            messages: [
                { id: 1, sender: 'samona', text: 'Thanks for the design feedback!', timestamp: Date.now() - 7200000 },
                { id: 2, sender: 'john', text: 'You\'re welcome! Keep up the great work.', timestamp: Date.now() - 6600000 }
            ]
        }
    ];
    
    // Sample photos
    photos = [
        'https://via.placeholder.com/800x600/4267B2/ffffff?text=Photo+1',
        'https://via.placeholder.com/800x600/E74C3C/ffffff?text=Photo+2',
        'https://via.placeholder.com/800x600/2ECC71/ffffff?text=Photo+3',
        'https://via.placeholder.com/800x600/F39C12/ffffff?text=Photo+4'
    ];
}

// Notifications System
function toggleNotifications() {
    const dropdown = document.getElementById('notificationsDropdown');
    const isHidden = dropdown.classList.contains('hidden');
    
    // Close other dropdowns
    closeAllDropdowns();
    
    if (isHidden) {
        loadNotifications();
        dropdown.classList.remove('hidden');
    } else {
        dropdown.classList.add('hidden');
    }
}

function loadNotifications() {
    const notificationsList = document.getElementById('notificationsList');
    
    notificationsList.innerHTML = notifications.map(notification => {
        const user = users[notification.user];
        const timeAgo = formatTime(notification.timestamp);
        
        return `
            <div class="notification-item ${!notification.read ? 'unread' : ''}" onclick="handleNotificationClick(${notification.id})">
                <img src="${user.pic}" alt="${user.name}" class="notification-pic">
                <div class="notification-content">
                    <div class="notification-text">${notification.text}</div>
                    <div class="notification-time">${timeAgo}</div>
                </div>
            </div>
        `;
    }).join('');
}

function handleNotificationClick(notificationId) {
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
        notification.read = true;
        
        // Handle different notification types
        if (notification.type === 'friend_request') {
            showFriendRequests();
        } else if (notification.type === 'like' || notification.type === 'comment') {
            showToast('Navigating to post...', 'info');
        }
        
        // Update notification display
        loadNotifications();
        updateNotificationBadge();
    }
}

function markAllNotificationsRead() {
    notifications.forEach(n => n.read = true);
    loadNotifications();
    updateNotificationBadge();
    showToast('All notifications marked as read', 'success');
}

function updateNotificationBadge() {
    const badge = document.querySelector('.header-icon .notification-badge');
    const unreadCount = notifications.filter(n => !n.read).length;
    
    if (badge) {
        badge.textContent = unreadCount;
        badge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
}

function showAllNotifications() {
    showToast('All notifications page would open here', 'info');
    closeAllDropdowns();
}

// Friend Requests System
function showFriendRequests() {
    loadFriendRequests();
    openModal('friendRequestsModal');
}

function loadFriendRequests() {
    const friendRequestsList = document.getElementById('friendRequestsList');
    
    if (friendRequests.length === 0) {
        friendRequestsList.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #65676b;">
                <i class="fas fa-user-friends" style="font-size: 48px; margin-bottom: 16px;"></i>
                <p>No friend requests at the moment</p>
            </div>
        `;
        return;
    }
    
    friendRequestsList.innerHTML = friendRequests.map(request => {
        const user = users[request.user];
        const timeAgo = formatTime(request.timestamp);
        
        return `
            <div class="friend-request-item">
                <img src="${user.pic}" alt="${user.name}" class="friend-request-pic">
                <div class="friend-request-info">
                    <div class="friend-request-name">${user.name}</div>
                    <div class="friend-request-mutual">${request.mutualFriends} mutual friends</div>
                    <div class="friend-request-actions">
                        <button class="btn-accept" onclick="acceptFriendRequest(${request.id})">Accept</button>
                        <button class="btn-decline" onclick="declineFriendRequest(${request.id})">Decline</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function acceptFriendRequest(requestId) {
    const requestIndex = friendRequests.findIndex(r => r.id === requestId);
    if (requestIndex !== -1) {
        const request = friendRequests[requestIndex];
        const user = users[request.user];
        
        friendRequests.splice(requestIndex, 1);
        showToast(`You are now friends with ${user.name}!`, 'success');
        loadFriendRequests();
    }
}

function declineFriendRequest(requestId) {
    const requestIndex = friendRequests.findIndex(r => r.id === requestId);
    if (requestIndex !== -1) {
        friendRequests.splice(requestIndex, 1);
        showToast('Friend request declined', 'info');
        loadFriendRequests();
    }
}

// Messages System
function showMessages() {
    loadConversations();
    openModal('messagesModal');
}

function loadConversations() {
    const conversationsList = document.getElementById('conversationsList');
    
    conversationsList.innerHTML = conversations.map(conversation => {
        const user = users[conversation.user];
        const timeAgo = formatTime(conversation.timestamp);
        
        return `
            <div class="conversation-item" onclick="selectConversation(${conversation.id})">
                <img src="${user.pic}" alt="${user.name}" class="conversation-pic">
                <div class="conversation-info">
                    <div class="conversation-name">${user.name}</div>
                    <div class="conversation-preview">${conversation.lastMessage}</div>
                </div>
                <div class="conversation-time">${timeAgo}</div>
                ${conversation.unread > 0 ? `<div class="unread-badge">${conversation.unread}</div>` : ''}
            </div>
        `;
    }).join('');
}

function selectConversation(conversationId) {
    currentConversation = conversations.find(c => c.id === conversationId);
    if (currentConversation) {
        // Mark as read
        currentConversation.unread = 0;
        
        // Update UI
        document.querySelectorAll('.conversation-item').forEach(item => {
            item.classList.remove('active');
        });
        event.target.closest('.conversation-item').classList.add('active');
        
        loadChatMessages();
    }
}

function loadChatMessages() {
    const chatArea = document.getElementById('chatArea');
    const user = users[currentConversation.user];
    
    chatArea.innerHTML = `
        <div class="chat-header">
            <img src="${user.pic}" alt="${user.name}" class="conversation-pic">
            <div class="conversation-info">
                <div class="conversation-name">${user.name}</div>
                <div class="online-status">Active now</div>
            </div>
        </div>
        <div class="chat-messages" id="currentChatMessages">
            ${currentConversation.messages.map(message => `
                <div class="chat-message ${message.sender === 'john' ? 'sent' : 'received'}">
                    <div class="chat-message-bubble">${message.text}</div>
                </div>
            `).join('')}
        </div>
        <div class="chat-input">
            <input type="text" id="messageInput" placeholder="Type a message..." onkeypress="handleMessageKeyPress(event)">
            <button class="chat-send-btn" onclick="sendMessage()">
                <i class="fas fa-paper-plane"></i>
            </button>
        </div>
    `;
    
    // Scroll to bottom
    const messagesContainer = document.getElementById('currentChatMessages');
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function handleMessageKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const text = messageInput.value.trim();
    
    if (!text || !currentConversation) return;
    
    // Add message to conversation
    const newMessage = {
        id: Date.now(),
        sender: 'john',
        text: text,
        timestamp: Date.now()
    };
    
    currentConversation.messages.push(newMessage);
    currentConversation.lastMessage = text;
    currentConversation.timestamp = Date.now();
    
    // Update UI
    const messagesContainer = document.getElementById('currentChatMessages');
    messagesContainer.insertAdjacentHTML('beforeend', `
        <div class="chat-message sent">
            <div class="chat-message-bubble">${text}</div>
        </div>
    `);
    
    messageInput.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Simulate response after 2 seconds
    setTimeout(() => {
        const responses = [
            "That's great!",
            "Thanks for letting me know!",
            "Sounds good 👍",
            "I'll check it out!",
            "Awesome!"
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        const responseMessage = {
            id: Date.now(),
            sender: currentConversation.user,
            text: randomResponse,
            timestamp: Date.now()
        };
        
        currentConversation.messages.push(responseMessage);
        
        messagesContainer.insertAdjacentHTML('beforeend', `
            <div class="chat-message received">
                <div class="chat-message-bubble">${randomResponse}</div>
            </div>
        `);
        
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 2000);
}

// User Profile Dropdown
function toggleUserProfileDropdown() {
    const dropdown = document.getElementById('userProfileDropdown');
    const isHidden = dropdown.classList.contains('hidden');
    
    closeAllDropdowns();
    
    if (isHidden) {
        dropdown.classList.remove('hidden');
    } else {
        dropdown.classList.add('hidden');
    }
}

function showHelp() {
    showToast('Help & Support page would open here', 'info');
    closeAllDropdowns();
}

function logout() {
    showToast('Logging out...', 'info');
    closeAllDropdowns();
    // Simulate logout
    setTimeout(() => {
        showToast('You have been logged out', 'success');
    }, 1000);
}

// Photo Viewer
function openPhotoViewer(photoSrc, photoIndex = 0) {
    currentPhotoIndex = photoIndex;
    document.getElementById('photoViewerImage').src = photoSrc;
    openModal('photoViewerModal');
}

function previousPhoto() {
    if (currentPhotoIndex > 0) {
        currentPhotoIndex--;
        document.getElementById('photoViewerImage').src = photos[currentPhotoIndex];
    }
}

function nextPhoto() {
    if (currentPhotoIndex < photos.length - 1) {
        currentPhotoIndex++;
        document.getElementById('photoViewerImage').src = photos[currentPhotoIndex];
    }
}

// Settings System
function showSettingsTab(tabName) {
    // Remove active class from all tabs and content
    document.querySelectorAll('.settings-tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.settings-tab-content').forEach(content => content.classList.remove('active'));
    
    // Add active class to selected tab and content
    event.target.classList.add('active');
    document.getElementById(`${tabName}Settings`).classList.add('active');
}

function saveSettings() {
    // Collect settings from form
    settings.theme = document.getElementById('themeSelector').value;
    settings.language = document.getElementById('languageSelector').value;
    settings.autoplayVideos = document.getElementById('autoplayVideos').checked;
    settings.postPrivacy = document.getElementById('postPrivacy').value;
    settings.friendRequestPrivacy = document.getElementById('friendRequestPrivacy').value;
    settings.showOnlineStatus = document.getElementById('showOnlineStatus').checked;
    settings.emailNotifications = document.getElementById('emailNotifications').checked;
    settings.pushNotifications = document.getElementById('pushNotifications').checked;
    settings.soundNotifications = document.getElementById('soundNotifications').checked;
    
    // Apply theme
    applyTheme(settings.theme);
    
    closeModal('settingsModal');
    showToast('Settings saved successfully!', 'success');
}

function applyTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
}

// Live Chat Widget
function toggleChatWidget() {
    const widget = document.getElementById('liveChatWidget');
    widget.classList.toggle('collapsed');
}

function sendChatMessage() {
    const input = document.getElementById('chatWidgetInput');
    const text = input.value.trim();
    
    if (!text) return;
    
    const messagesContainer = document.getElementById('chatWidgetMessages');
    
    // Add sent message
    messagesContainer.insertAdjacentHTML('beforeend', `
        <div class="chat-message sent">
            <p>${text}</p>
            <span class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
        </div>
    `);
    
    input.value = '';
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Simulate response
    setTimeout(() => {
        const responses = [
            "That's interesting!",
            "I see what you mean",
            "Thanks for sharing!",
            "Let me think about that",
            "Good point!"
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        messagesContainer.insertAdjacentHTML('beforeend', `
            <div class="chat-message received">
                <p>${randomResponse}</p>
                <span class="message-time">${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
            </div>
        `);
        
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1500);
}

// Utility Functions
function closeAllDropdowns() {
    document.getElementById('notificationsDropdown').classList.add('hidden');
    document.getElementById('userProfileDropdown').classList.add('hidden');
}

// Enhanced Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize sample data
    initializeSampleData();
    
    // Update notification badge
    updateNotificationBadge();
    
    // Header icon click handlers
    document.querySelectorAll('.header-icon').forEach((icon, index) => {
        icon.addEventListener('click', function() {
            const iconType = this.querySelector('i').className;
            
            if (iconType.includes('bell')) {
                toggleNotifications();
            } else if (iconType.includes('envelope')) {
                showMessages();
            } else if (iconType.includes('video')) {
                showToast('Video call feature would open here', 'info');
            }
        });
    });
    
    // User profile click handler
    document.querySelector('.user-profile').addEventListener('click', function() {
        toggleUserProfileDropdown();
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.header-icon') && !e.target.closest('.notifications-dropdown')) {
            document.getElementById('notificationsDropdown').classList.add('hidden');
        }
        
        if (!e.target.closest('.user-profile') && !e.target.closest('.user-profile-dropdown')) {
            document.getElementById('userProfileDropdown').classList.add('hidden');
        }
    });
    
    // Chat widget input enter key
    document.getElementById('chatWidgetInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendChatMessage();
        }
    });
    
    // Photo click handlers
    document.querySelectorAll('.photo-item img').forEach((img, index) => {
        img.addEventListener('click', function() {
            openPhotoViewer(this.src, index);
        });
    });
    
    // Load settings values
    document.getElementById('themeSelector').value = settings.theme;
    document.getElementById('languageSelector').value = settings.language;
    document.getElementById('autoplayVideos').checked = settings.autoplayVideos;
    document.getElementById('postPrivacy').value = settings.postPrivacy;
    document.getElementById('friendRequestPrivacy').value = settings.friendRequestPrivacy;
    document.getElementById('showOnlineStatus').checked = settings.showOnlineStatus;
    document.getElementById('emailNotifications').checked = settings.emailNotifications;
    document.getElementById('pushNotifications').checked = settings.pushNotifications;
    document.getElementById('soundNotifications').checked = settings.soundNotifications;
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Escape key to close modals
    if (e.key === 'Escape') {
        const openModal = document.querySelector('.modal.show');
        if (openModal) {
            closeModal(openModal.id);
        }
        closeAllDropdowns();
    }
    
    // Ctrl/Cmd + M for messages
    if ((e.ctrlKey || e.metaKey) && e.key === 'm') {
        e.preventDefault();
        showMessages();
    }
    
    // Ctrl/Cmd + N for notifications
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        toggleNotifications();
    }
});

// Initialize enhanced features
console.log('Enhanced interactive features loaded successfully!');
