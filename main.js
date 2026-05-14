// ===== MOBILE MENU SCRIPT =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const adminBtn = document.querySelector('[title="Admin Panel (Ctrl+Shift+A)"]');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
});

function closeMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
}

function redirectHome() {
     window.scrollTo({ top: 0, behavior: 'smooth' });
     // Remove any hash and scroll to top
     history.replaceState(null, '', window.location.pathname + window.location.search);
     const homeSection = document.getElementById('home');
     if (homeSection) {
         homeSection.scrollIntoView({ behavior: 'smooth' });
     }
 }

document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
    }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar ul li a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 120) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ===== BOOKING PAGE FUNCTIONS =====
function showBookingPage() {
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div id="booking-modal" style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;overflow-y:auto;">
            <div style="background:#fff;padding:30px;border-radius:12px;max-width:500px;width:100%;max-height:90vh;overflow-y:auto;">
                <h3 style="margin-bottom:20px;color:#1a1a2e;">Book Your Appointment</h3>
                <p style="margin-bottom:20px;color:#666;font-size:0.95rem;">Fill in your details and choose your preferred payment method</p>
                
                <form id="booking-form-modal">
                    <div style="margin-bottom:15px;">
                        <label style="display:block;margin-bottom:6px;font-weight:600;color:#1a1a2e;">Full Name *</label>
                        <input type="text" id="client-name" required style="width:100%;padding:12px;border:1px solid #ddd;border-radius:6px;font-size:1rem;">
                    </div>
                    <div style="margin-bottom:15px;">
                        <label style="display:block;margin-bottom:6px;font-weight:600;color:#1a1a2e;">Email Address *</label>
                        <input type="email" id="client-email" required style="width:100%;padding:12px;border:1px solid #ddd;border-radius:6px;font-size:1rem;">
                    </div>
                    <div style="margin-bottom:15px;">
                        <label style="display:block;margin-bottom:6px;font-weight:600;color:#1a1a2e;">Phone Number *</label>
                        <input type="tel" id="client-phone" required style="width:100%;padding:12px;border:1px solid #ddd;border-radius:6px;font-size:1rem;">
                    </div>
                    <div style="margin-bottom:15px;">
                        <label style="display:block;margin-bottom:6px;font-weight:600;color:#1a1a2e;">Case Type</label>
                        <select id="case-type" style="width:100%;padding:12px;border:1px solid #ddd;border-radius:6px;font-size:1rem;background:#fff;">
                            <option value="">Select a service</option>
                            <option>Criminal Law</option>
                            <option>Family Law</option>
                            <option>Corporate Law</option>
                            <option>Real Estate Law</option>
                            <option>Immigration Law</option>
                            <option>Intellectual Property</option>
                            <option>Other Legal Matter</option>
                        </select>
                    </div>
                    <div style="margin-bottom:20px;">
                        <label style="display:block;margin-bottom:10px;font-weight:600;color:#1a1a2e;">Payment Method *</label>
                        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">
                            <label style="border:2px solid #ddd;border-radius:8px;padding:12px;text-align:center;cursor:pointer;">
                                <input type="radio" name="payment" value="credit" required style="margin-bottom:6px;">
                                <div>💳 Credit Card</div>
                            </label>
                            <label style="border:2px solid #ddd;border-radius:8px;padding:12px;text-align:center;cursor:pointer;">
                                <input type="radio" name="payment" value="paypal">
                                <div>🅿️ PayPal</div>
                            </label>
                            <label style="border:2px solid #ddd;border-radius:8px;padding:12px;text-align:center;cursor:pointer;">
                                <input type="radio" name="payment" value="bank">
                                <div>🏦 Bank Transfer</div>
                            </label>
                            <label style="border:2px solid #ddd;border-radius:8px;padding:12px;text-align:center;cursor:pointer;">
                                <input type="radio" name="payment" value="cash">
                                <div>💵 Cash</div>
                            </label>
                        </div>
                    </div>
                    <div style="display:flex;gap:10px;">
                        <button type="button" onclick="hideBookingPage()" style="flex:1;background:#666;color:#fff;padding:14px;border:none;border-radius:6px;font-weight:600;cursor:pointer;">Cancel</button>
                        <button type="submit" style="flex:1;background:#e94560;color:#fff;padding:14px;border:none;border-radius:6px;font-weight:600;cursor:pointer;">Confirm Booking</button>
                    </div>
                </form>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    
    document.getElementById('booking-form-modal').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('client-name').value;
        const email = document.getElementById('client-email').value;
        const phone = document.getElementById('client-phone').value;
        const caseType = document.getElementById('case-type').value;
        const paymentMethod = document.querySelector('input[name="payment"]:checked')?.value || 'Not selected';
        
        // Store booking in localStorage
        const bookings = JSON.parse(localStorage.getItem('advocateBookings') || '[]');
        bookings.push({
            id: 'B' + Date.now(),
            name, email, phone, caseType, paymentMethod,
            date: new Date().toISOString(),
            status: 'Pending',
            notified: false
        });
        localStorage.setItem('advocateBookings', JSON.stringify(bookings));
        
        // Send notification to admin
        const notifications = JSON.parse(localStorage.getItem('advocateNotifications') || '[]');
        notifications.push({
            id: 'N' + Date.now(),
            type: 'booking',
            title: 'New Appointment Booking',
            message: `New booking from ${name} (${email}, ${phone}) for ${caseType} via ${paymentMethod}.`,
            bookingId: bookings[bookings.length - 1].id,
            date: new Date().toISOString(),
            read: false
        });
        localStorage.setItem('advocateNotifications', JSON.stringify(notifications));
        
        updateAdminBadge();
        
        alert(`Booking Confirmed!\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nCase Type: ${caseType}\nPayment: ${paymentMethod}\n\nOur legal team will contact you within 24 hours.`);
        hideBookingPage();
    });
}

function hideBookingPage() {
     const modal = document.getElementById('booking-modal');
     if (modal) modal.remove();
     redirectHome();
 }

// ===== LOCAL STORAGE PERSISTENCE =====
function saveToStorage() {
    try {
        localStorage.setItem('advocateGalleryImages', JSON.stringify(galleryImages));
        localStorage.setItem('advocateVideos', JSON.stringify(videos));
    } catch (e) {
        console.error('Failed to save to localStorage:', e);
    }
}

function loadFromStorage() {
    try {
        const savedImages = localStorage.getItem('advocateGalleryImages');
        const savedVideos = localStorage.getItem('advocateVideos');
        if (savedImages) galleryImages = JSON.parse(savedImages);
        if (savedVideos) videos = JSON.parse(savedVideos);
    } catch (e) {
        console.error('Failed to load from localStorage:', e);
    }
}

// ===== DYNAMIC GALLERY DATA =====
let galleryImages = [
    { id: 'img1', src: 'https://images.unsplash.com/photo-1506765515384-028afd38198c?w=400', alt: 'Gallery 1' },
    { id: 'img2', src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=400', alt: 'Gallery 2' },
    { id: 'img3', src: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=400', alt: 'Gallery 3' },
    { id: 'img4', src: 'https://images.unsplash.com/photo-1505747667077-fe74734be53c?w=400', alt: 'Gallery 4' },
    { id: 'img5', src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400', alt: 'Gallery 5' },
    { id: 'img6', src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400', alt: 'Gallery 6' }
];

function renderGallery() {
    const galleryGrid = document.querySelector('.gallery-grid');
    galleryGrid.innerHTML = galleryImages.map(img =>
        `<img src="${img.src}" alt="${img.alt}" data-id="${img.id}">`
    ).join('');
}

function addGalleryImage(src, alt) {
    if (!src) {
        alert('Please provide an image URL');
        return;
    }
    const newImg = { id: 'img_' + Date.now(), src: src, alt: alt || `Gallery image ${galleryImages.length + 1}` };
    galleryImages.push(newImg);
    saveToStorage();
    renderGallery();
    alert('Image added to gallery!');
    return newImg;
}

function editGalleryImage(id, newSrc, newAlt) {
    const img = galleryImages.find(i => i.id === id);
    if (img) {
        if (newSrc) img.src = newSrc;
        if (newAlt) img.alt = newAlt;
        saveToStorage();
        renderGallery();
    }
}

function deleteGalleryImage(id) {
    if (confirm('Are you sure you want to delete this image?')) {
        galleryImages = galleryImages.filter(i => i.id !== id);
        saveToStorage();
        renderGallery();
    }
}

// ===== DYNAMIC VIDEO DATA =====
let videos = [
    { id: 'criminal', title: 'Criminal Law Overview', category: 'Criminal Law', icon: '⚖️', description: 'Defending your rights in cases of theft, assault, fraud, DUI, and all criminal charges. Aggressive representation inside and outside the courtroom.' },
    { id: 'family', title: 'Family Law Explained', category: 'Family Law', icon: '👨‍👩‍👧', description: 'Divorce, child custody, alimony, adoption, and domestic disputes handled with compassion and expertise. Your family\'s future matters to us.' },
    { id: 'corporate', title: 'Corporate Law Guide', category: 'Corporate Law', icon: '🏢', description: 'Business formation, mergers & acquisitions, contract drafting, compliance, and dispute resolution for enterprises of all sizes.' },
    { id: 'realestate', title: 'Real Estate Law', category: 'Real Estate Law', icon: '🏠', description: 'Property disputes, title transfers, lease agreements, and real estate transactions — handled with precision and care.' },
    { id: 'immigration', title: 'Immigration Law', category: 'Immigration Law', icon: '✈️', description: 'Visa applications, green cards, citizenship, deportation defense — we navigate the complex immigration system on your behalf.' },
    { id: 'intellectual', title: 'Intellectual Property', category: 'Intellectual Property', icon: '💡', description: 'Trademarks, patents, copyrights, and trade secrets protection for creators, inventors, and businesses.' }
];

function renderVideos() {
    const servicesGrid = document.querySelector('.services-grid');
    servicesGrid.innerHTML = videos.map(video => {
        const isUploaded = video.embedUrl && video.embedUrl.startsWith('data:video/');
        const videoContent = isUploaded
            ? `<video src="${video.embedUrl}" controls style="width:100%;height:100%;object-fit:cover;"></video>`
            : `<div class="video-placeholder" onclick="openVideo('${video.id}')">
                 <div class="play-btn">▶</div>
                 <p>${video.title}</p>
               </div>`;
        return `
            <div class="service-card" data-vid-id="${video.id}">
                <div class="video-wrapper">
                    ${videoContent}
                </div>
                <div class="card-body">
                    <h3>${video.icon} ${video.category}</h3>
                    <p>${video.description}</p>
                </div>
            </div>
        `;
    }).join('');
}

function addVideo(id, title, category, icon, description, embedUrl) {
    if (!id || !title || !category) {
        alert('Please provide id, title, and category');
        return;
    }
    videos.push({
        id: id,
        title: title,
        category: category,
        icon: icon || '📹',
        description: description || '',
        embedUrl: embedUrl || ''
    });
    saveToStorage();
    renderVideos();
    alert('Video added successfully!');
}

function editVideo(id, newTitle, newCategory, newIcon, newDesc, newEmbedUrl) {
    const video = videos.find(v => v.id === id);
    if (video) {
        if (newTitle) video.title = newTitle;
        if (newCategory) video.category = newCategory;
        if (newIcon) video.icon = newIcon;
        if (newDesc !== undefined) video.description = newDesc;
        if (newEmbedUrl !== undefined) video.embedUrl = newEmbedUrl;
        saveToStorage();
        renderVideos();
    }
}

function deleteVideo(id) {
    if (confirm('Are you sure you want to delete this service/video?')) {
        videos = videos.filter(v => v.id !== id);
        saveToStorage();
        renderVideos();
    }
}

function openVideo(videoId) {
    const video = videos.find(v => v.id === videoId);
    if (video && video.embedUrl) {
        const wrapper = event.target.closest('.video-wrapper');
        wrapper.innerHTML = `<iframe src="${video.embedUrl}" allowfullscreen></iframe>`;
    } else {
        alert(`Video player would open here for: ${video.title}`);
    }
}

// ===== AUTHENTICATION =====
const ADMIN_PASSWORD = 'admin123';
let isAuthenticated = false;

function showLoginModal() {
    const modal = document.createElement('div');
    modal.innerHTML = `
        <div id="login-modal" style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;">
            <div style="background:#fff;padding:30px;border-radius:12px;max-width:400px;width:100%;">
                <h3 style="margin-bottom:20px;color:#1a1a2e;">Admin Login</h3>
                <input id="admin-password" type="password" placeholder="Enter password" onkeydown="if(event.key==='Enter')checkPassword()" style="width:100%;padding:12px;margin-bottom:15px;border:1px solid #ddd;border-radius:6px;font-size:1rem;">
                <button onclick="checkPassword()" style="background:#e94560;color:#fff;padding:12px 20px;border:none;border-radius:6px;cursor:pointer;width:100%;font-weight:600;">Login</button>
                <button onclick="closeLoginModal()" style="background:#666;color:#fff;padding:10px 20px;border:none;border-radius:6px;cursor:pointer;width:100%;margin-top:8px;">Cancel</button>
                <p id="login-error" style="color:#e94560;margin-top:10px;display:none;">Incorrect password. Try again.</p>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    setTimeout(() => { const el = document.getElementById('admin-password'); if (el) el.focus(); }, 100);
}

function checkPassword() {
    const passwordEl = document.getElementById('admin-password');
    if (!passwordEl) return;
    const password = passwordEl.value;
    if (password === ADMIN_PASSWORD) {
        isAuthenticated = true;
        closeLoginModal();
        showAdminPanel();
    } else {
        const err = document.getElementById('login-error');
        if (err) err.style.display = 'block';
    }
}

function closeLoginModal() {
     const modal = document.getElementById('login-modal');
     if (modal) modal.remove();
     redirectHome();
 }

// ===== ADMIN PANEL =====
function showAdminPanel() {
    if (!isAuthenticated) {
        showLoginModal();
        return;
    }

    const bookings = JSON.parse(localStorage.getItem('advocateBookings') || '[]');
    const notifications = JSON.parse(localStorage.getItem('advocateNotifications') || '[]');

    // Mark all notifications as read
    notifications.forEach(n => n.read = true);
    localStorage.setItem('advocateNotifications', JSON.stringify(notifications));
    updateAdminBadge();

    const modal = document.createElement('div');
    modal.id = 'admin-modal';
    modal.innerHTML = `
        <div style="position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;overflow-y:auto;">
            <div style="background:#fff;padding:30px;border-radius:12px;max-width:700px;width:100%;max-height:90vh;overflow-y:auto;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;">
                    <h3 style="color:#1a1a2e;margin:0;">Admin Panel</h3>
                    <button onclick="closeAdminModal()" style="background:#e94560;color:#fff;border:none;padding:8px 16px;border-radius:6px;cursor:pointer;font-weight:600;">✕ Close</button>
                </div>

                <!-- Tabs -->
                <div style="display:flex;gap:0;margin-bottom:20px;border-bottom:2px solid #eee;">
                    <button class="admin-tab" data-tab="bookings" onclick="switchAdminTab('bookings',this)" style="padding:10px 20px;background:none;border:none;cursor:pointer;font-weight:600;color:#666;border-bottom:3px solid transparent;margin-bottom:-2px;">📋 Bookings (${bookings.length})</button>
                    <button class="admin-tab" data-tab="notifications" onclick="switchAdminTab('notifications',this)" style="padding:10px 20px;background:none;border:none;cursor:pointer;font-weight:600;color:#666;border-bottom:3px solid transparent;margin-bottom:-2px;">🔔 Notifications (${notifications.filter(n=>!n.read).length})</button>
                    <button class="admin-tab" data-tab="gallery" onclick="switchAdminTab('gallery',this)" style="padding:10px 20px;background:none;border:none;cursor:pointer;font-weight:600;color:#666;border-bottom:3px solid transparent;margin-bottom:-2px;">🖼️ Gallery</button>
                    <button class="admin-tab" data-tab="videos" onclick="switchAdminTab('videos',this)" style="padding:10px 20px;background:none;border:none;cursor:pointer;font-weight:600;color:#666;border-bottom:3px solid transparent;margin-bottom:-2px;">🎬 Videos</button>
                </div>

                <!-- Bookings Tab -->
                <div id="admin-tab-bookings" class="admin-tab-content">
                    ${bookings.length === 0 ? '<p style="color:#999;text-align:center;padding:20px;">No bookings yet.</p>' : 
                    '<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:0.9rem;">' +
                    '<tr style="background:#f0f2f5;"><th style="padding:10px;text-align:left;border-bottom:2px solid #ddd;">Name</th><th style="padding:10px;text-align:left;border-bottom:2px solid #ddd;">Email</th><th style="padding:10px;text-align:left;border-bottom:2px solid #ddd;">Phone</th><th style="padding:10px;text-align:left;border-bottom:2px solid #ddd;">Case</th><th style="padding:10px;text-align:left;border-bottom:2px solid #ddd;">Payment</th><th style="padding:10px;text-align:left;border-bottom:2px solid #ddd;">Date</th><th style="padding:10px;text-align:left;border-bottom:2px solid #ddd;">Status</th><th style="padding:10px;text-align:left;border-bottom:2px solid #ddd;">Actions</th></tr>' +
                    bookings.map(b => `<tr style="border-bottom:1px solid #eee;">
                        <td style="padding:10px;">${b.name}</td>
                        <td style="padding:10px;">${b.email}</td>
                        <td style="padding:10px;">${b.phone}</td>
                        <td style="padding:10px;">${b.caseType || 'N/A'}</td>
                        <td style="padding:10px;">${b.paymentMethod}</td>
                        <td style="padding:10px;font-size:0.8rem;">${new Date(b.date).toLocaleString()}</td>
                        <td style="padding:10px;"><select onchange="updateBookingStatus('${b.id}',this.value)" style="padding:4px 8px;border-radius:4px;border:1px solid #ccc;">
                            <option ${b.status==='Pending'?'selected':''}>Pending</option>
                            <option ${b.status==='Confirmed'?'selected':''}>Confirmed</option>
                            <option ${b.status==='Completed'?'selected':''}>Completed</option>
                            <option ${b.status==='Cancelled'?'selected':''}>Cancelled</option>
                        </select></td>
                        <td style="padding:10px;"><button onclick="deleteBooking('${b.id}')" style="background:#e94560;color:#fff;border:none;padding:6px 12px;border-radius:4px;cursor:pointer;font-size:0.8rem;">Delete</button></td>
                    </tr>`).join('') + '</table></div>'}
                </div>

                <!-- Notifications Tab -->
                <div id="admin-tab-notifications" class="admin-tab-content" style="display:none;">
                    ${notifications.length === 0 ? '<p style="color:#999;text-align:center;padding:20px;">No notifications.</p>' :
                    notifications.map(n => `<div style="padding:12px;margin-bottom:10px;background:${n.read ? '#f8f9fa' : '#fff3cd'};border-left:4px solid ${n.read ? '#ddd' : '#e94560'};border-radius:6px;">
                        <strong style="color:#1a1a2e;">${n.title}</strong>
                        <p style="margin:4px 0;color:#555;font-size:0.9rem;">${n.message}</p>
                        <small style="color:#999;">${new Date(n.date).toLocaleString()}</small>
                    </div>`).join('')}
                </div>

                <!-- Gallery Tab -->
                <div id="admin-tab-gallery" class="admin-tab-content" style="display:none;">
                    <div style="margin-bottom:16px;">
                        <h4 style="color:#0f3460;margin-bottom:10px;">Add Image via URL</h4>
                        <input id="admin-img-url" type="text" placeholder="Image URL" style="width:100%;padding:10px;margin-bottom:8px;border:1px solid #ddd;border-radius:6px;">
                        <input id="admin-img-alt" type="text" placeholder="Alt text" style="width:100%;padding:10px;margin-bottom:8px;border:1px solid #ddd;border-radius:6px;">
                        <button onclick="adminAddImage()" style="background:#e94560;color:#fff;padding:10px 20px;border:none;border-radius:6px;cursor:pointer;">Add Image</button>
                    </div>
                    <hr style="margin:16px 0;">
                    <div style="margin-bottom:16px;">
                        <h4 style="color:#0f3460;margin-bottom:10px;">Upload Image from Device</h4>
                        <input id="admin-img-upload" type="file" accept="image/*" style="width:100%;padding:10px;margin-bottom:8px;border:1px solid #ddd;border-radius:6px;">
                        <input id="admin-img-upload-alt" type="text" placeholder="Alt text" style="width:100%;padding:10px;margin-bottom:8px;border:1px solid #ddd;border-radius:6px;">
                        <button onclick="adminUploadImage()" style="background:#1a1a2e;color:#fff;padding:10px 20px;border:none;border-radius:6px;cursor:pointer;">Upload Image</button>
                    </div>
                    <hr style="margin:16px 0;">
                    <h4 style="color:#0f3460;margin-bottom:10px;">Current Gallery (${galleryImages.length} images)</h4>
                    <div id="admin-gallery-list" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;">
                        ${galleryImages.map(img => `
                            <div style="border:1px solid #ddd;border-radius:8px;overflow:hidden;position:relative;">
                                <img src="${img.src}" alt="${img.alt}" style="width:100%;height:120px;object-fit:cover;">
                                <div style="padding:6px 8px;background:#f8f9fa;">
                                    <input type="text" value="${img.alt}" onchange="editGalleryImage('${img.id}',null,this.value)" placeholder="Alt text" style="width:100%;padding:4px;font-size:0.8rem;border:1px solid #ddd;border-radius:4px;margin-bottom:4px;">
                                    <div style="display:flex;gap:4px;">
                                        <button onclick="deleteGalleryImage('${img.id}')" style="flex:1;background:#e94560;color:#fff;border:none;padding:5px;border-radius:4px;cursor:pointer;font-size:0.75rem;">Delete</button>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Videos Tab -->
                <div id="admin-tab-videos" class="admin-tab-content" style="display:none;">
                    <div style="margin-bottom:16px;">
                        <h4 style="color:#0f3460;margin-bottom:10px;">Add New Service/Video</h4>
                        <input id="admin-vid-id" type="text" placeholder="ID (unique)" style="width:100%;padding:10px;margin-bottom:6px;border:1px solid #ddd;border-radius:6px;">
                        <input id="admin-vid-title" type="text" placeholder="Video Title" style="width:100%;padding:10px;margin-bottom:6px;border:1px solid #ddd;border-radius:6px;">
                        <input id="admin-vid-category" type="text" placeholder="Category Name" style="width:100%;padding:10px;margin-bottom:6px;border:1px solid #ddd;border-radius:6px;">
                        <input id="admin-vid-icon" type="text" placeholder="Icon (emoji)" style="width:100%;padding:10px;margin-bottom:6px;border:1px solid #ddd;border-radius:6px;">
                        <input id="admin-vid-desc" type="text" placeholder="Description" style="width:100%;padding:10px;margin-bottom:6px;border:1px solid #ddd;border-radius:6px;">
                        <button onclick="adminAddVideo()" style="background:#e94560;color:#fff;padding:10px 20px;border:none;border-radius:6px;cursor:pointer;">Add Service</button>
                    </div>
                    <hr style="margin:16px 0;">
                    <h4 style="color:#0f3460;margin-bottom:10px;">Current Videos (${videos.length})</h4>
                    <div id="admin-video-list">
                        ${videos.map(v => `
                            <div style="border:1px solid #ddd;border-radius:8px;padding:14px;margin-bottom:10px;background:#f8f9fa;">
                                <strong style="color:#1a1a2e;">${v.icon} ${v.category} — ${v.title}</strong>
                                <div style="margin-top:8px;">
                                    <label style="font-size:0.85rem;color:#666;">Title</label>
                                    <input type="text" value="${v.title}" onchange="editVideo('${v.id}',this.value,null,null,null,null)" style="width:100%;padding:6px;font-size:0.85rem;border:1px solid #ddd;border-radius:4px;margin-bottom:4px;">
                                    <label style="font-size:0.85rem;color:#666;">Category</label>
                                    <input type="text" value="${v.category}" onchange="editVideo('${v.id}',null,this.value,null,null,null)" style="width:100%;padding:6px;font-size:0.85rem;border:1px solid #ddd;border-radius:4px;margin-bottom:4px;">
                                    <label style="font-size:0.85rem;color:#666;">Description</label>
                                    <input type="text" value="${v.description}" onchange="editVideo('${v.id}',null,null,null,this.value,null)" style="width:100%;padding:6px;font-size:0.85rem;border:1px solid #ddd;border-radius:4px;margin-bottom:4px;">
                                </div>
                                <button onclick="deleteVideo('${v.id}')" style="background:#e94560;color:#fff;border:none;padding:6px 14px;border-radius:4px;cursor:pointer;font-size:0.8rem;margin-top:6px;">Delete</button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function closeAdminModal() {
     const modal = document.getElementById('admin-modal');
     if (modal) modal.remove();
     redirectHome();
 }

function switchAdminTab(tabName, btn) {
    document.querySelectorAll('.admin-tab-content').forEach(t => t.style.display = 'none');
    document.querySelectorAll('.admin-tab').forEach(b => b.style.borderBottomColor = 'transparent');
    const target = document.getElementById('admin-tab-' + tabName);
    if (target) target.style.display = 'block';
    if (btn) btn.style.borderBottomColor = '#e94560';
}

// Admin booking management
function updateBookingStatus(id, status) {
    const bookings = JSON.parse(localStorage.getItem('advocateBookings') || '[]');
    const booking = bookings.find(b => b.id === id);
    if (booking) {
        booking.status = status;
        localStorage.setItem('advocateBookings', JSON.stringify(bookings));
    }
}

function deleteBooking(id) {
    if (confirm('Delete this booking?')) {
        let bookings = JSON.parse(localStorage.getItem('advocateBookings') || '[]');
        bookings = bookings.filter(b => b.id !== id);
        localStorage.setItem('advocateBookings', JSON.stringify(bookings));
        showAdminPanel(); // Re-render
    }
}

// Admin image management
function adminAddImage() {
    const src = document.getElementById('admin-img-url').value;
    const alt = document.getElementById('admin-img-alt').value;
    if (!src) { alert('Please provide an image URL'); return; }
    addGalleryImage(src, alt);
    document.getElementById('admin-img-url').value = '';
    document.getElementById('admin-img-alt').value = '';
    showAdminPanel(); // Re-render tab
}

function adminUploadImage() {
    const fileInput = document.getElementById('admin-img-upload');
    const altText = document.getElementById('admin-img-upload-alt').value;
    const file = fileInput.files[0];
    if (!file) { alert('Please select an image file'); return; }
    if (!file.type.startsWith('image/')) { alert('Please select a valid image file'); return; }
    const reader = new FileReader();
    reader.onload = function(e) {
        galleryImages.push({ id: 'img_' + Date.now(), src: e.target.result, alt: altText || 'Uploaded image' });
        saveToStorage();
        alert('Image uploaded successfully!');
        showAdminPanel();
    };
    reader.readAsDataURL(file);
}

// Admin video management
function adminAddVideo() {
    const id = document.getElementById('admin-vid-id').value;
    const title = document.getElementById('admin-vid-title').value;
    const category = document.getElementById('admin-vid-category').value;
    const icon = document.getElementById('admin-vid-icon').value;
    const desc = document.getElementById('admin-vid-desc').value;
    if (!id || !title || !category) { alert('Please provide id, title, and category'); return; }
    addVideo(id, title, category, icon || '📹', desc || '');
    document.getElementById('admin-vid-id').value = '';
    document.getElementById('admin-vid-title').value = '';
    document.getElementById('admin-vid-category').value = '';
    document.getElementById('admin-vid-icon').value = '';
    document.getElementById('admin-vid-desc').value = '';
    showAdminPanel();
}

// ===== ADMIN BADGE =====
function updateAdminBadge() {
    const badge = document.getElementById('admin-notif-badge');
    const notifications = JSON.parse(localStorage.getItem('advocateNotifications') || '[]');
    const unread = notifications.filter(n => !n.read).length;
    if (badge) {
        badge.textContent = unread;
        badge.style.display = unread > 0 ? 'flex' : 'none';
    }
}

function uploadImage() {
    const fileInput = document.getElementById('img-upload');
    const altText = document.getElementById('img-upload-alt').value;
    const file = fileInput.files[0];
    if (!file) { alert('Please select an image file'); return; }
    if (!file.type.startsWith('image/')) { alert('Please select a valid image file'); return; }
    const reader = new FileReader();
    reader.onload = function(e) {
        galleryImages.push({ id: 'img_' + Date.now(), src: e.target.result, alt: altText || 'Uploaded image' });
        saveToStorage();
        renderGallery();
        alert('Image uploaded successfully!');
    };
    reader.readAsDataURL(file);
}

function uploadVideo() {
    const fileInput = document.getElementById('vid-upload');
    const title = document.getElementById('vid-upload-title').value;
    const category = document.getElementById('vid-upload-category').value;
    const icon = document.getElementById('vid-upload-icon').value;
    const desc = document.getElementById('vid-upload-desc').value;
    const file = fileInput.files[0];
    if (!file) { alert('Please select a video file'); return; }
    if (!file.type.startsWith('video/')) { alert('Please select a valid video file'); return; }
    const reader = new FileReader();
    reader.onload = function(e) {
        const base64Url = e.target.result;
        const videoId = 'uploaded_' + Date.now();
        videos.push({
            id: videoId,
            title: title || 'Uploaded Video',
            category: category || 'Video',
            icon: icon || '📹',
            description: desc || '',
            embedUrl: base64Url
        });
        saveToStorage();
        renderVideos();
        alert('Video uploaded successfully!');
    };
    reader.readAsDataURL(file);
}

function closeModal() {
    const modal = document.getElementById('admin-modal');
    if (modal) modal.parentElement.remove();
    redirectHome();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    loadFromStorage();
    renderGallery();
    renderVideos();
    updateAdminBadge();
});

// Keyboard shortcut: Ctrl+Shift+A to open admin login
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        e.preventDefault();
        showLoginModal();
    }
});

// Update badge on init
window.addEventListener('load', updateAdminBadge);