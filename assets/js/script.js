// City Events Guide - Main JavaScript File

// Event Data - This is where you'll add your real events
const eventsData = [
    {
        id: 1,
        title: "City Jazz Festival",
        date: "2024-12-15",
        time: "6:00 PM - 11:00 PM",
        category: "music",
        location: "Central Park",
        address: "123 Central Park West, New York, NY 10023",
        description: "Join us for the biggest jazz event of the year featuring international artists.",
        longDescription: "The City Jazz Festival is our annual celebration of jazz music, bringing together artists from around the world. Over three magical nights, you'll experience everything from classic jazz to modern fusion. With multiple stages, food vendors, and a dedicated family zone, there's something for everyone.",
        image: "assets/img/events/JazzFastivalEvent.jpg", 
		mapImage: "assets/img/maps/defaultMap.jpg",
        featured: true,
        price: "$45-$120",
        organizer: "City Music Association",
        contact: "jazz@citymusic.org"
    },
    {
        id: 2,
        title: "Annual City Marathon",
        date: "2024-12-18",
        time: "7:00 AM - 2:00 PM",
        category: "sports",
        location: "City Center",
        address: "456 Marathon Ave, New York, NY 10001",
        description: "Annual marathon through the city's most scenic routes.",
        longDescription: "The Annual City Marathon is more than just a race - it's a community event that brings together athletes of all levels. The 26.2-mile route takes you through historic districts, along the riverfront, and past iconic city landmarks.",
        image: "assets/img/events/AnnualCityMarathonEvent.jpg",
		mapImage: "assets/img/maps/defaultMap.jpg",
        featured: true,
        price: "$30-$80",
        organizer: "City Sports Foundation",
        contact: "marathon@citysports.org"
    },
    {
        id: 3,
        title: "Modern Art Exhibition",
        date: "2024-12-20",
        time: "10:00 AM - 8:00 PM",
        category: "culture",
        location: "City Art Museum",
        address: "789 Art Boulevard, New York, NY 10028",
        description: "Contemporary art from local and international artists.",
        longDescription: "This groundbreaking exhibition showcases the work of 50 contemporary artists from around the world. Explore immersive installations, thought-provoking paintings, and cutting-edge digital art.",
        image: "assets/img/events/ModernArtExhibitionEvent.jpg", 
		mapImage: "assets/img/maps/defaultMap.jpg",
        featured: true,
        price: "$15-$25",
        organizer: "City Art Museum",
        contact: "exhibits@cityart.org"
    },
    {
        id: 4,
        title: "Family Fun Day",
        date: "2024-12-22",
        time: "11:00 AM - 5:00 PM",
        category: "family",
        location: "Community Center Park",
        address: "321 Family Street, New York, NY 10014",
        description: "Games, activities, and entertainment for the whole family.",
        longDescription: "Our Family Fun Day is designed to create lasting memories for families. Enjoy face painting, carnival games, magic shows, and craft stations.",
        image: "assets/img/events/FamilyFunDayEvent.jpg",
		mapImage: "assets/img/maps/defaultMap.jpg",
        featured: false,
        price: "Free for kids under 5, $10 for adults",
        organizer: "Community Events Committee",
        contact: "family@community.org"
    },
    {
        id: 5,
        title: "Rock Concert Night",
        date: "2024-12-24",
        time: "8:00 PM - 1:00 AM",
        category: "music",
        location: "Stadium Arena",
        address: "555 Rock Street, New York, NY 10019",
        description: "Rock bands from across the country performing live.",
        longDescription: "Get ready for an electrifying night of rock music! Five bands will take the stage, ranging from classic rock legends to up-and-coming indie artists.",
        image: "assets/img/events/RockConcertNightEvent.jpg", 
		mapImage: "assets/img/maps/defaultMap.jpg",
        featured: false,
        price: "$50-$150",
        organizer: "Rock Nation Productions",
        contact: "tickets@rocknation.com"
    },
    {
        id: 6,
        title: "Basketball Tournament",
        date: "2024-12-26",
        time: "9:00 AM - 7:00 PM",
        category: "sports",
        location: "Sports Complex Arena",
        address: "777 Sports Way, New York, NY 10016",
        description: "Local basketball teams competing for the championship.",
        longDescription: "The annual City Basketball Tournament brings together 32 teams from across the region for a day of intense competition.",
        image: "assets/img/events/BasketballTournmentEvent.jpg",
		mapImage: "assets/img/maps/defaultMap.jpg",
        featured: false,
        price: "$15 (kids free)",
        organizer: "City Basketball Association",
        contact: "tournament@cityhoops.org"
    }
];

// DOM Ready Function
document.addEventListener('DOMContentLoaded', function() {
    console.log('City Events Guide - JavaScript Loaded');
    
    // Initialize all components
    initDarkMode();
    initPageSpecificFunctions();
    initEventListeners();
});

// Initialize Dark Mode
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    
    if (darkModeToggle) {
        // Check for saved theme preference
        if (localStorage.getItem('darkMode') === 'true') {
            document.body.classList.add('dark-mode');
            updateDarkModeButton();
        }
        
        // Add click event
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }
}

// Toggle Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    updateDarkModeButton();
}

// Update Dark Mode Button Text
function updateDarkModeButton() {
    const button = document.getElementById('darkModeToggle');
    if (button) {
        if (document.body.classList.contains('dark-mode')) {
            button.innerHTML = '<i class="fas fa-sun"></i> Light';
        } else {
            button.innerHTML = '<i class="fas fa-moon"></i> Dark';
        }
    }
}

// Initialize Page Specific Functions
function initPageSpecificFunctions() {
    // Check current page and load appropriate content
    const path = window.location.pathname;
    const page = path.split('/').pop();
    
    switch(page) {
        case 'index.html':
        case '':
            loadHomePage();
            break;
        case 'events.html':
            loadEventsPage();
            break;
        case 'event-details.html':
            loadEventDetailsPage();
            break;
        case 'contact.html':
            initContactForm();
            break;
    }
}

// Initialize Event Listeners
function initEventListeners() {
    // Category navigation
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            window.location.href = `events.html?category=${category}`;
        });
    });
}

// Home Page Functions
function loadHomePage() {
    loadHighlights();
    loadNewestEvents();
}

// Load Highlights
function loadHighlights() {
    const container = document.getElementById('highlightsContainer');
    if (!container) return;
    
    const featuredEvents = eventsData.filter(event => event.featured).slice(0, 3);
    
    if (featuredEvents.length === 0) {
        container.innerHTML = '<div class="col-12 text-center"><p>No featured events at the moment.</p></div>';
        return;
    }
    
    container.innerHTML = featuredEvents.map(event => `
        <div class="col-md-4">
            <div class="card h-100">
                <img src="${event.image}" class="card-img-top" alt="${event.title}">
                <div class="card-body">
                    <h5 class="card-title">${event.title}</h5>
                    <p class="card-text">${event.description}</p>
                    <div class="mb-3">
                        <span class="badge bg-info">${event.category}</span>
                        <span class="badge bg-warning ms-1">${formatDate(event.date)}</span>
                    </div>
                    <a href="event-details.html?id=${event.id}" class="btn btn-primary">View Details</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Load Newest Events
function loadNewestEvents() {
    const container = document.getElementById('newestEvents');
    if (!container) return;
    
    // Sort by date (newest first)
    const newestEvents = [...eventsData]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 3);
    
    container.innerHTML = newestEvents.map(event => `
        <div class="col-md-4 mb-4">
            <div class="card event-card h-100">
                <img src="${event.image}" class="card-img-top" alt="${event.title}">
                <div class="card-body">
                    <h5 class="card-title">${event.title}</h5>
                    <p class="card-text">${event.description}</p>
                    <div class="mb-3">
                        <span class="badge bg-secondary">${formatDate(event.date)}</span>
                        <span class="badge bg-info ms-1">${event.category}</span>
                    </div>
                    <a href="event-details.html?id=${event.id}" class="btn btn-primary">View Details</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Events Page Functions
function loadEventsPage() {
    // Check for URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    const date = urlParams.get('date');
    const location = urlParams.get('location');
    
    // Set initial filters
    if (category) {
        const categoryFilter = document.getElementById('categoryFilter');
        if (categoryFilter) categoryFilter.value = category;
    }
    
    // Load events with filters
    loadEvents({ category, date, location });
    
    // Setup filter event listeners
    setupFilters();
}

// Load Events with Filtering
function loadEvents(filters = {}) {
    const container = document.getElementById('eventsGrid');
    if (!container) return;
    
    let filteredEvents = [...eventsData];
    
    // Apply filters
    if (filters.category) {
        filteredEvents = filteredEvents.filter(event => 
            event.category.toLowerCase() === filters.category.toLowerCase()
        );
    }
    
    if (filters.date) {
        filteredEvents = filteredEvents.filter(event => 
            event.date === filters.date
        );
    }
    
    if (filters.location) {
        filteredEvents = filteredEvents.filter(event => 
            event.location.toLowerCase().includes(filters.location.toLowerCase())
        );
    }
    
    if (filteredEvents.length === 0) {
        container.innerHTML = `
            <div class="col-12 text-center py-5">
                <div class="alert alert-info">
                    <h4>No Events Found</h4>
                    <p>Try adjusting your filters or check back later for new events.</p>
                    <button class="btn btn-primary mt-2" onclick="resetFilters()">Reset Filters</button>
                </div>
            </div>
        `;
        return;
    }
    
    container.innerHTML = filteredEvents.map(event => `
        <div class="col-lg-4 col-md-6 mb-4">
            <div class="card event-card h-100">
                <img src="${event.image}" class="card-img-top" alt="${event.title}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${event.title}</h5>
                    <p class="card-text">${event.description}</p>
                    <div class="mb-3">
                        <span class="badge bg-secondary">${formatDate(event.date)}</span>
                        <span class="badge bg-info ms-1">${event.category}</span>
                        <span class="badge bg-warning ms-1">${event.time}</span>
                    </div>
                    <div class="mt-auto">
                        <div class="d-flex justify-content-between">
                            <a href="event-details.html?id=${event.id}" class="btn btn-primary">View Details</a>
                            <button class="btn btn-outline-secondary" onclick="addToCalendar(${event.id})">
                                <i class="fas fa-calendar-plus"></i> Add to Calendar
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Setup Filter Event Listeners
function setupFilters() {
    const applyFilterBtn = document.getElementById('applyFilter');
    const categoryFilter = document.getElementById('categoryFilter');
    const dateFilter = document.getElementById('dateFilter');
    const locationFilter = document.getElementById('locationFilter');
    
    if (applyFilterBtn) {
        applyFilterBtn.addEventListener('click', applyFilters);
    }
    
    // Add real-time filtering on change
    if (categoryFilter) {
        categoryFilter.addEventListener('change', applyFilters);
    }
    
    if (dateFilter) {
        dateFilter.addEventListener('change', applyFilters);
    }
    
    if (locationFilter) {
        locationFilter.addEventListener('input', applyFilters);
    }
}

// Apply Filters Function
function applyFilters() {
    const category = document.getElementById('categoryFilter')?.value || '';
    const date = document.getElementById('dateFilter')?.value || '';
    const location = document.getElementById('locationFilter')?.value || '';
    
    // Update URL without reloading page
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (date) params.set('date', date);
    if (location) params.set('location', location);
    
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, '', newUrl);
    
    // Load events with filters
    loadEvents({ category, date, location });
}

// Reset Filters
function resetFilters() {
    // Clear filter inputs
    const categoryFilter = document.getElementById('categoryFilter');
    const dateFilter = document.getElementById('dateFilter');
    const locationFilter = document.getElementById('locationFilter');
    
    if (categoryFilter) categoryFilter.value = '';
    if (dateFilter) dateFilter.value = '';
    if (locationFilter) locationFilter.value = '';
    
    // Clear URL parameters
    window.history.pushState({}, '', 'events.html');
    
    // Load all events
    loadEvents({});
}

// Event Details Page Functions
function loadEventDetailsPage() {
    // Get event ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = parseInt(urlParams.get('id'));
    
    if (!eventId || isNaN(eventId)) {
        showEventNotFound();
        return;
    }
    
    // Find the event
    const event = eventsData.find(e => e.id === eventId);
    
    if (!event) {
        showEventNotFound();
        return;
    }
    
    // Display event details
    displayEventDetails(event);
    
    // Load related events
    loadRelatedEvents(event.category, event.id);
}

// Show Event Not Found Message
function showEventNotFound() {
    const container = document.getElementById('eventDetails');
    if (!container) return;
    
    container.innerHTML = `
        <div class="alert alert-danger">
            <h4><i class="fas fa-exclamation-triangle me-2"></i>Event Not Found</h4>
            <p>Sorry, we couldn't find the event you're looking for.</p>
            <a href="events.html" class="btn btn-primary">Browse All Events</a>
        </div>
    `;
}

// Display Event Details
function displayEventDetails(event) {
    const container = document.getElementById('eventDetails');
    if (!container) return;
    
    // Update page title
    document.title = `${event.title} - City Events Guide`;
    
    container.innerHTML = `
        <div class="row fade-in">
            <div class="col-lg-8">
                <div class="card mb-4">
                    <img src="${event.image}" class="card-img-top" alt="${event.title}">
                    <div class="card-body">
                        <h1 class="card-title">${event.title}</h1>
                        
                        <div class="mb-4">
                            <span class="badge bg-secondary fs-6 me-2">
                                <i class="fas fa-calendar me-1"></i>${formatDate(event.date)}
                            </span>
                            <span class="badge bg-info fs-6 me-2">
                                <i class="fas fa-clock me-1"></i>${event.time}
                            </span>
                            <span class="badge bg-warning fs-6 me-2">
                                <i class="fas fa-tag me-1"></i>${event.category}
                            </span>
                            <span class="badge bg-success fs-6">
                                <i class="fas fa-ticket-alt me-1"></i>${event.price}
                            </span>
                        </div>
                        
                        <div class="row mb-4">
                            <div class="col-md-6">
                                <h5><i class="fas fa-map-marker-alt me-2"></i>Location</h5>
                                <p class="fs-5">${event.location}</p>
                                <p>${event.address}</p>
                            </div>
                            <div class="col-md-6">
                                <h5><i class="fas fa-info-circle me-2"></i>Details</h5>
                                <p><strong>Organizer:</strong> ${event.organizer}</p>
                                <p><strong>Contact:</strong> ${event.contact}</p>
                            </div>
                        </div>
                        
                        <h4>About This Event</h4>
                        <p class="lead">${event.longDescription}</p>
                        
                        <div class="mt-4">
							<h4><i class="fas fa-map-marked-alt me-2"></i>Event Location</h4>
							<div class="map-container mb-3">
								<p class="mb-2"><i class="fas fa-map-pin me-1"></i><strong>Address:</strong> ${event.address}</p>
								<p class="mb-3 text-muted"><i class="fas fa-building me-1"></i><strong>Venue:</strong> ${event.location}</p>
								
								<!-- Map Image -->
								<div id="mapImage-${event.id}" class="position-relative">
									<img src="${event.mapImage || 'assets/img/maps/defaultMap.jpg'}" 
										class="img-fluid rounded" 
										alt="Location map for ${event.title}"
										style="max-height: 350px; width: 100%; object-fit: cover;"
										onerror="this.onerror=null; this.src='assets/img/maps/default-map.jpg';">
									
									<!-- Map Loading/Error Overlay -->
									<div class="map-overlay" style="display: none;">
										<div class="text-center py-5">
											<div class="spinner-border text-primary mb-3" role="status">
												<span class="visually-hidden">Loading map...</span>
											</div>
											<p>Loading location map...</p>
										</div>
									</div>
								</div>
								
								<!-- Map Directions Button -->
								<div class="mt-3">
									<a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.address)}" 
									target="_blank" 
									class="btn btn-sm btn-outline-primary">
										<i class="fas fa-directions me-1"></i>Get Directions
									</a>
								</div>
							</div>
						</div>
                        
                        <div class="mt-4 d-flex gap-2 flex-wrap">
                            <button class="btn btn-primary btn-lg" onclick="addToCalendar(${event.id})">
                                <i class="fas fa-calendar-plus me-2"></i>Add to Calendar
                            </button>
                            <button class="btn btn-outline-primary btn-lg" onclick="shareEvent(${event.id})">
                                <i class="fas fa-share-alt me-2"></i>Share Event
                            </button>
                            <a href="events.html" class="btn btn-outline-secondary btn-lg">
                                <i class="fas fa-arrow-left me-2"></i>Back to Events
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="col-lg-4">
                <div class="card mb-4">
                    <div class="card-header bg-primary text-white">
                        <h5 class="mb-0"><i class="fas fa-calendar-check me-2"></i>Event Summary</h5>
                    </div>
                    <div class="card-body">
                        <ul class="list-group list-group-flush">
                            <li class="list-group-item d-flex justify-content-between">
                                <span><i class="fas fa-calendar-day me-2"></i>Date:</span>
                                <strong>${formatDate(event.date)}</strong>
                            </li>
                            <li class="list-group-item d-flex justify-content-between">
                                <span><i class="fas fa-clock me-2"></i>Time:</span>
                                <strong>${event.time}</strong>
                            </li>
                            <li class="list-group-item d-flex justify-content-between">
                                <span><i class="fas fa-tag me-2"></i>Category:</span>
                                <strong>${event.category}</strong>
                            </li>
                            <li class="list-group-item d-flex justify-content-between">
                                <span><i class="fas fa-ticket-alt me-2"></i>Price:</span>
                                <strong>${event.price}</strong>
                            </li>
                            <li class="list-group-item d-flex justify-content-between">
                                <span><i class="fas fa-users me-2"></i>Organizer:</span>
                                <strong>${event.organizer}</strong>
                            </li>
                        </ul>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-header bg-info text-white">
                        <h5 class="mb-0"><i class="fas fa-question-circle me-2"></i>Need Help?</h5>
                    </div>
                    <div class="card-body">
                        <p>Have questions about this event?</p>
                        <a href="contact.html" class="btn btn-outline-info w-100 mb-2">
                            <i class="fas fa-envelope me-2"></i>Contact Organizer
                        </a>
                        <a href="contact.html" class="btn btn-outline-secondary w-100">
                            <i class="fas fa-headset me-2"></i>Contact Support
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Load Related Events
function loadRelatedEvents(category, currentEventId) {
    const container = document.getElementById('relatedEvents');
    if (!container) return;
    
    const relatedEvents = eventsData.filter(event => 
        event.category === category && event.id !== currentEventId
    ).slice(0, 3);
    
    if (relatedEvents.length === 0) {
        container.innerHTML = '';
        return;
    }
    
    container.innerHTML = `
        <h3 class="mt-5 mb-4"><i class="fas fa-calendar-star me-2"></i>Related Events</h3>
        <div class="row">
            ${relatedEvents.map(event => `
                <div class="col-md-4 mb-4">
                    <div class="card h-100">
                        <img src="${event.image}" class="card-img-top" alt="${event.title}">
                        <div class="card-body">
                            <h5 class="card-title">${event.title}</h5>
                            <p class="card-text">${event.description}</p>
                            <div class="mb-3">
                                <span class="badge bg-secondary">${formatDate(event.date)}</span>
                                <span class="badge bg-info ms-1">${event.category}</span>
                            </div>
                            <a href="event-details.html?id=${event.id}" class="btn btn-primary">View Details</a>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Contact Form Functions
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

// Handle Contact Form Submission
function handleContactSubmit(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Validation
    if (!name || !email || !message) {
        showAlert('Please fill in all required fields.', 'danger');
        return;
    }
    
    if (!isValidEmail(email)) {
        showAlert('Please enter a valid email address.', 'danger');
        return;
    }
    
    // In a real application, you would send this data to a server
    // For now, we'll just show a success message
    showAlert('Thank you for your message! We will get back to you soon.', 'success');
    
    // Reset form
    e.target.reset();
}

// Email Validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show Alert Message
function showAlert(message, type) {
    // Remove existing alerts
    const existingAlerts = document.querySelectorAll('.alert');
    existingAlerts.forEach(alert => alert.remove());
    
    // Create alert element
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Add to page
    const container = document.getElementById('alertContainer') || document.querySelector('main .container');
    if (container) {
        container.prepend(alertDiv);
    }
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

// Utility Functions

// Format Date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Add to Calendar
function addToCalendar(eventId) {
    const event = eventsData.find(e => e.id === eventId);
    if (!event) return;
    
    // Create calendar event data
    const calendarEvent = {
        title: event.title,
        start: `${event.date}T${event.time.split(' - ')[0]}`,
        end: `${event.date}T${event.time.split(' - ')[1] || '23:59:59'}`,
        description: event.description,
        location: event.location
    };
    
    // Show success message
    showAlert(`"${event.title}" has been added to your calendar!`, 'success');
    
    // In a real application, you would integrate with Google Calendar, etc.
    console.log('Calendar event:', calendarEvent);
}

// Share Event
function shareEvent(eventId) {
    const event = eventsData.find(e => e.id === eventId);
    if (!event) return;
    
    const shareData = {
        title: event.title,
        text: `Check out "${event.title}" on ${formatDate(event.date)} at ${event.location}`,
        url: window.location.href
    };
    
    if (navigator.share) {
        // Use Web Share API if available
        navigator.share(shareData)
            .then(() => console.log('Event shared successfully'))
            .catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`)
            .then(() => showAlert('Event link copied to clipboard!', 'info'))
            .catch(err => console.log('Error copying to clipboard:', err));
    }
}

// Make functions available globally
window.addToCalendar = addToCalendar;
window.shareEvent = shareEvent;
window.resetFilters = resetFilters;
window.applyFilters = applyFilters;