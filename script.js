// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavigation();
    initSlider();
    initNoticeBoard();
    initDepartments();
    initTeachers();
    initGallery();
    initContactForm();
});

// Navigation Functionality
function initNavigation() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navbar = document.getElementById('navbar');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    // Toggle mobile menu
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.querySelector('i').classList.toggle('fa-bars');
        this.querySelector('i').classList.toggle('fa-times');
    });
    
    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get target section id
            const targetId = this.getAttribute('href').substring(1);
            
            // Hide all sections
            sections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show target section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
            }
            
            // Update active nav link
            navLinks.forEach(link => link.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            }
            
            // Scroll to top of page
            window.scrollTo(0, 0);
        });
    });
}

// Image Slider Functionality
function initSlider() {
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    
    // Function to update slider
    function updateSlider() {
        slider.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Update active slide
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentSlide);
        });
        
        // Update active dot
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }
    
    // Next slide
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slideCount;
        updateSlider();
    }
    
    // Previous slide
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        updateSlider();
    }
    
    // Event listeners
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
    
    // Dot click events
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            updateSlider();
        });
    });
    
    // Auto slide every 5 seconds
    setInterval(nextSlide, 5000);
}

// Notice Board Functionality
function initNoticeBoard() {
    const noticeList = document.getElementById('noticeList');
    const noticeCount = document.getElementById('noticeCount');
    const loadMoreBtn = document.getElementById('loadMoreNotices');
    
    // Sample notice data
    const notices = [
        { id: 1, title: "HSC Examination 2023 Routine Published", date: "2023-10-15", isNew: true },
        { id: 2, title: "Admission Test Result for 2023-24 Session", date: "2023-10-12", isNew: true },
        { id: 3, title: "College Week Program Schedule", date: "2023-10-10", isNew: true },
        { id: 4, title: "Last Date for Tuition Fee Submission", date: "2023-10-08", isNew: false },
        { id: 5, title: "Library Opening Time Changed", date: "2023-10-05", isNew: false },
        { id: 6, title: "Cultural Program on Language Movement Day", date: "2023-10-01", isNew: false },
        { id: 7, title: "Vacancy for Computer Lab Assistant", date: "2023-09-28", isNew: false },
        { id: 8, title: "Seminar on Career Planning", date: "2023-09-25", isNew: false },
        { id: 9, title: "Sports Competition Final Round", date: "2023-09-20", isNew: false },
        { id: 10, title: "Teacher-Student Meeting Schedule", date: "2023-09-15", isNew: false }
    ];
    
    let displayedNotices = 5;
    
    // Function to format date
    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }
    
    // Function to display notices
    function displayNotices() {
        noticeList.innerHTML = '';
        
        for (let i = 0; i < Math.min(displayedNotices, notices.length); i++) {
            const notice = notices[i];
            
            const noticeItem = document.createElement('div');
            noticeItem.className = `notice-item ${notice.isNew ? 'new' : ''}`;
            
            noticeItem.innerHTML = `
                <div>
                    <span class="notice-title">${notice.title}</span>
                    ${notice.isNew ? '<span class="new-badge">NEW</span>' : ''}
                </div>
                <div class="notice-date">${formatDate(notice.date)}</div>
            `;
            
            noticeList.appendChild(noticeItem);
        }
        
        // Update notice count
        noticeCount.textContent = notices.length;
        
        // Hide load more button if all notices are displayed
        if (displayedNotices >= notices.length) {
            loadMoreBtn.style.display = 'none';
        }
    }
    
    // Load more notices
    loadMoreBtn.addEventListener('click', function() {
        displayedNotices += 5;
        displayNotices();
    });
    
    // Initial display
    displayNotices();
}

// Departments Functionality
function initDepartments() {
    const departmentsContainer = document.querySelector('.departments-container');
    
    // Sample department data
    const departments = [
        {
            name: "Science",
            description: "The Science Department offers programs in Physics, Chemistry, Biology, and Mathematics. Our department is equipped with modern laboratories and experienced faculty members to provide quality science education.",
            students: 350,
            teachers: 12
        },
        {
            name: "Business Studies",
            description: "The Business Studies Department prepares students for careers in accounting, management, finance, and entrepreneurship. We focus on practical knowledge and real-world business applications.",
            students: 280,
            teachers: 10
        },
        {
            name: "Humanities",
            description: "The Humanities Department offers programs in Bangla, English, History, Sociology, and Political Science. We emphasize critical thinking, communication skills, and cultural understanding.",
            students: 220,
            teachers: 9
        },
        {
            name: "Computer Science",
            description: "The Computer Science Department provides education in programming, database management, networking, and web development. Our computer lab is equipped with the latest technology.",
            students: 180,
            teachers: 8
        }
    ];
    
    // Display departments
    departments.forEach(dept => {
        const departmentCard = document.createElement('div');
        departmentCard.className = 'department-card';
        
        departmentCard.innerHTML = `
            <h3>${dept.name} Department</h3>
            <p>${dept.description}</p>
            <div class="department-info">
                <span><i class="fas fa-user-graduate"></i> ${dept.students} Students</span>
                <span><i class="fas fa-chalkboard-teacher"></i> ${dept.teachers} Teachers</span>
            </div>
        `;
        
        departmentsContainer.appendChild(departmentCard);
    });
}

// Teachers Functionality
function initTeachers() {
    const teachersContainer = document.querySelector('.teachers-container');
    
    // Sample teacher data
    const teachers = [
        {
            name: "Dr. Mohammad Ali",
            designation: "Principal & Professor",
            department: "Physics",
            qualification: "PhD in Physics, University of Dhaka",
            img: "https://via.placeholder.com/300x250/004080/FFFFFF?text=Dr.+Ali"
        },
        {
            name: "Ms. Fatema Begum",
            designation: "Vice Principal",
            department: "Chemistry",
            qualification: "MSc in Chemistry, University of Chittagong",
            img: "https://via.placeholder.com/300x250/0066CC/FFFFFF?text=Ms.+Fatema"
        },
        {
            name: "Mr. Abdul Karim",
            designation: "Senior Teacher",
            department: "Mathematics",
            qualification: "MSc in Mathematics, BUET",
            img: "https://via.placeholder.com/300x250/0080FF/FFFFFF?text=Mr.+Karim"
        },
        {
            name: "Ms. Salma Akter",
            designation: "Assistant Professor",
            department: "English",
            qualification: "MA in English, University of Rajshahi",
            img: "https://via.placeholder.com/300x250/004080/FFFFFF?text=Ms.+Salma"
        },
        {
            name: "Mr. Rahim Uddin",
            designation: "Senior Teacher",
            department: "Accounting",
            qualification: "MBA, University of Dhaka",
            img: "https://via.placeholder.com/300x250/0066CC/FFFFFF?text=Mr.+Rahim"
        },
        {
            name: "Ms. Nargis Sultana",
            designation: "Assistant Teacher",
            department: "Biology",
            qualification: "MSc in Botany, University of Chittagong",
            img: "https://via.placeholder.com/300x250/0080FF/FFFFFF?text=Ms.+Nargis"
        }
    ];
    
    // Display teachers
    teachers.forEach(teacher => {
        const teacherCard = document.createElement('div');
        teacherCard.className = 'teacher-card';
        
        teacherCard.innerHTML = `
            <img src="${teacher.img}" alt="${teacher.name}" class="teacher-img">
            <div class="teacher-info">
                <h3>${teacher.name}</h3>
                <div class="teacher-designation">${teacher.designation}</div>
                <div class="teacher-department">${teacher.department} Department</div>
                <div class="teacher-qualification"><i class="fas fa-graduation-cap"></i> ${teacher.qualification}</div>
                <a href="#" class="btn-sm">View Profile</a>
            </div>
        `;
        
        teachersContainer.appendChild(teacherCard);
    });
}

// Gallery Functionality
function initGallery() {
    const galleryContainer = document.querySelector('.gallery-container');
    
    // Sample gallery data
    const galleryItems = [
        { title: "College Building", category: "campus" },
        { title: "Library Interior", category: "facilities" },
        { title: "Science Lab", category: "facilities" },
        { title: "Annual Sports Day", category: "events" },
        { title: "Cultural Program", category: "events" },
        { title: "Seminar Session", category: "academic" },
        { title: "Computer Lab", category: "facilities" },
        { title: "Teacher-Student Interaction", category: "academic" },
        { title: "College Garden", category: "campus" }
    ];
    
    // Display gallery items
    galleryItems.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        
        // Using different placeholder images for variety
        const color = index % 3 === 0 ? '004080' : index % 3 === 1 ? '0066CC' : '0080FF';
        
        galleryItem.innerHTML = `
            <img src="https://via.placeholder.com/400x300/${color}/FFFFFF?text=${encodeURIComponent(item.title)}" alt="${item.title}" class="gallery-img">
            <div class="gallery-overlay">
                <h4>${item.title}</h4>
                <p>${item.category}</p>
            </div>
        `;
        
        galleryContainer.appendChild(galleryItem);
    });
}

// Contact Form Functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    // Form validation
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Error elements
        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const subjectError = document.getElementById('subjectError');
        const messageError = document.getElementById('messageError');
        
        // Reset error messages
        nameError.textContent = '';
        emailError.textContent = '';
        subjectError.textContent = '';
        messageError.textContent = '';
        formMessage.textContent = '';
        formMessage.className = 'form-message';
        
        let isValid = true;
        
        // Name validation
        if (name === '') {
            nameError.textContent = 'Please enter your name';
            isValid = false;
        }
        
        // Email validation
        if (email === '') {
            emailError.textContent = 'Please enter your email address';
            isValid = false;
        } else if (!isValidEmail(email)) {
            emailError.textContent = 'Please enter a valid email address';
            isValid = false;
        }
        
        // Subject validation
        if (subject === '') {
            subjectError.textContent = 'Please enter a subject';
            isValid = false;
        }
        
        // Message validation
        if (message === '') {
            messageError.textContent = 'Please enter your message';
            isValid = false;
        } else if (message.length < 10) {
            messageError.textContent = 'Message must be at least 10 characters';
            isValid = false;
        }
        
        // If form is valid
        if (isValid) {
            // In a real application, you would send the form data to a server here
            // For demo purposes, we'll just show a success message
            
            formMessage.textContent = 'Thank you for your message! We will contact you soon.';
            formMessage.className = 'form-message success';
            
            // Reset form
            contactForm.reset();
            
            // Scroll to form message
            formMessage.scrollIntoView({ behavior: 'smooth' });
        } else {
            formMessage.textContent = 'Please fix the errors above';
            formMessage.className = 'form-message error';
        }
    });
    
    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}