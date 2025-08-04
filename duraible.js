let iconCart = document.querySelector('.cart');
let closeBtn = document.querySelector('.cart-tab .close');
let body = document.querySelector('body');

iconCart.addEventListener('click', () => {
    body.classList.toggle('activeTabCart');
})
closeBtn.addEventListener('click', () => {
    body.classList.toggle('activeTabCart');
})

// product filters
// Simple filtering function
        function filterProducts(category) {
            // Get all product cards
            const products = document.querySelectorAll('.pro-card');
            
            // Loop through each product
            products.forEach(product => {
                if (product.getAttribute('data-category') === category) {
                    product.classList.remove('hidden');
                } else {
                    product.classList.add('hidden');
                }
            });
        }

        // Set up event listeners for filter buttons
        document.querySelectorAll('.filter-btn').forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Get category from data attribute
                const category = this.getAttribute('data-category');
                
                // Filter products
                filterProducts(category);
            });
        });

        // Add interactivity to buttons
        document.addEventListener('click', function(e) {
            // Add to cart button
            if (e.target.closest('.add-to-cart')) {
                const btn = e.target.closest('.add-to-cart');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-check"></i> Added!';
                btn.style.background = '#27ae60';
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '#c69657';
                }, 2000);
            }})

            document.addEventListener('click', function(e) {
            // Add to cart button
            if (e.target.closest('.add-to-cartt')) {
                const btn = e.target.closest('.add-to-cartt');
                const originalText = btn.innerHTML;
                btn.innerHTML = '<i class="fa-solid fa-spinner"></i> Checking';
                btn.style.background = '#27ae60';
                
                setTimeout(() => {
                    btn.innerHTML = '<i class="fas fa-check"></i> Checked';;
                    btn.style.background = '#c69657';
                }, 2000);
            }})


           // Toggle mobile menu
        function toggleMenu() {
            const mobileMenu = document.getElementById('mobileMenu');
            mobileMenu.classList.toggle('active');
            
            // Toggle body scroll when menu is open
            if (mobileMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        }
        
        // Close mobile menu when clicking on a link
        const mobileLinks = document.querySelectorAll('.mobile-menu a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                document.getElementById('mobileMenu').classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
        
        // Update active link based on scroll position
        window.addEventListener('scroll', () => {
            const sections = document.querySelectorAll('div[id]');
            const navLinks = document.querySelectorAll('.nav a, .mobile-menu a');
            
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (scrollY >= sectionTop - 100) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        }); 

        // Comparison

        document.addEventListener('DOMContentLoaded', function() {
            const compareBtn = document.getElementById('compareBtn');
            const brandASelect = document.getElementById('brandA');
            const brandBSelect = document.getElementById('brandB');
            const noComparison = document.getElementById('noComparison');
            const tables = document.querySelectorAll('.comparison-table');
            
            // Initially show the no comparison message
            noComparison.classList.add('active');
            
            compareBtn.addEventListener('click', function() {
                const brandA = brandASelect.value;
                const brandB = brandBSelect.value;
                
                // Hide all tables and the no comparison message
                tables.forEach(table => table.classList.remove('active'));
                noComparison.classList.remove('active');
                
                // Check for invalid selections
                if (brandA === 'none' || brandB === 'none') {
                    noComparison.querySelector('h3').textContent = 'Please Select Two Brands';
                    noComparison.querySelector('p').textContent = 'You need to select two different brands to compare.';
                    noComparison.classList.add('active');
                    return;
                }
                
                if (brandA === brandB) {
                    noComparison.querySelector('h3').textContent = 'Select Different Brands';
                    noComparison.querySelector('p').textContent = 'Please select two different brands to compare.';
                    noComparison.classList.add('active');
                    return;
                }
                
                // Determine which table to show
                let tableId = '';
                
                if ((brandA === 'brand1' && brandB === 'brand2') || 
                    (brandA === 'brand2' && brandB === 'brand1')) {
                    tableId = 'table-brand1-brand2';
                } 
                else if ((brandA === 'brand1' && brandB === 'brand3') || 
                         (brandA === 'brand3' && brandB === 'brand1')) {
                    tableId = 'table-brand1-brand3';
                } 
                else if ((brandA === 'brand2' && brandB === 'brand3') || 
                         (brandA === 'brand3' && brandB === 'brand2')) {
                    tableId = 'table-brand2-brand3';
                }
                
                // Show the selected table
                if (tableId) {
                    document.getElementById(tableId).classList.add('active');
                }
            });
        });