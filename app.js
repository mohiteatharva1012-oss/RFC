/* ==========================================================================
   RAJMUDRA FITNESS CLUB - INTERACTIVE SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Navigation Scroll Effect
    // ==========================================================================
    const navbarHeader = document.querySelector('.navbar-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbarHeader.classList.add('scrolled');
        } else {
            navbarHeader.classList.remove('scrolled');
        }
        
        // Highlight active navigation links on scroll
        highlightNavLink();
    });

    // ==========================================================================
    // 2. Active Link Highlighting
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-item');

    function highlightNavLink() {
        let scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            if (scrollPosition >= section.offsetTop && scrollPosition < (section.offsetTop + section.offsetHeight)) {
                const currentId = section.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active-link');
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active-link');
                    }
                });
            }
        });
    }

    // ==========================================================================
    // 3. Mobile Navigation Menu Toggle
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinksContainer = document.getElementById('nav-links');

    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('open');
        navLinksContainer.classList.toggle('open');
    });

    // Close mobile nav when clicking a link
    const menuItems = document.querySelectorAll('.nav-menu a, .dropdown-menu a');
    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            mobileToggle.classList.remove('open');
            navLinksContainer.classList.remove('open');

            // Handle smooth scroll for franchise items that scroll to specific elements
            const scrollTarget = item.getAttribute('data-scroll');
            if (scrollTarget) {
                e.preventDefault();
                const targetElement = document.getElementById(scrollTarget);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                    // Flash the target element
                    targetElement.style.boxShadow = '0 0 30px rgba(212, 175, 55, 0.4)';
                    setTimeout(() => {
                        targetElement.style.boxShadow = '';
                    }, 1500);
                }
            }
        });
    });

    // ==========================================================================
    // 4. Mobile Dropdown Toggle (on Click)
    // ==========================================================================
    const dropdownTriggers = document.querySelectorAll('.dropdown-trigger');
    
    dropdownTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            if (window.innerWidth <= 1024) {
                e.preventDefault();
                const parent = trigger.parentElement;
                parent.classList.toggle('active');
            }
        });
    });

    // ==========================================================================
    // 5. Sliding Profile Drawer (User Profile & Dynamic Registration Form)
    // ==========================================================================
    const profileTrigger = document.getElementById('profile-trigger');
    const profileDrawer = document.getElementById('profile-drawer');
    const closeProfileDrawer = document.getElementById('close-profile-drawer');
    const profileDrawerOverlay = document.getElementById('profile-drawer-overlay');
    const drawerTitle = document.getElementById('drawer-title');
    const drawerContentArea = document.getElementById('drawer-content-area');

    const workoutRoutines = {
        'Muscle Gain': {
            category: 'PUSH DAY A',
            exercises: [
                'Incline Dumbbell Press (4 sets x 8-10 reps)',
                'Standing Overhead Press (3 sets x 8 reps)',
                'Weighted Dips (3 sets x 10 reps)',
                'Overhead Tricep Extension (3 sets x 12 reps)',
                'Cable Lateral Raises (4 sets x 15 reps)'
            ]
        },
        'Weight Loss': {
            category: 'HIIT CARDIO & CORE',
            exercises: [
                'Rowing Machine Intervals (5 sets x 500m)',
                'Kettlebell Swings (4 sets x 20 reps)',
                'Hanging Knee Raises (4 sets x 15 reps)',
                'Slam Balls (3 sets x 20 reps)',
                'Plank to Push-up (3 sets x 45 sec)'
            ]
        },
        'Strength': {
            category: 'POWER & STRENGTH',
            exercises: [
                'Barbell Back Squats (5 sets x 5 reps)',
                'Barbell Bench Press (5 sets x 5 reps)',
                'Conventional Deadlift (3 sets x 3 reps)',
                'Weighted Pull-ups (4 sets x 6 reps)',
                'Barbell Rows (3 sets x 8 reps)'
            ]
        },
        'General Fitness': {
            category: 'ATHLETIC MOBILITY',
            exercises: [
                'Goblet Squats (3 sets x 12 reps)',
                'DB Romanian Deadlifts (3 sets x 12 reps)',
                'TRX Suspension Rows (3 sets x 15 reps)',
                'Indian Club Mobility Flows (10 mins)',
                'Decompression Yoga Stretches (10 mins)'
            ]
        }
    };

    const genderAvatars = {
        'Male': 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=150&h=150',
        'Female': 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
        'Other': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150'
    };

    function updateStatusIndicator(isLoggedIn, gender = '') {
        const indicator = document.querySelector('.profile-container .status-indicator');
        const navImg = document.querySelector('.profile-container img');
        
        if (indicator) {
            if (isLoggedIn) {
                indicator.style.backgroundColor = '#2ecc71';
                indicator.style.boxShadow = '0 0 5px rgba(46, 204, 113, 0.6)';
            } else {
                indicator.style.backgroundColor = '#676974';
                indicator.style.boxShadow = 'none';
            }
        }
        
        if (navImg) {
            if (isLoggedIn && gender) {
                navImg.src = genderAvatars[gender] || genderAvatars['Other'];
            } else {
                navImg.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100';
            }
        }
    }

    function renderDrawer() {
        const userJson = localStorage.getItem('rfc_user_data');
        if (!userJson) {
            // Not registered state: Render Form
            if (drawerTitle) drawerTitle.textContent = 'START YOUR LEGACY';
            updateStatusIndicator(false);
            
            if (drawerContentArea) {
                drawerContentArea.innerHTML = `
                    <div class="register-welcome">
                        <i class="fa-solid fa-shield-halved welcome-icon"></i>
                        <h4>Activate Warrior Pass</h4>
                        <p>Become a member of Maharashtra's premium health club. Enter your details below to activate your account.</p>
                    </div>
                    
                    <form id="drawer-register-form" style="margin-top: 15px;">
                        <div class="form-group">
                            <label for="reg-name">Full Name</label>
                            <input type="text" id="reg-name" class="form-control" placeholder="Enter your full name" required>
                        </div>
                        <div class="form-group">
                            <label for="reg-email">Email Address</label>
                            <input type="email" id="reg-email" class="form-control" placeholder="name@domain.com" required>
                        </div>
                        <div class="form-group">
                            <label for="reg-phone">Phone Number</label>
                            <input type="tel" id="reg-phone" class="form-control" placeholder="+91 XXXXX XXXXX" required>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="reg-age">Age</label>
                                <input type="number" id="reg-age" class="form-control" placeholder="Age" min="12" max="100" required>
                            </div>
                            <div class="form-group">
                                <label for="reg-gender">Gender</label>
                                <select id="reg-gender" class="form-control" required>
                                    <option value="" disabled selected>Select</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>
                        <div class="form-group">
                            <label for="reg-goal">Fitness Goal</label>
                            <select id="reg-goal" class="form-control" required>
                                <option value="" disabled selected>Select goal</option>
                                <option value="Muscle Gain">Muscle Gain (Hypertrophy)</option>
                                <option value="Weight Loss">Weight Loss (Fat Loss)</option>
                                <option value="Strength">Strength & Power (Powerlifting)</option>
                                <option value="General Fitness">General Fitness & Mobility</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary btn-block" style="margin-top: 25px;">
                            <i class="fa-solid fa-crown"></i> ACTIVATE WARRIOR PASS
                        </button>
                    </form>
                `;
                
                // Bind form submit event listener
                const registerForm = document.getElementById('drawer-register-form');
                if (registerForm) {
                    registerForm.addEventListener('submit', (e) => {
                        e.preventDefault();
                        
                        const name = document.getElementById('reg-name').value;
                        const email = document.getElementById('reg-email').value;
                        const phone = document.getElementById('reg-phone').value;
                        const age = document.getElementById('reg-age').value;
                        const gender = document.getElementById('reg-gender').value;
                        const goal = document.getElementById('reg-goal').value;
                        
                        // Random Member ID
                        const randomId = Math.floor(10000 + Math.random() * 90000);
                        const memberId = `#RFC-${randomId}`;
                        
                        const newUserData = {
                            name,
                            email,
                            phone,
                            age,
                            gender,
                            goal,
                            memberId,
                            workoutsCount: Math.floor(Math.random() * 5), 
                            streak: Math.floor(Math.random() * 3) 
                        };
                        
                        localStorage.setItem('rfc_user_data', JSON.stringify(newUserData));
                        showToast(`Welcome ${name}! Your pass is now active.`, 'success');
                        renderDrawer();
                    });
                }
            }
        } else {
            // Registered state: Render User Profile
            const userData = JSON.parse(userJson);
            if (drawerTitle) drawerTitle.textContent = 'Royal Member Profile';
            updateStatusIndicator(true, userData.gender);
            
            const routine = workoutRoutines[userData.goal] || workoutRoutines['General Fitness'];
            const avatarUrl = genderAvatars[userData.gender] || genderAvatars['Other'];
            
            if (drawerContentArea) {
                drawerContentArea.innerHTML = `
                    <div class="user-profile-card animate-fade">
                        <div class="profile-drawer-avatar">
                            <img src="${avatarUrl}" alt="User Profile Image">
                        </div>
                        <h4 class="user-profile-name">${userData.name}</h4>
                        <span class="user-tier-badge"><i class="fa-solid fa-crown"></i> Royal Warrior</span>
                        <p class="user-id">Member ID: ${userData.memberId}</p>
                    </div>

                    <!-- Stats Grid -->
                    <div class="user-stats-grid animate-fade">
                        <div class="stat-box">
                            <span class="stat-val" id="drawer-workout-count">${userData.workoutsCount}</span>
                            <span class="stat-lbl">Workouts</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-val" id="drawer-streak-count">${userData.streak}d</span>
                            <span class="stat-lbl">Streak</span>
                        </div>
                        <div class="stat-box">
                            <span class="stat-val" style="color: #2ecc71;">Active</span>
                            <span class="stat-lbl">Status</span>
                        </div>
                    </div>

                    <!-- Today's Routine -->
                    <div class="drawer-info-section animate-fade">
                        <h5>Today's Royal Routine</h5>
                        <div class="info-card workout-card">
                            <div class="workout-title-row">
                                <span><i class="fa-solid fa-calendar-day text-gold"></i> Today's Workout</span>
                                <span class="workout-category">${routine.category}</span>
                            </div>
                            <ul class="workout-exercises">
                                ${routine.exercises.map(ex => `<li><i class="fa-regular fa-circle-play"></i> ${ex}</li>`).join('')}
                            </ul>
                        </div>
                    </div>

                    <button class="btn btn-primary btn-block" id="drawer-checkin-btn"><i class="fa-solid fa-circle-check"></i> Check In To Gym</button>
                    <button class="btn btn-secondary btn-block logout-btn" id="drawer-logout-btn"><i class="fa-solid fa-right-from-bracket"></i> Log Out</button>
                `;
                
                // Bind checkin and logout listeners
                const checkinBtn = document.getElementById('drawer-checkin-btn');
                const logoutBtn = document.getElementById('drawer-logout-btn');
                
                if (checkinBtn) {
                    checkinBtn.addEventListener('click', () => {
                        userData.workoutsCount++;
                        userData.streak++;
                        localStorage.setItem('rfc_user_data', JSON.stringify(userData));
                        
                        // Update UI numbers without re-rendering everything
                        const wkCount = document.getElementById('drawer-workout-count');
                        const strCount = document.getElementById('drawer-streak-count');
                        if (wkCount) wkCount.textContent = userData.workoutsCount;
                        if (strCount) strCount.textContent = `${userData.streak}d`;
                        
                        showToast(`Welcome back, ${userData.name}! Check-in successful. Go crush your workout!`, 'success');
                    });
                }
                
                if (logoutBtn) {
                    logoutBtn.addEventListener('click', () => {
                        localStorage.removeItem('rfc_user_data');
                        showToast('Logged out successfully!', 'default');
                        renderDrawer();
                    });
                }
            }
        }
    }

    function openDrawer() {
        renderDrawer();
        profileDrawer.classList.add('open');
        profileDrawerOverlay.classList.add('open');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    }

    function closeDrawer() {
        profileDrawer.classList.remove('open');
        profileDrawerOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    if (profileTrigger) profileTrigger.addEventListener('click', openDrawer);
    if (closeProfileDrawer) closeProfileDrawer.addEventListener('click', closeDrawer);
    if (profileDrawerOverlay) profileDrawerOverlay.addEventListener('click', closeDrawer);

    // Initial render of status indicator in navbar
    renderDrawer();

    // ==========================================================================
    // 6. Supplement Store Cart Operations & Toasts
    // ==========================================================================
    const cartCount = document.getElementById('cart-count');
    const floatingCart = document.getElementById('floating-cart');
    const addCartBtns = document.querySelectorAll('.btn-add-cart');
    const toastContainer = document.getElementById('toast-container');
    let itemsInCart = 0;

    addCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const productName = btn.getAttribute('data-product');
            itemsInCart++;
            
            // Update UI count
            cartCount.textContent = itemsInCart;
            
            // Show floating cart button
            if (itemsInCart > 0) {
                floatingCart.classList.add('active');
            }

            // Animate button click
            btn.innerHTML = 'Added <i class="fa-solid fa-check"></i>';
            btn.style.background = 'var(--crimson-gradient)';
            btn.style.color = '#ffffff';
            
            setTimeout(() => {
                btn.innerHTML = 'Add <i class="fa-solid fa-plus"></i>';
                btn.style.background = '';
                btn.style.color = '';
            }, 1500);

            // Pop toast alert
            showToast(`${productName} added to your RFC Royal Cart!`, 'success');
        });
    });

    // Toast alert builder
    function showToast(message, type = 'default') {
        const toast = document.createElement('div');
        toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
        
        const icon = type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-info-circle';
        toast.innerHTML = `
            <i class="${icon}"></i>
            <span>${message}</span>
        `;
        
        toastContainer.appendChild(toast);
        
        // Trigger transition
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        // Auto remove toast after 3s
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.remove();
            }, 400);
        }, 3000);
    }

    // Floating cart action (mock checkout)
    floatingCart.addEventListener('click', () => {
        showToast(`Proceeding to checkout with ${itemsInCart} premium items!`, 'success');
        setTimeout(() => {
            itemsInCart = 0;
            cartCount.textContent = 0;
            floatingCart.classList.remove('active');
        }, 1500);
    });

    // ==========================================================================
    // 7. Franchise Inquiry Modal & Form Operations
    // ==========================================================================
    const franchiseInquiryBtn = document.querySelector('.open-franchise-form');
    const franchiseModal = document.getElementById('franchise-modal');
    const franchiseModalOverlay = document.getElementById('franchise-modal-overlay');
    const closeFranchiseModal = document.getElementById('close-franchise-modal');
    const franchiseForm = document.getElementById('franchise-form');

    function openFranchiseModal() {
        franchiseModal.classList.add('open');
        franchiseModalOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeFranchiseModalFunc() {
        franchiseModal.classList.remove('open');
        franchiseModalOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    // Check if the CTA button exists before binding
    if (franchiseInquiryBtn) {
        franchiseInquiryBtn.addEventListener('click', openFranchiseModal);
    }
    
    closeFranchiseModal.addEventListener('click', closeFranchiseModalFunc);
    franchiseModalOverlay.addEventListener('click', closeFranchiseModalFunc);

    // Form Submission simulation
    franchiseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const clientName = document.getElementById('f-name').value;
        const clientEmail = document.getElementById('f-email').value;
        const clientPhone = document.getElementById('f-phone').value;
        const clientLocation = document.getElementById('f-location').value;
        const clientInvestment = document.getElementById('f-investment').value;
        const clientMessage = document.getElementById('f-message').value || "No additional message";
        
        // Construct a premium formatted message for WhatsApp
        const whatsappText = `👑 *RAJMUDRA FITNESS CLUB* 👑\n` +
                             `*New Franchise Inquiry*\n\n` +
                             `👤 *Name:* ${clientName}\n` +
                             `📧 *Email:* ${clientEmail}\n` +
                             `📞 *Phone:* ${clientPhone}\n` +
                             `📍 *Location:* ${clientLocation}\n` +
                             `💰 *Budget/Investment:* ${clientInvestment}\n` +
                             `📝 *Message:* ${clientMessage}`;
                             
        const encodedText = encodeURIComponent(whatsappText);
        const whatsappUrl = `https://wa.me/919028447346?text=${encodedText}`;
        
        // Open the WhatsApp chat with the pre-filled inquiry text
        window.open(whatsappUrl, '_blank');
        
        // Close modal
        closeFranchiseModalFunc();
        
        // Show success alerts
        showToast(`Inquiry formatted! Redirecting to WhatsApp...`, 'success');
        
        // Reset form
        franchiseForm.reset();
    });

    // Handle scroll target triggers in franchise dropdown menu directly
    const dropdownFranchiseLinks = document.querySelectorAll('.dropdown-menu a[data-scroll]');
    dropdownFranchiseLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('data-scroll');
            
            if (targetId === 'franchise-inquiry') {
                e.preventDefault();
                openFranchiseModal();
            }
        });
    });

    // ==========================================================================
    // 8. Exclusive Pillar Cards Detailed Modals (Zone Modals)
    // ==========================================================================
    const openFacilityBtns = document.querySelectorAll('.open-facility-modal');
    const zoneModal = document.getElementById('zone-modal');
    const zoneModalOverlay = document.getElementById('zone-modal-overlay');
    const closeZoneModal = document.getElementById('close-zone-modal');
    const zoneModalContent = document.getElementById('zone-modal-content');

    // Data details for exclusive zones
    const zoneData = {
        gym: {
            title: 'RFC Elite Gym Floor',
            image: 'assets/gym_floor.png',
            desc: 'Train on a world-class workout floor built for strength, performance, and biometrics. Our machines are handpicked and calibrated by master trainers to match natural body paths.',
            bullets: [
                'Hammer Strength, Life Fitness, and custom biometric machinery.',
                'Multi-station rigs for powerlifting and athletic calisthenics.',
                'Premium dumbbell arena ranging from 2.5kg up to 60kg.',
                'Dedicated shock-absorbing tracks for cardio and functional runs.',
                'Constant floor supervision by qualified, certified personal trainers.'
            ]
        },
        cafeteria: {
            title: 'RFC Health Cafeteria',
            image: 'assets/cafeteria.png',
            desc: 'Nutrition is 70% of the battle. Fuel your body immediately post-workout without leaving the facility. Our cafeteria serves premium ingredients specifically measured to fit your fitness plans.',
            bullets: [
                'Designer whey protein shakes, BCAA slushes, and recovery drinks.',
                'Freshly pressed organic greens and low-glycemic fruit juices.',
                'Custom nutrition meal bowls with precise macro breakdowns.',
                'High-protein wraps, oats jars, and keto-friendly healthy snacks.',
                'Direct consultation integration with RFC in-house nutritionists.'
            ]
        },
        yoga: {
            title: 'RFC Yoga & Zumba Studio',
            image: 'assets/yoga_zumba.png',
            desc: 'Add flexibility, stability, and high-energy cardiovascular health to your strength routine. Our studio features premium sound acoustics, customized lighting, and shock-absorbent wooden flooring.',
            bullets: [
                'Traditional Hatha, Vinyasa, and restorative Power Yoga sessions.',
                'High-calorie burning Zumba and cardio-dance classes.',
                'Certified yoga gurus and fitness dance instructors.',
                'Core strengthening Pilates and functional mobility circles.',
                'Clean mats, blocks, and training bands provided for all members.'
            ]
        },
        therapy: {
            title: 'RFC Recovery & Therapy Room',
            image: 'assets/therapy_room.png',
            desc: 'Recover like a professional. Sports performance relies heavily on tissue healing. Our sports therapy and rehabilitation room is staffed with professionals ready to help you recover and relax.',
            bullets: [
                'Therapeutic deep-tissue and recovery sports massages.',
                'Theragun percussion therapies and myofascial release.',
                'Posture assessment and orthopedic rehabilitation programs.',
                'Personalized recovery scheduling for active powerlifters and athletes.',
                'Qualified athletic physiotherapists and certified massage experts.'
            ]
        }
    };

    function openZoneModal(facilityKey) {
        const data = zoneData[facilityKey];
        if (!data) return;

        // Build HTML
        zoneModalContent.innerHTML = `
            <div class="facility-modal-layout">
                <img src="${data.image}" alt="${data.title}" class="facility-modal-img">
                <div class="facility-modal-info">
                    <h4>${data.title}</h4>
                    <p class="facility-modal-text">${data.desc}</p>
                    <ul class="facility-details-list">
                        ${data.bullets.map(bullet => `<li><i class="fa-solid fa-crown"></i> ${bullet}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;

        zoneModal.classList.add('open');
        zoneModalOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeZoneModalFunc() {
        zoneModal.classList.remove('open');
        zoneModalOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    openFacilityBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetFacility = btn.getAttribute('data-target');
            openZoneModal(targetFacility);
        });
    });

    // Make cards themselves clickable to open modal
    const exclusiveCards = document.querySelectorAll('.exclusive-card');
    exclusiveCards.forEach(card => {
        card.addEventListener('click', (e) => {
            const subpage = card.getAttribute('data-subpage');
            if (subpage) {
                window.location.href = subpage;
                return;
            }
            // Avoid double opening if button itself is clicked
            if (e.target.closest('.open-facility-modal')) return;
            const targetFacility = card.getAttribute('data-facility');
            openZoneModal(targetFacility);
        });
    });

    // Allow navbar dropdown to directly trigger zone modals
    const navbarDropdownZoneLinks = document.querySelectorAll('.dropdown-menu a[data-target]');
    navbarDropdownZoneLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetZone = link.getAttribute('data-target');
            openZoneModal(targetZone);
        });
    });

    closeZoneModal.addEventListener('click', closeZoneModalFunc);
    zoneModalOverlay.addEventListener('click', closeZoneModalFunc);

    // ==========================================================================
    // 9. Scroll Reveal Animations (Intersection Observer)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // ==========================================================================
    // 10. Number Counter Animation on Scroll
    // ==========================================================================
    const counterElements = document.querySelectorAll('.counter');
    let countersStarted = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersStarted) {
                startCounters();
                countersStarted = true;
            }
        });
    }, {
        threshold: 0.5
    });

    // Observe the quick-info-bar which contains the counters
    const quickInfoBar = document.querySelector('.quick-info-bar');
    if (quickInfoBar) {
        counterObserver.observe(quickInfoBar);
    }

    function startCounters() {
        counterElements.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const stepTime = Math.abs(Math.floor(duration / target));
            
            // Adjust step time for very small numbers to keep it slow enough
            const actualStep = Math.max(stepTime, 20);
            const increment = target / (duration / actualStep);
            
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, actualStep);
        });
    }

    // ==========================================================================
    // 11. Splash Screen Control (5-second Intro Timeout)
    // ==========================================================================
    const splashScreen = document.getElementById('splash-screen');
    if (splashScreen) {
        setTimeout(() => {
            // Fade out the splash screen
            splashScreen.classList.add('fade-out');
            // Remove scroll lock class from body
            document.body.classList.remove('splash-active');
            
            // Remove from DOM after transition finishes (0.8s)
            setTimeout(() => {
                splashScreen.remove();
            }, 800);
        }, 5000); // 5 seconds display duration
    }

    // ==========================================================================
    // 12. Interactive Franchise Map Switcher
    // ==========================================================================
    const locationCards = [
        {
            id: 'franchise-dharashiv',
            name: 'DHARASHIV FLAGSHIP LOCATION',
            subtitle: 'Visit our state-of-the-art flagship club and experience the Rajmudra Royal standard.',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3791.4398188177435!2d76.0353112!3d18.1887372!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc5a0222a0a2df3%3A0x7d63cdca11a764d0!2sOsmanabad%2C%20Maharashtra%20413501!5e0!3m2!1sen!2sin!4v1718872080000!5m2!1sen!2sin'
        },
        {
            id: 'franchise-paranda',
            name: 'PARANDA BRANCH LOCATION',
            subtitle: 'Shivaji Chowk Complex, Paranda, Maharashtra 413502.',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15124.978255375594!2d75.44199995!3d18.152433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc561fae4e58b19%3A0x3344078dbb4c3ab8!2sParanda%2C%20Maharashtra%20413502!5e0!3m2!1sen!2sin!4v1718872500000!5m2!1sen!2sin'
        },
        {
            id: 'franchise-tuljapur',
            name: 'TULJAPUR BRANCH LOCATION',
            subtitle: 'Next to bypass junction, Tuljapur, Maharashtra 413601.',
            mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15144.382025178652!2d76.1158913!3d18.0218765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc5befa234f9a0d%3A0x1d374826b52c34bc!2sTuljapur%2C%20Maharashtra%20413601!5e0!3m2!1sen!2sin!4v1718872600000!5m2!1sen!2sin'
        }
    ];

    const mapTitle = document.querySelector('.franchise-map-container .map-header h3');
    const mapSub = document.querySelector('.franchise-map-container .map-header .map-subtitle');
    const mapIframe = document.querySelector('.franchise-map-container .map-iframe-wrapper iframe');

    // Default: Dharashiv active
    const defaultCard = document.getElementById('franchise-dharashiv');
    if (defaultCard) {
        defaultCard.classList.add('active-location-card');
    }

    locationCards.forEach(loc => {
        const card = document.getElementById(loc.id);
        if (card && mapIframe && mapTitle && mapSub) {
            card.addEventListener('click', () => {
                // If it is already active, do nothing
                if (card.classList.contains('active-location-card')) return;

                // Remove active class from all location cards
                locationCards.forEach(l => {
                    const c = document.getElementById(l.id);
                    if (c) c.classList.remove('active-location-card');
                });
                
                // Add active class to clicked card
                card.classList.add('active-location-card');
                
                // Update iframe src with a smooth fade effect
                mapIframe.style.opacity = '0';
                setTimeout(() => {
                    mapIframe.src = loc.mapUrl;
                    mapTitle.innerHTML = `<i class="fa-solid fa-map-location-dot text-gold"></i> ${loc.name}`;
                    mapSub.textContent = loc.subtitle;
                    mapIframe.style.opacity = '1';
                }, 200);
            });
        }
    });
});
