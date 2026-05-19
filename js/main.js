/**
 * SAVORY BITES RESTAURANT - MAIN JAVASCRIPT
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // MOBILE MENU TOGGLE
    // ========================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            // Toggle icon between bars and times
            const icon = menuToggle.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Close mobile menu when clicking a link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    });
    
    // ========================================
    // RESERVATION FORM VALIDATION & HANDLING
    // ========================================
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const guests = document.getElementById('guests').value;
            
            // Validate all fields
            let isValid = true;
            let errorMessage = '';
            
            if (!name) {
                isValid = false;
                errorMessage += '• Please enter your name\n';
            }
            
            if (!email) {
                isValid = false;
                errorMessage += '• Please enter your email address\n';
            } else if (!isValidEmail(email)) {
                isValid = false;
                errorMessage += '• Please enter a valid email address\n';
            }
            
            if (!phone) {
                isValid = false;
                errorMessage += '• Please enter your phone number\n';
            }
            
            if (!date) {
                isValid = false;
                errorMessage += '• Please select a reservation date\n';
            }
            
            if (!time) {
                isValid = false;
                errorMessage += '• Please select a reservation time\n';
            }
            
            if (!guests) {
                isValid = false;
                errorMessage += '• Please select number of guests\n';
            }
            
            if (isValid) {
                // Show success message
                showNotification('Reservation Confirmed! We\'ll send a confirmation to your email.', 'success');
                reservationForm.reset();
            } else {
                showNotification('Please fix the following errors:\n' + errorMessage, 'error');
            }
        });
    }
    
    // ========================================
    // CONTACT/FEEDBACK FORM VALIDATION
    // ========================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            let isValid = true;
            let errorMessage = '';
            
            if (!name) {
                isValid = false;
                errorMessage += '• Please enter your name\n';
            }
            
            if (!email) {
                isValid = false;
                errorMessage += '• Please enter your email address\n';
            } else if (!isValidEmail(email)) {
                isValid = false;
                errorMessage += '• Please enter a valid email address\n';
            }
            
            if (!subject) {
                isValid = false;
                errorMessage += '• Please enter a subject\n';
            }
            
            if (!message) {
                isValid = false;
                errorMessage += '• Please enter your message\n';
            } else if (message.length < 10) {
                isValid = false;
                errorMessage += '• Message must be at least 10 characters\n';
            }
            
            if (isValid) {
                showNotification('Thank you for your feedback! We\'ll get back to you soon.', 'success');
                contactForm.reset();
            } else {
                showNotification('Please fix the following errors:\n' + errorMessage, 'error');
            }
        });
    }
    
    // ========================================
    // REAL-TIME VALIDATION FOR FORMS
    // ========================================
    // Add real-time validation for email fields
    const emailFields = document.querySelectorAll('input[type="email"]');
    emailFields.forEach(field => {
        field.addEventListener('blur', function() {
            if (this.value && !isValidEmail(this.value)) {
                this.style.borderColor = '#dc3545';
            } else {
                this.style.borderColor = '#E8E0D5';
            }
        });
        
        field.addEventListener('input', function() {
            this.style.borderColor = '#E8E0D5';
        });
    });
    
    // Phone number validation
    const phoneFields = document.querySelectorAll('input[type="tel"]');
    phoneFields.forEach(field => {
        field.addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9+-\s]/g, '');
        });
    });
    
    // ========================================
    // NOTIFICATION FUNCTION
    // ========================================
    function showNotification(message, type) {
        // Remove existing notification if any
        const existingNotification = document.querySelector('.notification-toast');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification-toast ${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
                <div class="notification-message">${message.replace(/\n/g, '<br>')}</div>
            </div>
            <button class="notification-close">&times;</button>
        `;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: ${type === 'success' ? '#2E8B57' : '#dc3545'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            min-width: 300px;
            max-width: 400px;
            animation: slideInRight 0.3s ease;
        `;
        
        const contentDiv = notification.querySelector('.notification-content');
        contentDiv.style.cssText = `
            display: flex;
            align-items: center;
            gap: 10px;
            flex: 1;
        `;
        
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            color: white;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0 5px;
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification) {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
        
        // Close button functionality
        closeBtn.addEventListener('click', () => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        });
    }
    
    // ========================================
    // HELPER FUNCTIONS
    // ========================================
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // ========================================
    // SMOOTH SCROLLING
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // ========================================
    // ADD ACTIVE CLASS TO CURRENT NAVIGATION
    // ========================================
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLink = document.querySelector(`.nav-links a[href="${currentPage}"]`);
    if (navLink) {
        navLink.classList.add('active');
    }
    
    // ========================================
    // SET MIN DATE FOR RESERVATION (TODAY)
    // ========================================
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
        
        // Max date 3 months from now
        const maxDate = new Date();
        maxDate.setMonth(maxDate.getMonth() + 3);
        dateInput.setAttribute('max', maxDate.toISOString().split('T')[0]);
    }
});

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);