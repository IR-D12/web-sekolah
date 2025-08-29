// Event Data
const events = [
    {
        id: 1,
        title: "Valorant Champions Tour Finals",
        date: "December 10, 2023",
        location: "Bekasi, SMK Bintang Harapan",
        game: "Valorant",
        image: "https://placehold.co/600x400",
        description: "The biggest Valorant tournament of the year featuring the best teams from around the world competing for the championship title and $1,000,000 prize pool.",
        ticketTypes: [
            { name: "Ketua Peserta", price: "free", available: true },
            { name: "peserta 1", price: "free", available: true },
            { name: "peserta 2", price: "free", available: true },
            { name: "peserta 3", price: "free", available: true },
            { name: "peserta 4", price: "free", available: true }
        ]
    },
    {
        id: 2,
        title: "League of Legends World Championship",
        date: "November 5-12, 2023",
        location: "Bekasi, SMK Bintang Harapan",
        game: "League of Legends",
        image: "https://placehold.co/600x400",
        description: "The pinnacle of competitive League of Legends returns to South Korea for an unforgettable championship event.",
        ticketTypes: [
            { name: "Ketua Peserta", price: "free", available: true },
            { name: "peserta 1", price: "free", available: true },
            { name: "peserta 2", price: "free", available: true },
            { name: "peserta 3", price: "free", available: true },
            { name: "peserta 4", price: "free", available: true }
        ]
    },
    {
        id: 3,
        title: "CS:GO Major Championship",
        date: "May 15-21, 2023",
        location: "Bekasi, SMK Bintang Harapan",
        game: "CS:GO",
        image: "https://placehold.co/600x400",
        description: "The first CS:GO Major of 2023 featuring top teams from around the globe in intense counter-terrorist action.",
        ticketTypes: [
            { name: "Ketua Peserta", price: "Free", available: true },
            { name: "peserta 1", price: "Free", available: true },
            { name: "peserta 2", price: "Free", available: true },
            { name: "peserta 3", price: "Free", available: true },
            { name: "peserta 4", price: "Free", available: true }
        ]
    },
    {
        id: 4,
        title: "DOTA 2 The International",
        date: "October 12-22, 2023",
        location: "Bekasi, SMK Bintang Harapan",
        game: "DOTA 2",
        image: "https://placehold.co/600x400",
        description: "The biggest DOTA 2 tournament with the largest prize pool in esports history. Don't miss this legendary event.",
        ticketTypes: [
            { name: "Ketua Peserta", price: "Free", available: true },
            { name: "peserta 1", price: "Free", available: true },
            { name: "peserta 2", price: "Free", available: true },
            { name: "peserta 3", price: "Free", available: true },
            { name: "peserta 4", price: "Free", available: true },
        ]
    },
    {
        id: 5,
        title: "Free Fortnite Tournament",
        date: "July 8, 2023",
        location: "Bekasi, SMK Bintang Harapan",
        game: "Fortnite",
        image: "https://placehold.co/600x400",
        description: "Join our free community Fortnite tournament with prizes for top performers. Open to all skill levels.",
        ticketTypes: [
            { name: "ketua Peserta", price: "Free", available: true },
            { name: "Peserta 1", price: "Free", available: true },
            { name: "Peserta 2", price: "Free", available: true },
            { name: "Peserta 3", price: "Free", available: true }
        ]
    },
    {
        id: 6,
        title: "Overwatch League Playoffs",
        date: "September 1-3, 2023",
        location: "Bekasi, SMK Bintang Harapan",
        game: "Overwatch 2",
        image: "https://placehold.co/600x400",
        description: "The climactic playoffs of the Overwatch League's inaugural Overwatch 2 season.",
        ticketTypes: [
            { name: "ketua Peserta", price: "Free", available: true },
            { name: "Peserta 1", price: "Free", available: true },
            { name: "Peserta 2", price: "Free", available: true },
            { name: "Peserta 3", price: "Free", available: true },
            { name: "Peserta 4", price: "Free", available: true }
        ]
    }
];

// User's purchased tickets
let purchasedTickets = [];

// Current cart
let cart = {
    eventId: null,
    tickets: [],
    total: 0
};

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderEvents();
    showSection('home');
});

// Navigation functions
function showSection(sectionId) {
    // Hide all sections
    document.getElementById('events-section').style.display = 'none';
    document.getElementById('event-detail-section').style.display = 'none';
    document.getElementById('tickets-section').style.display = 'none';
    
    // Show the requested section
    if (sectionId === 'home') {
        // Hero section is already visible
    } else if (sectionId === 'events') {
        document.getElementById('events-section').style.display = 'block';
        renderEvents();
    } else if (sectionId === 'tickets') {
        document.getElementById('tickets-section').style.display = 'block';
        renderTickets();
    } else if (sectionId === 'event-detail') {
        document.getElementById('event-detail-section').style.display = 'block';
    }
}

// Render events on the events page
function renderEvents(filteredEvents = null) {
    const eventsGrid = document.getElementById('events-grid');
    eventsGrid.innerHTML = '';
    
    const eventsToRender = filteredEvents || events;
    
    eventsToRender.forEach(event => {
        const eventCard = document.createElement('div');
        eventCard.className = 'event-card';
        eventCard.innerHTML = `
            <div class="event-image">
                <img src="${event.image}" alt="${event.title} tournament banner">
            </div>
            <div class="event-details">
                <h3 class="event-title">${event.title}</h3>
                <div class="event-date">${event.date}</div>
                <div class="event-location">📍 ${event.location}</div>
                <div class="event-price">From ${event.ticketTypes.some(t => t.price === 0 || t.price === "free") ? 'Free' : '$' + Math.min(...event.ticketTypes.filter(t => typeof t.price === 'number').map(t => t.price))}</div>

                <button onclick="showEventDetail(${event.id})">View Details</button>
            </div>
        `;
        eventsGrid.appendChild(eventCard);
    });
}

// Show event details
function showEventDetail(eventId) {
    const event = events.find(e => e.id === eventId);
    if (!event) return;
    
    // Set event details
    document.getElementById('detail-event-image').src = event.image;
    document.getElementById('detail-event-image').alt = `${event.title} main event image`;
    document.getElementById('detail-event-title').textContent = event.title;
    document.getElementById('detail-event-date').textContent = event.date;
    document.getElementById('detail-event-location').textContent = event.location;
    document.getElementById('detail-event-game').textContent = event.game;
    document.getElementById('detail-event-description').textContent = event.description;
    
    // Reset cart
    cart = {
        eventId: event.id,
        tickets: [],
        total: 0
    };
    
    // Render ticket types
    const ticketTypesContainer = document.getElementById('ticket-types');
    ticketTypesContainer.innerHTML = '';
    
    event.ticketTypes.forEach(ticketType => {
        const ticketElement = document.createElement('div');
        ticketElement.className = 'ticket-type';
        // gw ubah dlu 1
           const quantityInput = ticketType.available ?
        `<input type="text" id="ticket-${event.id}-${ticketType.name.replace(/\s+/g, '-')}"
            min="0" max="4" placeholder="masukkan nama"
            onchange="updateCart(${event.id}, '${ticketType.name}', this.value)"
            style="width: 150px;">` //style inline untuk lebar dan perataan teks
        : '<span style="color: var(--highlight);">SOLD OUT</span>';
    
        
        ticketElement.innerHTML = `
            <div class="ticket-type-info">
                <strong>${ticketType.name}</strong>
                <br>
                <small>${ticketType.available ? 'Available' : 'Not Available'}</small>
            </div>
           <div class="ticket-type-price">
                ${ticketType.price === 0 || ticketType.price === "free" ? 'Free' : '$' + ticketType.price}
            </div>

            <div class="ticket-type-quantity">
                ${quantityInput}
            </div>
        `;
        
        ticketTypesContainer.appendChild(ticketElement);
    });
    
    // Update order summary
    updateOrderSummary();
    
    // Show the detail section
    showSection('event-detail');
}

// Update cart when ticket quantities change
function updateCart(eventId, ticketName, quantity) {
    quantity = parseInt(quantity);
    
    // Remove existing entry if any
    cart.tickets = cart.tickets.filter(t => !(t.eventId === eventId && t.name === ticketName));
    
    if (quantity > 0) {
        const event = events.find(e => e.id === eventId);
        const ticketType = event.ticketTypes.find(t => t.name === ticketName);
        
        cart.tickets.push({
            eventId: eventId,
            name: ticketName,
            price: ticketType.price,
            quantity: quantity
        });
    }
    
    // Update total
    cart.total = cart.tickets.reduce((sum, ticket) => sum + (typeof ticket.price === 'number' ? ticket.price * ticket.quantity : 0), 0);
    
    updateOrderSummary();
}

// Update the order summary display
function updateOrderSummary() {
    const orderSummary = document.getElementById('order-summary');
    orderSummary.innerHTML = '';
    
    if (cart.tickets.length === 0) {
        orderSummary.innerHTML = '<p>No tickets selected</p>';
        document.getElementById('order-total').textContent = '$0.00';
        return;
    }
    
    cart.tickets.forEach(ticket => {
        const summaryItem = document.createElement('div');
        summaryItem.className = 'checkout-summary-item';
        summaryItem.innerHTML = `
            <span>${ticket.quantity}x ${ticket.name}</span>
            <span>${ticket.price === 0 || ticket.price === "free" ? 'Free' : '$' + (ticket.price * ticket.quantity).toFixed(2)}</span>
        `;
        orderSummary.appendChild(summaryItem);
    });
    
    document.getElementById('order-total').textContent = `$${cart.total.toFixed(2)}`;
}

// Proceed to checkout (simulated)
function proceedToCheckout() {
    if (cart.tickets.length === 0) {
        alert('Please select at least one ticket');
        return;
    }
    
    // Generate ticket IDs for each ticket
    const ticketCopies = cart.tickets.flatMap(ticket => {
        const tickets = [];
        for (let i = 0; i < ticket.quantity; i++) {
            tickets.push({
                eventId: cart.eventId,
                name: ticket.name,
                price: ticket.price,
                purchaseDate: new Date().toISOString(),
                ticketId: generateTicketId()
            });
        }
        return tickets;
    });
    
    // Add to purchased tickets
    purchasedTickets = [...purchasedTickets, ...ticketCopies];
    
    // Show success message
    alert(`Successfully purchased ${ticketCopies.length} tickets! Total: $${cart.total.toFixed(2)}`);
    
    // Reset cart
    cart = {
        eventId: null,
        tickets: [],
        total: 0
    };
    
    // Go to tickets section
    showSection('tickets');
}

// Generate random ticket ID (for demo purposes)
function generateTicketId() {
    return 'T-' + Math.random().toString(36).substr(2, 8).toUpperCase();
}

// Render user's tickets
function renderTickets() {
    const ticketsList = document.getElementById('tickets-list');
    ticketsList.innerHTML = '';
    
    if (purchasedTickets.length === 0) {
        ticketsList.innerHTML = '<p>You have no tickets yet. Browse events to purchase tickets.</p>';
        return;
    }
    
    // Group tickets by event
    const ticketsByEvent = {};
    purchasedTickets.forEach(ticket => {
        if (!ticketsByEvent[ticket.eventId]) {
            ticketsByEvent[ticket.eventId] = [];
        }
        ticketsByEvent[ticket.eventId].push(ticket);
    });
    
    // Render each group
    for (const eventId in ticketsByEvent) {
        const event = events.find(e => e.id == eventId);
        const tickets = ticketsByEvent[eventId];
        
        const ticketCard = document.createElement('div');
        ticketCard.className = 'ticket-card';
        
        ticketCard.innerHTML = `
            <div class="ticket-header">
                <span class="ticket-event">${event.title}</span>
                <span class="ticket-meta">${new Date(tickets[0].purchaseDate).toLocaleDateString()}</span>
            </div>
            <div class="ticket-details">
                <div>
                    <strong>Date:</strong> ${event.date}
                </div>
                <div>
                    <strong>Location:</strong> ${event.location}
                </div>
            </div>
        `;
        
        tickets.forEach(ticket => {
            const ticketItem = document.createElement('div');
            ticketItem.style.marginTop = '15px';
            ticketItem.style.paddingTop = '15px';
            ticketItem.style.borderTop = '1px solid var(--accent)';
            
            ticketItem.innerHTML = `
                <div style="display: flex; justify-content: space-between;">
                    <div>
                        <span class="ticket-type-badge">${ticket.name}</span>
                        <div style="margin-top: 5px;">
                            <small>Ticket ID: ${ticket.ticketId}</small>
                        </div>
                    </div>
                    
                    

                </div>
            `;
            // <div style="text-align: right;"> //klo mau dipake, keatasin lagi
            //             <div>${ticket.price === 0 || ticket.price === "free" ? 'Free' : '$' + ticket.price.toFixed(2)}</div>
            //             <div class="ticket-qrcode">
            //                 <small>QR Code would display here</small>
            //             </div>
            //         </div>
            ticketCard.appendChild(ticketItem);
        });
        
        ticketsList.appendChild(ticketCard);
    }
}

// Search and filter functionality
document.getElementById('event-search').addEventListener('input', function(e) {
    filterEvents();
});

document.getElementById('event-filter').addEventListener('change', function(e) {
    filterEvents();
});

function filterEvents() {
    const searchTerm = document.getElementById('event-search').value.toLowerCase();
    const filterValue = document.getElementById('event-filter').value;
    
    let filtered = events.filter(event => 
        event.title.toLowerCase().includes(searchTerm) || 
        event.location.toLowerCase().includes(searchTerm)
    );
    
    if (filterValue !== 'all') {
        if (filterValue === 'free') {
            filtered = filtered.filter(event => 
                event.ticketTypes.some(t => t.price === 0 || t.price === "free")
            );
        } else if (filterValue === 'paid') {
            filtered = filtered.filter(event => 
                event.ticketTypes.some(t => t.price > 0 && typeof t.price === 'number')
            );
        } else {
            filtered = filtered.filter(event => 
                event.game.toLowerCase().includes(filterValue)
            );
        }
    }
    
    renderEvents(filtered);
}
