class MohenjoDaroPresentation {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = 9;
        this.init();
    }

    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupApplication();
            });
        } else {
            this.setupApplication();
        }
    }

    setupApplication() {
        this.setupEventListeners();
        this.initializeSlides();
        this.updateUI();
        this.loadStoredProgress();
        console.log('Mohenjo Daro Presentation initialized successfully');
    }

    initializeSlides() {
        // Ensure all slides are properly set up
        const slides = document.querySelectorAll('.slide');
        console.log(`Found ${slides.length} slides`);
        
        slides.forEach((slide, index) => {
            // Make sure each slide has proper data-slide attribute
            slide.setAttribute('data-slide', index.toString());
            
            if (index === 0) {
                slide.classList.add('active');
                slide.style.display = 'block';
                slide.style.opacity = '1';
            } else {
                slide.classList.remove('active');
                slide.style.display = 'none';
                slide.style.opacity = '0';
            }
        });
        console.log(`Initialized ${slides.length} slides`);
    }

    setupEventListeners() {
        // Navigation buttons - Fix event handling
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (prevBtn) {
            // Remove any existing event listeners by cloning the node
            const newPrevBtn = prevBtn.cloneNode(true);
            prevBtn.parentNode.replaceChild(newPrevBtn, prevBtn);
            
            newPrevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Previous button clicked');
                this.previousSlide();
            });
        }
        
        if (nextBtn) {
            // Remove any existing event listeners by cloning the node
            const newNextBtn = nextBtn.cloneNode(true);
            nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);
            
            newNextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Next button clicked');
                this.nextSlide();
            });
        }

        // Fixed sidebar navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        console.log(`Found ${navLinks.length} navigation links`);
        
        navLinks.forEach((link, index) => {
            // Remove any existing event listeners by cloning the node
            const newLink = link.cloneNode(true);
            link.parentNode.replaceChild(newLink, link);
            
            newLink.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const slideIndex = parseInt(newLink.getAttribute('data-slide'));
                console.log(`Navigation clicked for slide: ${slideIndex} (link index: ${index})`);
                
                if (!isNaN(slideIndex) && slideIndex >= 0 && slideIndex < this.totalSlides) {
                    this.goToSlide(slideIndex);
                } else {
                    console.error('Invalid slide index:', slideIndex);
                }
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                    e.preventDefault();
                    this.previousSlide();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToSlide(0);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToSlide(this.totalSlides - 1);
                    break;
            }
        });

        // Add print button
        this.addPrintButton();

        // Add special interactions
        this.setupSpecialInteractions();
    }

    goToSlide(index) {
        console.log(`goToSlide called with index: ${index}, current: ${this.currentSlide}`);
        
        if (index < 0 || index >= this.totalSlides) {
            console.warn(`Invalid slide index: ${index}, valid range is 0-${this.totalSlides - 1}`);
            return false;
        }
        
        if (index === this.currentSlide) {
            console.log(`Already on slide ${index}`);
            return true;
        }
        
        // Hide all slides first
        const allSlides = document.querySelectorAll('.slide');
        console.log(`Found ${allSlides.length} slides to manage`);
        
        allSlides.forEach((slide, slideIndex) => {
            slide.classList.remove('active');
            slide.style.display = 'none';
            slide.style.opacity = '0';
        });

        // Show target slide
        const targetSlide = allSlides[index];
        if (targetSlide) {
            targetSlide.classList.add('active');
            targetSlide.style.display = 'block';
            
            // Force reflow
            targetSlide.offsetHeight;
            
            targetSlide.style.opacity = '1';
            console.log(`Successfully showing slide ${index}`);
        } else {
            console.error(`Slide ${index} not found in DOM`);
            return false;
        }

        this.currentSlide = index;
        this.updateUI();
        this.saveProgress();
        
        // Scroll to top of new slide
        window.scrollTo(0, 0);
        
        return true;
    }

    nextSlide() {
        console.log(`Next slide requested. Current: ${this.currentSlide}, Max: ${this.totalSlides - 1}`);
        if (this.currentSlide < this.totalSlides - 1) {
            const success = this.goToSlide(this.currentSlide + 1);
            if (success) {
                console.log(`Successfully advanced to slide ${this.currentSlide}`);
            }
        } else {
            console.log('Already at last slide');
        }
    }

    previousSlide() {
        console.log(`Previous slide requested. Current: ${this.currentSlide}`);
        if (this.currentSlide > 0) {
            const success = this.goToSlide(this.currentSlide - 1);
            if (success) {
                console.log(`Successfully went back to slide ${this.currentSlide}`);
            }
        } else {
            console.log('Already at first slide');
        }
    }

    updateUI() {
        // Update navigation buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (prevBtn) {
            prevBtn.disabled = this.currentSlide === 0;
            prevBtn.style.opacity = this.currentSlide === 0 ? '0.5' : '1';
        }
        if (nextBtn) {
            nextBtn.disabled = this.currentSlide === this.totalSlides - 1;
            nextBtn.style.opacity = this.currentSlide === this.totalSlides - 1 ? '0.5' : '1';
        }

        // Update sidebar navigation - Fix active states
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach((link) => {
            const slideIndex = parseInt(link.getAttribute('data-slide'));
            if (!isNaN(slideIndex)) {
                if (slideIndex === this.currentSlide) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            }
        });

        // Update progress indicator
        const progressFill = document.querySelector('.progress-fill');
        const progressText = document.querySelector('.progress-text');
        
        if (progressFill) {
            const progressPercent = ((this.currentSlide + 1) / this.totalSlides) * 100;
            progressFill.style.width = `${progressPercent}%`;
        }
        
        if (progressText) {
            progressText.textContent = `${this.currentSlide + 1} / ${this.totalSlides}`;
        }
        
        console.log(`UI updated for slide ${this.currentSlide}`);
    }

    setupSpecialInteractions() {
        // Board map interactions
        this.setupBoardMapInteractions();
        
        // Card interactions
        this.setupCardInteractions();
        
        // Turn phase interactions
        this.setupTurnPhaseInteractions();
        
        // Ability card interactions
        this.setupAbilityCardInteractions();

        // Victory card interactions
        this.setupVictoryCardInteractions();

        // Resource item interactions
        this.setupResourceInteractions();
    }

    setupBoardMapInteractions() {
        // Ancient cities
        const cities = document.querySelectorAll('.city');
        cities.forEach(city => {
            city.addEventListener('click', (e) => {
                e.preventDefault();
                const cityName = city.getAttribute('data-city');
                const cityFeatures = city.querySelector('.city-features').textContent;
                this.showCityDetails(cityName, cityFeatures, 'ancient');
            });

            city.addEventListener('mouseenter', () => {
                city.style.transform = 'scale(1.2)';
                city.style.zIndex = '10';
            });

            city.addEventListener('mouseleave', () => {
                city.style.transform = 'scale(1)';
                city.style.zIndex = '1';
            });
        });

        // Excavation sites
        const excavationSites = document.querySelectorAll('.excavation-site');
        excavationSites.forEach(site => {
            site.addEventListener('click', (e) => {
                e.preventDefault();
                const siteName = site.getAttribute('data-site');
                const siteFeatures = site.querySelector('.site-features').textContent;
                this.showCityDetails(siteName, siteFeatures, 'modern');
            });

            site.addEventListener('mouseenter', () => {
                site.style.transform = 'scale(1.2)';
                site.style.zIndex = '10';
            });

            site.addEventListener('mouseleave', () => {
                site.style.transform = 'scale(1)';
                site.style.zIndex = '1';
            });
        });

        // Trade routes
        const tradeRoutes = document.querySelectorAll('.trade-route');
        tradeRoutes.forEach(route => {
            route.addEventListener('click', (e) => {
                e.preventDefault();
                this.showTradeRouteInfo(route.textContent);
            });
        });
    }

    setupCardInteractions() {
        // Game card examples
        const gameCards = document.querySelectorAll('.game-card');
        gameCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                this.expandCardDetails(card);
            });

            card.addEventListener('mouseenter', () => {
                card.style.transform = 'scale(1.05) translateY(-5px)';
                card.style.boxShadow = '0 10px 25px rgba(184, 134, 11, 0.4)';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'scale(1) translateY(0)';
                card.style.boxShadow = '';
            });
        });
    }

    setupTurnPhaseInteractions() {
        // Turn phase items
        const turnPhases = document.querySelectorAll('.turn-phase');
        turnPhases.forEach(phase => {
            phase.addEventListener('click', (e) => {
                e.preventDefault();
                this.highlightTurnPhase(phase);
            });
        });

        // Action items
        const actionItems = document.querySelectorAll('.action-item');
        actionItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.selectAction(item);
            });
        });

        // Indicator items
        const indicatorItems = document.querySelectorAll('.indicator-item');
        indicatorItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.showIndicatorDetails(item);
            });
        });
    }

    setupAbilityCardInteractions() {
        // Ability card interactions
        const abilityCards = document.querySelectorAll('.ability-card');
        abilityCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                this.selectAbilityCard(card);
            });
        });
    }

    setupVictoryCardInteractions() {
        // Victory card interactions
        const victoryCards = document.querySelectorAll('.victory-card');
        victoryCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                this.highlightVictoryPath(card);
            });
        });
    }

    setupResourceInteractions() {
        // Resource item interactions
        const resourceItems = document.querySelectorAll('.resource-item');
        resourceItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.showResourceDetails(item);
            });
        });
    }

    showCityDetails(cityName, features, era) {
        const eraText = era === 'ancient' ? 'Ancient Era' : 'Modern Era';
        const message = `🏛️ ${cityName} (${eraText})\n\nFeatures: ${features}\n\nClick to learn more about this important ${era === 'ancient' ? 'Indus Valley' : 'archaeological'} location!`;
        
        // Create modal
        this.createModal(`${cityName} Details`, message);
        this.showArchaeologicalMessage(`🏺 Exploring ${cityName} in the ${eraText}!`);
    }

    showTradeRouteInfo(routeName) {
        const routeInfo = {
            '→ Mesopotamia': 'Important trade connection to Sumerian cities like Ur and Babylon. Traded ceramics, cotton, and precious stones.',
            '↙ Egypt': 'Long-distance trade route connecting to Egyptian civilization. Exchange of goods and cultural knowledge.',
            '↑ Central Asia': 'Northern trade route connecting to Afghanistan and Central Asian settlements. Source of metals and minerals.'
        };
        
        const info = routeInfo[routeName] || 'Ancient trade route connecting the Indus Valley to distant civilizations.';
        this.createModal('Trade Route', info);
        this.showArchaeologicalMessage(`🛣️ Discovered ancient trade route: ${routeName}`);
    }

    expandCardDetails(card) {
        const title = card.querySelector('.card-title').textContent;
        const cost = card.querySelector('.card-cost, .card-trigger').textContent;
        const effect = card.querySelector('.card-effect').textContent;
        const type = card.querySelector('.card-type').textContent;
        
        const details = `
            Card Type: ${type}
            Cost/Trigger: ${cost}
            
            Effect: ${effect}
            
            This card represents an important mechanic in Mohenjo Daro, connecting ancient civilization management with modern archaeological discovery.
        `;
        
        this.createModal(title, details);
        this.showArchaeologicalMessage(`📋 Examined ${title} card details!`);
    }

    highlightTurnPhase(phase) {
        // Remove highlight from all phases
        const allPhases = document.querySelectorAll('.turn-phase');
        allPhases.forEach(p => {
            p.style.background = '';
            p.style.borderColor = '';
        });
        
        // Highlight selected phase
        phase.style.background = 'linear-gradient(135deg, rgba(184, 134, 11, 0.2), rgba(210, 105, 30, 0.2))';
        phase.style.borderColor = 'var(--rusty-gold)';
        
        const phaseTitle = phase.querySelector('h4').textContent;
        this.showArchaeologicalMessage(`⏰ Turn Phase Active: ${phaseTitle}`);
        
        setTimeout(() => {
            phase.style.background = '';
            phase.style.borderColor = '';
        }, 3000);
    }

    selectAction(item) {
        // Toggle selection
        const isSelected = item.classList.contains('selected-action');
        
        if (isSelected) {
            item.classList.remove('selected-action');
            item.style.background = '';
            item.style.borderColor = '';
        } else {
            item.classList.add('selected-action');
            item.style.background = 'var(--color-bg-3)';
            item.style.borderColor = 'var(--rusty-gold)';
            
            const actionTitle = item.querySelector('h4').textContent;
            this.showArchaeologicalMessage(`⚡ Action Selected: ${actionTitle}`);
        }
    }

    showIndicatorDetails(item) {
        const title = item.querySelector('h4').textContent;
        const description = item.querySelector('p').textContent;
        
        const details = `
            Turn End Indicator: ${title}
            
            ${description}
            
            This indicator helps players understand when their turn is complete and ensures smooth gameplay flow in Mohenjo Daro.
        `;
        
        this.createModal(title, details);
        this.showArchaeologicalMessage(`📋 Turn Indicator: ${title}`);
    }

    selectAbilityCard(card) {
        // Remove selected state from all ability cards
        const allCards = document.querySelectorAll('.ability-card');
        allCards.forEach(c => c.classList.remove('selected'));
        
        // Add selected state to clicked card
        card.classList.add('selected');
        
        // Add special glow effect
        card.style.boxShadow = '0 0 25px rgba(184, 134, 11, 0.6)';
        
        // Get card title safely
        const titleElement = card.querySelector('h4');
        const cardTitle = titleElement ? titleElement.textContent : 'Unknown Card';
        
        // Show archaeological discovery message
        this.showArchaeologicalMessage(`🌀 You've discovered the "${cardTitle}" ability!`);
        
        setTimeout(() => {
            card.style.boxShadow = '';
        }, 3000);

        this.saveProgress();
    }

    highlightVictoryPath(card) {
        const titleElement = card.querySelector('h4');
        const victoryType = titleElement ? titleElement.textContent : 'Unknown Victory Path';
        
        // Add highlight effect
        const originalBackground = card.style.background;
        card.style.background = 'linear-gradient(135deg, rgba(210, 105, 30, 0.2), rgba(184, 134, 11, 0.2))';
        card.style.transform = 'scale(1.05)';
        
        // Show message
        this.showArchaeologicalMessage(`⭐ Victory Path Selected: ${victoryType}`);
        
        setTimeout(() => {
            card.style.background = originalBackground;
            card.style.transform = 'scale(1)';
        }, 2000);
    }

    showResourceDetails(item) {
        const titleElement = item.querySelector('h4');
        const descElement = item.querySelector('p');
        
        const resourceTitle = titleElement ? titleElement.textContent : 'Resource';
        const resourceDescription = descElement ? descElement.textContent : 'No description available.';
        
        this.createModal(resourceTitle, resourceDescription);
    }

    createModal(title, content) {
        // Create modal-like overlay
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        const modal = document.createElement('div');
        modal.style.cssText = `
            background: var(--indus-earth-brown);
            border: 3px solid var(--rusty-gold);
            border-radius: 12px;
            padding: 24px;
            max-width: 500px;
            margin: 20px;
            text-align: center;
            transform: scale(0.8);
            transition: transform 0.3s ease;
            max-height: 80vh;
            overflow-y: auto;
        `;
        
        modal.innerHTML = `
            <h3 style="color: var(--rusty-gold); margin-bottom: 16px; font-family: 'Crimson Text', serif;">${title}</h3>
            <p style="color: var(--color-text); line-height: 1.6; margin-bottom: 20px; white-space: pre-line;">${content}</p>
            <button style="background: var(--indus-terracotta); color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer;">Close</button>
        `;
        
        overlay.appendChild(modal);
        document.body.appendChild(overlay);
        
        // Animate in
        requestAnimationFrame(() => {
            overlay.style.opacity = '1';
            modal.style.transform = 'scale(1)';
        });
        
        // Close functionality
        const closeBtn = modal.querySelector('button');
        const closeModal = () => {
            overlay.style.opacity = '0';
            modal.style.transform = 'scale(0.8)';
            setTimeout(() => {
                if (document.body.contains(overlay)) {
                    document.body.removeChild(overlay);
                }
            }, 300);
        };
        
        closeBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeModal();
        });
        
        // Close with escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    }

    showArchaeologicalMessage(message) {
        const msgElement = document.createElement('div');
        msgElement.textContent = message;
        msgElement.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: var(--indus-terracotta);
            color: var(--color-cream-100);
            padding: 16px 24px;
            border-radius: 8px;
            font-weight: bold;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            border: 2px solid var(--rusty-gold);
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 300px;
            font-size: 14px;
        `;
        
        document.body.appendChild(msgElement);
        
        requestAnimationFrame(() => {
            msgElement.style.transform = 'translateX(0)';
        });
        
        setTimeout(() => {
            msgElement.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (document.body.contains(msgElement)) {
                    document.body.removeChild(msgElement);
                }
            }, 300);
        }, 4000);
    }

    saveProgress() {
        try {
            const progress = {
                currentSlide: this.currentSlide,
                selectedCards: [],
                selectedActions: []
            };

            // Save selected ability cards
            const selectedCards = document.querySelectorAll('.ability-card.selected');
            selectedCards.forEach(card => {
                const titleElement = card.querySelector('h4');
                if (titleElement) {
                    progress.selectedCards.push(titleElement.textContent);
                }
            });

            // Save selected actions
            const selectedActions = document.querySelectorAll('.action-item.selected-action');
            selectedActions.forEach(action => {
                const titleElement = action.querySelector('h4');
                if (titleElement) {
                    progress.selectedActions.push(titleElement.textContent);
                }
            });

            // Store in window object for session persistence
            window.mohenjoDaroProgress = progress;
        } catch (error) {
            console.warn('Could not save progress:', error);
        }
    }

    loadStoredProgress() {
        try {
            const progress = window.mohenjoDaroProgress;
            if (!progress) return;

            // Restore selected cards
            if (progress.selectedCards) {
                progress.selectedCards.forEach(cardTitle => {
                    const cards = document.querySelectorAll('.ability-card');
                    cards.forEach(card => {
                        const titleElement = card.querySelector('h4');
                        if (titleElement && titleElement.textContent === cardTitle) {
                            card.classList.add('selected');
                        }
                    });
                });
            }

            // Restore selected actions
            if (progress.selectedActions) {
                progress.selectedActions.forEach(actionTitle => {
                    const actions = document.querySelectorAll('.action-item');
                    actions.forEach(action => {
                        const titleElement = action.querySelector('h4');
                        if (titleElement && titleElement.textContent === actionTitle) {
                            action.classList.add('selected-action');
                            action.style.background = 'var(--color-bg-3)';
                            action.style.borderColor = 'var(--rusty-gold)';
                        }
                    });
                });
            }

            // Restore current slide last
            if (progress.currentSlide !== undefined && progress.currentSlide !== this.currentSlide) {
                setTimeout(() => {
                    this.goToSlide(progress.currentSlide);
                }, 100);
            }
        } catch (error) {
            console.warn('Could not load stored progress:', error);
        }
    }

    addPrintButton() {
        const printBtn = document.createElement('button');
        printBtn.textContent = '🖨️ Print';
        printBtn.className = 'nav-btn print-btn';
        printBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.print();
        });
        
        const navControls = document.querySelector('.nav-controls');
        if (navControls) {
            navControls.appendChild(printBtn);
        }
    }

    // Utility methods
    exportProgress() {
        const progress = window.mohenjoDaroProgress || {};
        const dataStr = JSON.stringify(progress, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = 'mohenjo-daro-progress.json';
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    }

    resetProgress() {
        if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
            // Reset selected cards
            const selectedCards = document.querySelectorAll('.ability-card.selected');
            selectedCards.forEach(card => {
                card.classList.remove('selected');
            });

            // Reset selected actions
            const selectedActions = document.querySelectorAll('.action-item.selected-action');
            selectedActions.forEach(action => {
                action.classList.remove('selected-action');
                action.style.background = '';
                action.style.borderColor = '';
            });

            // Go to first slide
            this.goToSlide(0);

            // Clear stored progress
            window.mohenjoDaroProgress = null;
            
            this.showArchaeologicalMessage('🏺 Progress reset! Starting fresh exploration of Mohenjo Daro.');
        }
    }

    showKeyboardShortcuts() {
        const shortcuts = `
            Keyboard Shortcuts for Mohenjo Daro:
            ← → Arrow keys: Navigate between slides
            Home: Go to title slide
            End: Go to final slide
            Escape: Close modal dialogs
            
            Interactive Elements:
            • Click cities and excavation sites on board maps
            • Click card examples for detailed information
            • Click turn phases to highlight them
            • Click actions to select/deselect them
            • Click ability cards to discover them
            • Click victory paths to highlight them
        `;
        alert(shortcuts);
    }
}

// Initialize the presentation
let presentation;

function initializeMohenjoDaroPresentation() {
    presentation = new MohenjoDaroPresentation();
    
    // Make presentation globally available
    window.mohenjoDaroPresentation = presentation;
    
    // Add utility functions
    window.mohenjoDaroUtils = {
        exportProgress: () => presentation.exportProgress(),
        resetProgress: () => presentation.resetProgress(),
        showShortcuts: () => presentation.showKeyboardShortcuts(),
        goToSlide: (index) => presentation.goToSlide(index),
        getCurrentSlide: () => presentation.currentSlide
    };
    
    console.log('🏺 Mohenjo Daro: The Dual Age Civilization Loaded!');
    console.log('⚱️ Use arrow keys to navigate through 4,500 years of history');
    console.log('🏛️ Click on cities and excavation sites to explore them');
    console.log('🌊 Interact with card examples to see detailed designs');
    console.log('🔍 Explore both Ancient and Modern eras of the Indus Valley');
    console.log('💾 Progress is automatically saved throughout your journey');
    
    // Show welcome message after a brief delay
    setTimeout(() => {
        presentation.showArchaeologicalMessage('🏺 Welcome to Mohenjo Daro! Begin your journey through the ancient Indus Valley Civilization.');
    }, 1000);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeMohenjoDaroPresentation);
} else {
    initializeMohenjoDaroPresentation();
}