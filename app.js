 document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            goToSlide(currentIndex - 1);
        } else if (e.key === 'ArrowRight') {
            goToSlide(currentIndex + 1);
        }
    });
    
    // Handle window resize to recalculate slide width
    window.addEventListener('resize', () => {
        // Reset swiper container position
        swiperContainer.style.transition = 'none';
        
        // Get new slide width after resize
        const newSlideWidth = slides[0].offsetWidth;
        
        // Update slide width variable
        slideWidth = newSlideWidth;
        
        // Go to current slide with new dimensions
        goToSlide(currentIndex);
        
        // Re-enable transitions after adjustment
        setTimeout(() => {
            swiperContainer.style.transition = 'transform 0.3s ease';
        }, 50);
    });

    document.addEventListener('DOMContentLoaded', function() {
            const mobileToggle = document.getElementById('mobile-menu-toggle');
            const menuItems = document.getElementById('menu-items');
            function checkScreenSize() {
                if (window.innerWidth <= 768) {
                    menuItems.classList.remove('show');
                } else {
                    menuItems.classList.add('show');
                }
            }
            checkScreenSize();
            mobileToggle.addEventListener('click', function() {
                menuItems.classList.toggle('show');
                mobileToggle.classList.toggle('active');
            });
            
            window.addEventListener('resize', checkScreenSize);
        });
      document.querySelector('.mobile-menu-toggle').addEventListener('click', function() {
            document.querySelector('.nav-cart').classList.toggle('show');
            document.querySelector('.nav_search').classList.toggle('show');
        });
    document.addEventListener('DOMContentLoaded', function() {
        const searchBar = document.querySelector('.search_bar');
        const searchButton = document.querySelector('.search_button');
        
        searchBar.addEventListener('focus', function() {
            this.style.borderColor = '#0b5ed7';
        });
        
        searchBar.addEventListener('blur', function() {
            this.style.borderColor = '#0D6EFD';
        });
        searchButton.addEventListener('mousedown', function() {
            this.style.backgroundColor = '#0951c3';
        });
        
        searchButton.addEventListener('mouseup', function() {
            this.style.backgroundColor = '#0D6EFD';
            
            // Just for visual feedback (non-functional)
            if (searchBar.value.trim() !== '') {
                alert('This is a non-functional search bar for demonstration purposes only.');
            } else {
                searchBar.placeholder = 'Please enter a search term...';
                setTimeout(() => {
                    searchBar.placeholder = 'Search';
                }, 2000);
            }
        });
        
        // Add dropdown animation for select
        const selectOption = document.querySelector('.select_option');
        selectOption.addEventListener('change', function() {
            this.blur();
        });
    });
    document.addEventListener('DOMContentLoaded', function() {
    const productGrid = document.querySelector('.products-grid');
    const dots = document.querySelectorAll('.dot');
    
    if (productGrid && dots.length > 0 && window.innerWidth <= 991) {
        productGrid.addEventListener('scroll', function() {
            const scrollPosition = productGrid.scrollLeft;
            const maxScroll = productGrid.scrollWidth - productGrid.clientWidth;
            const scrollPercentage = scrollPosition / maxScroll;
            
            // Calculate which dot should be active based on scroll percentage
            const activeDotIndex = Math.min(
                Math.floor(scrollPercentage * dots.length),
                dots.length - 1
            );
            
            // Update active dot
            dots.forEach((dot, index) => {
                if (index === activeDotIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        });
    }
});
document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements for services swiper
    const servicesSwiper = document.getElementById('servicesSwiper');
    const servicesSlides = document.querySelectorAll('#servicesSwiper .swiper-slide');
    const servicesPagination = document.getElementById('servicesPagination');
    const servicesPrevButton = document.querySelector('.mobile-services-swiper .swiper-button-prev');
    const servicesNextButton = document.querySelector('.mobile-services-swiper .swiper-button-next');
    
    let servicesCurrentIndex = 0;
    let servicesSlideWidth = 0;
    let servicesTouchStartX = 0;
    let servicesTouchEndX = 0;
    
    // Initialize services swiper
    function initServicesSwiper() {
        // Get current slide width
        servicesSlideWidth = servicesSlides[0].offsetWidth;
        
        // Create pagination bullets
        createServicesPagination();
        
        // Set up event listeners
        setupServicesEvents();
    }
    
    // Create pagination bullets for services
    function createServicesPagination() {
        servicesPagination.innerHTML = '';
        for (let i = 0; i < servicesSlides.length; i++) {
            const bullet = document.createElement('div');
            bullet.classList.add('swiper-pagination-bullet');
            if (i === 0) {
                bullet.classList.add('swiper-pagination-bullet-active');
            }
            bullet.addEventListener('click', () => {
                goToServicesSlide(i);
            });
            servicesPagination.appendChild(bullet);
        }
    }
    
    // Go to specific services slide
    function goToServicesSlide(index) {
        if (index < 0) {
            index = 0;
        } else if (index > servicesSlides.length - 1) {
            index = servicesSlides.length - 1;
        }
        
        servicesCurrentIndex = index;
        const offset = -servicesSlideWidth * servicesCurrentIndex;
        servicesSwiper.style.transform = `translateX(${offset}px)`;
        
        // Update pagination
        updateServicesPagination();
    }
    
    // Update active services pagination bullet
    function updateServicesPagination() {
        const bullets = document.querySelectorAll('#servicesPagination .swiper-pagination-bullet');
        bullets.forEach((bullet, index) => {
            if (index === servicesCurrentIndex) {
                bullet.classList.add('swiper-pagination-bullet-active');
            } else {
                bullet.classList.remove('swiper-pagination-bullet-active');
            }
        });
    }
    
    // Handle services swipe
    function handleServicesSwipe() {
        const swipeThreshold = 50;
        
        if (servicesTouchEndX < servicesTouchStartX - swipeThreshold) {
            // Swipe left - go to next slide
            goToServicesSlide(servicesCurrentIndex + 1);
        } else if (servicesTouchEndX > servicesTouchStartX + swipeThreshold) {
            // Swipe right - go to previous slide
            goToServicesSlide(servicesCurrentIndex - 1);
        }
    }
    
    // Set up event listeners for services swiper
    function setupServicesEvents() {
        // Handle next/prev buttons
        servicesPrevButton.addEventListener('click', () => {
            goToServicesSlide(servicesCurrentIndex - 1);
        });
        
        servicesNextButton.addEventListener('click', () => {
            goToServicesSlide(servicesCurrentIndex + 1);
        });
        
        // Handle touch events for swipe functionality
        servicesSwiper.addEventListener('touchstart', (e) => {
            servicesTouchStartX = e.changedTouches[0].screenX;
        });
        
        servicesSwiper.addEventListener('touchend', (e) => {
            servicesTouchEndX = e.changedTouches[0].screenX;
            handleServicesSwipe();
        });
        
        // Handle keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                goToServicesSlide(servicesCurrentIndex - 1);
            } else if (e.key === 'ArrowRight') {
                goToServicesSlide(servicesCurrentIndex + 1);
            }
        });
    }
    
    // Handle window resize to recalculate slide width
    window.addEventListener('resize', () => {
        // Only run if the mobile swiper is visible
        if (window.getComputedStyle(document.querySelector('.mobile-services-swiper')).display === 'block') {
            // Temporarily disable transitions
            servicesSwiper.style.transition = 'none';
            
            // Get new slide width
            servicesSlideWidth = servicesSlides[0].offsetWidth;
            
            // Go to current slide with new dimensions
            goToServicesSlide(servicesCurrentIndex);
            
            // Re-enable transitions after adjustment
            setTimeout(() => {
                servicesSwiper.style.transition = 'transform 0.3s ease';
            }, 50);
        }
    });
    
    // Initialize services swiper if it exists
    if (servicesSwiper) {
        initServicesSwiper();
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const toggleButton = document.getElementById('suppliers-toggle');
    const suppliersList = document.getElementById('suppliers-list');
    
    if (!toggleButton || !suppliersList) {
        console.error('Required elements not found. Check IDs.');
        return;
    }
    
    // Initial state based on screen size
    function checkScreenSize() {
        if (window.innerWidth <= 768) {
            suppliersList.classList.remove('show');
            toggleButton.textContent = 'View suppliers by region';
            toggleButton.classList.remove('active');
        } else {
            // Make sure list is visible on larger screens
            suppliersList.classList.add('show');
        }
    }
    
    // Run on page load
    checkScreenSize();
    
    // Toggle suppliers list when clicked
    toggleButton.addEventListener('click', function() {
        suppliersList.classList.toggle('show');
        toggleButton.classList.toggle('active');
        
        // Update button text based on state
        if (suppliersList.classList.contains('show')) {
            toggleButton.textContent = 'Hide suppliers';
        } else {
            toggleButton.textContent = 'View suppliers by region';
        }
    });
    
    // Check screen size on resize
    window.addEventListener('resize', checkScreenSize);
});

 document.addEventListener('DOMContentLoaded', function() {
        const filterToggle = document.getElementById('filterToggle');
        const filterSidebar = document.getElementById('filterSidebar');
        const filterOverlay = document.getElementById('filterOverlay');
        const closeFilter = document.getElementById('closeFilter');
        const filterHeaders = document.querySelectorAll('.filter-header');
        filterHeaders.forEach(header => {
            header.addEventListener('click', function() {
                const content = this.nextElementSibling;
                const icon = this.querySelector('i');
                
                if (content.style.display === 'none') {
                    content.style.display = 'block';
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-up');
                } else {
                    content.style.display = 'none';
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                }
            });
        });

        // Mobile filter toggle
        filterToggle.addEventListener('click', function() {
            filterSidebar.classList.add('active');
            filterOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        // Close filter on mobile
        closeFilter.addEventListener('click', function() {
            filterSidebar.classList.remove('active');
            filterOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        filterOverlay.addEventListener('click', function() {
            filterSidebar.classList.remove('active');
            filterOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Price range slider
        const priceRange = document.getElementById('priceRange');
        const minPrice = document.getElementById('min-price');
        const maxPrice = document.getElementById('max-price');

        priceRange.addEventListener('input', function() {
            maxPrice.value = this.value;
        });

        minPrice.addEventListener('input', function() {
            if (parseInt(this.value) > parseInt(maxPrice.value)) {
                this.value = maxPrice.value;
            }
        });

        maxPrice.addEventListener('input', function() {
            if (parseInt(this.value) < parseInt(minPrice.value)) {
                this.value = minPrice.value;
            }
            priceRange.value = this.value;
        });
    });
    document.addEventListener('DOMContentLoaded', function() {
            const mobileToggle = document.getElementById('mobile-menu-toggle');
            const menuItems = document.getElementById('menu-items');
            function checkScreenSize() {
                if (window.innerWidth <= 768) {
                    menuItems.classList.remove('show');
                } else {
                    menuItems.classList.add('show');
                }
            }
            checkScreenSize();
            mobileToggle.addEventListener('click', function() {
                menuItems.classList.toggle('show');
                mobileToggle.classList.toggle('active');
            });
            
            window.addEventListener('resize', checkScreenSize);
        });
      document.querySelector('.mobile-menu-toggle').addEventListener('click', function() {
            document.querySelector('.nav-cart').classList.toggle('show');
            document.querySelector('.nav_search').classList.toggle('show');
        });
    document.addEventListener('DOMContentLoaded', function() {
        const searchBar = document.querySelector('.search_bar');
        const searchButton = document.querySelector('.search_button');
        
        searchBar.addEventListener('focus', function() {
            this.style.borderColor = '#0b5ed7';
        });
        
        searchBar.addEventListener('blur', function() {
            this.style.borderColor = '#0D6EFD';
        });
        searchButton.addEventListener('mousedown', function() {
            this.style.backgroundColor = '#0951c3';
        });
        
        searchButton.addEventListener('mouseup', function() {
            this.style.backgroundColor = '#0D6EFD';
            
            // Just for visual feedback (non-functional)
            if (searchBar.value.trim() !== '') {
                alert('This is a non-functional search bar for demonstration purposes only.');
            } else {
                searchBar.placeholder = 'Please enter a search term...';
                setTimeout(() => {
                    searchBar.placeholder = 'Search';
                }, 2000);
            }
        });
        
        // Add dropdown animation for select
        const selectOption = document.querySelector('.select_option');
        selectOption.addEventListener('change', function() {
            this.blur();
        });
    }); 
    
document.addEventListener('DOMContentLoaded', function() {
        const filterToggle = document.getElementById('filterToggle');
        const filterSidebar = document.getElementById('filterSidebar');
        const filterOverlay = document.getElementById('filterOverlay');
        const closeFilter = document.getElementById('closeFilter');
        const filterHeaders = document.querySelectorAll('.filter-header');
        filterHeaders.forEach(header => {
            header.addEventListener('click', function() {
                const content = this.nextElementSibling;
                const icon = this.querySelector('i');
                
                if (content.style.display === 'none') {
                    content.style.display = 'block';
                    icon.classList.remove('fa-chevron-down');
                    icon.classList.add('fa-chevron-up');
                } else {
                    content.style.display = 'none';
                    icon.classList.remove('fa-chevron-up');
                    icon.classList.add('fa-chevron-down');
                }
            });
        });

        // Mobile filter toggle
        filterToggle.addEventListener('click', function() {
            filterSidebar.classList.add('active');
            filterOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        // Close filter on mobile
        closeFilter.addEventListener('click', function() {
            filterSidebar.classList.remove('active');
            filterOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        filterOverlay.addEventListener('click', function() {
            filterSidebar.classList.remove('active');
            filterOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Price range slider
        const priceRange = document.getElementById('priceRange');
        const minPrice = document.getElementById('min-price');
        const maxPrice = document.getElementById('max-price');

        priceRange.addEventListener('input', function() {
            maxPrice.value = this.value;
        });

        minPrice.addEventListener('input', function() {
            if (parseInt(this.value) > parseInt(maxPrice.value)) {
                this.value = maxPrice.value;
            }
        });

        maxPrice.addEventListener('input', function() {
            if (parseInt(this.value) < parseInt(minPrice.value)) {
                this.value = minPrice.value;
            }
            priceRange.value = this.value;
        });
    });
  // Toggle filters on mobile
  const filterToggle = document.querySelector('.filter-toggle');
        const filterTags = document.querySelector('.fil-tags');
        
        if (filterToggle) {
            filterToggle.addEventListener('click', () => {
                filterTags.classList.toggle('collapsed');
                filterToggle.textContent = filterTags.classList.contains('collapsed') 
                    ? 'Show Filters (6)' 
                    : 'Hide Filters (6)';
            });
        }

        // Initialize for mobile view
        function checkViewport() {
            if (window.innerWidth <= 768) {
                filterTags.classList.add('collapsed');
            } else {
                filterTags.classList.remove('collapsed');
            }
        }

        // Check on load and resize
        window.addEventListener('load', checkViewport);
        window.addEventListener('resize', checkViewport);

        // Remove tag functionality
        const removeTags = document.querySelectorAll('.remove-tag');
        removeTags.forEach(button => {
            button.addEventListener('click', () => {
                const tag = button.parentElement;
                tag.remove();
                updateFilterCount();
            });
        });

        // Clear all functionality
        const clearAll = document.querySelector('.clear-all');
        clearAll.addEventListener('click', () => {
            const tags = document.querySelectorAll('.tag');
            tags.forEach(tag => tag.remove());
            updateFilterCount();
        });

        // Update filter count
        function updateFilterCount() {
            const tagCount = document.querySelectorAll('.tag').length;
            if (filterToggle) {
                filterToggle.textContent = filterTags.classList.contains('collapsed') 
                    ? `Show Filters (${tagCount})` 
                    : `Hide Filters (${tagCount})`;
            }
        }  
        document.addEventListener('DOMContentLoaded', function() {
            const mobileToggle = document.getElementById('mobile-menu-toggle');
            const menuItems = document.getElementById('menu-items');
            function checkScreenSize() {
                if (window.innerWidth <= 768) {
                    menuItems.classList.remove('show');
                } else {
                    menuItems.classList.add('show');
                }
            }
            checkScreenSize();
            mobileToggle.addEventListener('click', function() {
                menuItems.classList.toggle('show');
                mobileToggle.classList.toggle('active');
            });
            
            window.addEventListener('resize', checkScreenSize);
        });
      document.querySelector('.mobile-menu-toggle').addEventListener('click', function() {
            document.querySelector('.nav-cart').classList.toggle('show');
            document.querySelector('.nav_search').classList.toggle('show');
        });
    document.addEventListener('DOMContentLoaded', function() {
        const searchBar = document.querySelector('.search_bar');
        const searchButton = document.querySelector('.search_button');
        
        searchBar.addEventListener('focus', function() {
            this.style.borderColor = '#0b5ed7';
        });
        
        searchBar.addEventListener('blur', function() {
            this.style.borderColor = '#0D6EFD';
        });
        searchButton.addEventListener('mousedown', function() {
            this.style.backgroundColor = '#0951c3';
        });
        
        searchButton.addEventListener('mouseup', function() {
            this.style.backgroundColor = '#0D6EFD';
            
            // Just for visual feedback (non-functional)
            if (searchBar.value.trim() !== '') {
                alert('This is a non-functional search bar for demonstration purposes only.');
            } else {
                searchBar.placeholder = 'Please enter a search term...';
                setTimeout(() => {
                    searchBar.placeholder = 'Search';
                }, 2000);
            }
        });
        
        // Add dropdown animation for select
        const selectOption = document.querySelector('.select_option');
        selectOption.addEventListener('change', function() {
            this.blur();
        });
    });
  // Select all thumbnails
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.querySelector('.main-product-image');
    
    // Add click event to each thumbnail
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            // Remove active class from all thumbnails
            thumbnails.forEach(thumb => thumb.classList.remove('active'));
            
            // Add active class to clicked thumbnail
            this.classList.add('active');
            
            // Update main image source
            const imgSrc = this.querySelector('img').src;
            mainImage.src = imgSrc;
        });
    });
    document.addEventListener('DOMContentLoaded', function() {
    // Only initialize if we're on mobile
    if (window.innerWidth <= 600) {
        const slider = document.querySelector('.rp-grid');
        const indicators = document.querySelectorAll('.indicator');
        let isDown = false;
        let startX;
        let scrollLeft;
        
        // Touch events for mobile swipe
        slider.addEventListener('touchstart', (e) => {
            isDown = true;
            startX = e.touches[0].pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });
        
        slider.addEventListener('touchend', () => {
            isDown = false;
            updateIndicators();
        });
        
        slider.addEventListener('touchcancel', () => {
            isDown = false;
        });
        
        slider.addEventListener('touchmove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.touches[0].pageX - slider.offsetLeft;
            const walk = (x - startX);
            slider.scrollLeft = scrollLeft - walk;
        });
        
        // Update indicators based on scroll position
        function updateIndicators() {
            const scrollPosition = slider.scrollLeft;
            const maxScroll = slider.scrollWidth - slider.clientWidth;
            const scrollPercentage = scrollPosition / maxScroll;
            
            if (scrollPercentage < 0.33) {
                setActiveIndicator(0);
            } else if (scrollPercentage < 0.66) {
                setActiveIndicator(1);
            } else {
                setActiveIndicator(2);
            }
        }
        
        function setActiveIndicator(index) {
            indicators.forEach((indicator, i) => {
                if (i === index) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        }
        
        // Listen for scroll events to update indicators
        slider.addEventListener('scroll', () => {
            updateIndicators();
        });
        
        // Click on indicators to scroll to position
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                const scrollWidth = slider.scrollWidth - slider.clientWidth;
                let targetScroll;
                
                if (index === 0) targetScroll = 0;
                else if (index === 1) targetScroll = scrollWidth / 2;
                else targetScroll = scrollWidth;
                
                slider.scrollTo({
                    left: targetScroll,
                    behavior: 'smooth'
                });
                
                setActiveIndicator(index);
            });
        });
    }
});
document.addEventListener('DOMContentLoaded', function() {
            const mobileToggle = document.getElementById('mobile-menu-toggle');
            const menuItems = document.getElementById('menu-items');
            function checkScreenSize() {
                if (window.innerWidth <= 768) {
                    menuItems.classList.remove('show');
                } else {
                    menuItems.classList.add('show');
                }
            }
            checkScreenSize();
            mobileToggle.addEventListener('click', function() {
                menuItems.classList.toggle('show');
                mobileToggle.classList.toggle('active');
            });
            
            window.addEventListener('resize', checkScreenSize);
        });
      document.querySelector('.mobile-menu-toggle').addEventListener('click', function() {
            document.querySelector('.nav-cart').classList.toggle('show');
            document.querySelector('.nav_search').classList.toggle('show');
        });
    document.addEventListener('DOMContentLoaded', function() {
        const searchBar = document.querySelector('.search_bar');
        const searchButton = document.querySelector('.search_button');
        
        searchBar.addEventListener('focus', function() {
            this.style.borderColor = '#0b5ed7';
        });
        
        searchBar.addEventListener('blur', function() {
            this.style.borderColor = '#0D6EFD';
        });
        searchButton.addEventListener('mousedown', function() {
            this.style.backgroundColor = '#0951c3';
        });
        
        searchButton.addEventListener('mouseup', function() {
            this.style.backgroundColor = '#0D6EFD';
            
            // Just for visual feedback (non-functional)
            if (searchBar.value.trim() !== '') {
                alert('This is a non-functional search bar for demonstration purposes only.');
            } else {
                searchBar.placeholder = 'Please enter a search term...';
                setTimeout(() => {
                    searchBar.placeholder = 'Search';
                }, 2000);
            }
        });
        
        // Add dropdown animation for select
        const selectOption = document.querySelector('.select_option');
        selectOption.addEventListener('change', function() {
            this.blur();
        });
    });
 document.addEventListener('DOMContentLoaded', function() {
            const mobileToggle = document.getElementById('mobile-menu-toggle');
            const menuItems = document.getElementById('menu-items');
            function checkScreenSize() {
                if (window.innerWidth <= 768) {
                    menuItems.classList.remove('show');
                } else {
                    menuItems.classList.add('show');
                }
            }
            checkScreenSize();
            mobileToggle.addEventListener('click', function() {
                menuItems.classList.toggle('show');
                mobileToggle.classList.toggle('active');
            });
            
            window.addEventListener('resize', checkScreenSize);
        });
      document.querySelector('.mobile-menu-toggle').addEventListener('click', function() {
            document.querySelector('.nav-cart').classList.toggle('show');
            document.querySelector('.nav_search').classList.toggle('show');
        });
    document.addEventListener('DOMContentLoaded', function() {
        const searchBar = document.querySelector('.search_bar');
        const searchButton = document.querySelector('.search_button');
        
        searchBar.addEventListener('focus', function() {
            this.style.borderColor = '#0b5ed7';
        });
        
        searchBar.addEventListener('blur', function() {
            this.style.borderColor = '#0D6EFD';
        });
        searchButton.addEventListener('mousedown', function() {
            this.style.backgroundColor = '#0951c3';
        });
        
        searchButton.addEventListener('mouseup', function() {
            this.style.backgroundColor = '#0D6EFD';
            
            // Just for visual feedback (non-functional)
            if (searchBar.value.trim() !== '') {
                alert('This is a non-functional search bar for demonstration purposes only.');
            } else {
                searchBar.placeholder = 'Please enter a search term...';
                setTimeout(() => {
                    searchBar.placeholder = 'Search';
                }, 2000);
            }
        });
        
        // Add dropdown animation for select
        const selectOption = document.querySelector('.select_option');
        selectOption.addEventListener('change', function() {
            this.blur();
        });
    });
    document.addEventListener('DOMContentLoaded', function() {
            // Remove buttons
            const removeButtons = document.querySelectorAll('.btnremove');
            removeButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const cartItem = this.closest('.cart-item');
                    if(cartItem) {
                        cartItem.style.display = 'none';
                    }
                });
            });
            
            // Remove all button
            const removeAllButton = document.querySelector('.btn-remove-all');
            if(removeAllButton) {
                removeAllButton.addEventListener('click', function() {
                    const cartItems = document.querySelectorAll('.cart-item');
                    cartItems.forEach(item => {
                        item.style.display = 'none';
                    });
                });
            }
            
            // Back to shop button
            const backButton = document.querySelector('.btn-back');
            if(backButton) {
                backButton.addEventListener('click', function() {
                    alert('Returning to shop...');
                });
            }
            
            // Checkout button
            const checkoutButton = document.querySelector('.btncheckout');
            if(checkoutButton) {
                checkoutButton.addEventListener('click', function() {
                    alert('Proceeding to checkout...');
                });
            }
        });
        document.addEventListener('DOMContentLoaded', function() {
            const swiperContainer = document.querySelector('.swiper-container');
            const swiperWrapper = document.querySelector('.swiper-wrapper');
            const slides = document.querySelectorAll('.swiper-slide');
            const bullets = document.querySelectorAll('.swiper-pagination-bullet');
            const prevButton = document.querySelector('.swiper-button-prev');
            const nextButton = document.querySelector('.swiper-button-next');
            
            let currentIndex = 0;
            let startX, moveX;
            
            // Handle pagination bullets
            bullets.forEach((bullet, index) => {
                bullet.addEventListener('click', () => {
                    goToSlide(index);
                });
            });
            
            // Handle prev/next buttons
            if (prevButton) {
                prevButton.addEventListener('click', () => {
                    if (currentIndex > 0) {
                        goToSlide(currentIndex - 1);
                    }
                });
            }
            
            if (nextButton) {
                nextButton.addEventListener('click', () => {
                    if (currentIndex < slides.length - 1) {
                        goToSlide(currentIndex + 1);
                    }
                });
            }
            
            // Touch events for swiping
            swiperContainer.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
            });
            
            swiperContainer.addEventListener('touchmove', (e) => {
                moveX = e.touches[0].clientX;
            });
            
            swiperContainer.addEventListener('touchend', () => {
                if (startX - moveX > 50) {
                    // Swipe left
                    if (currentIndex < slides.length - 1) {
                        goToSlide(currentIndex + 1);
                    }
                } else if (moveX - startX > 50) {
                    // Swipe right
                    if (currentIndex > 0) {
                        goToSlide(currentIndex - 1);
                    }
                }
            });
            
            // Scroll event for swiper container
            swiperContainer.addEventListener('scroll', () => {
                const scrollPosition = swiperContainer.scrollLeft;
                const slideWidth = slides[0].offsetWidth;
                const newIndex = Math.round(scrollPosition / slideWidth);
                
                if (newIndex !== currentIndex && newIndex >= 0 && newIndex < slides.length) {
                    updateBullets(newIndex);
                    currentIndex = newIndex;
                }
            });
            
            // Function to go to a specific slide
            function goToSlide(index) {
                const slideWidth = slides[0].offsetWidth;
                swiperContainer.scrollTo({
                    left: slideWidth * index,
                    behavior: 'smooth'
                });
                updateBullets(index);
                currentIndex = index;
            }
            
            // Function to update bullet indicators
            function updateBullets(index) {
                bullets.forEach((bullet, i) => {
                    if (i === index) {
                        bullet.classList.add('swiper-pagination-bullet-active');
                    } else {
                        bullet.classList.remove('swiper-pagination-bullet-active');
                    }
                });
            }
            
            // Move to cart button functionality
            const moveToCartButtons = document.querySelectorAll('.btn-move-to-cart');
            moveToCartButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const card = this.closest('.productcard');
                    card.style.opacity = '0.5';
                    button.textContent = 'Added to cart';
                    button.style.backgroundColor = '#E6F2FF';
                    
                    // Reset after animation
                    setTimeout(() => {
                        card.style.opacity = '0';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }, 1000);
                });
            });
        });