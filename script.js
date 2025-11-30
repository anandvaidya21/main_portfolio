// Data
const projects = [
    {
        title: 'GFG Official Website',
        description: 'Developed the official GeeksforGeeks campus body website with modern UI/UX.',
        image: 'https://images.unsplash.com/photo-1652939617330-e5b59457c496?w=800&q=80',
        tags: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
        url: 'https://no-trace-tool.vercel.app/'
    },
    {
        title: 'No Trace', 
        description: 'A privacy-focused application designed to help users maintain anonymity online.',
        image: 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?w=800&q=80',
        tags: ['Python', 'React', 'FastAPI', 'PostgreSQL']
    },
    {
        title: 'E-Commerce Platform',
        description: 'Full-featured e-commerce solution with product management and payments.',
        image: 'https://images.unsplash.com/photo-1627599936744-51d288f89af4?w=800&q=80',
        tags: ['MERN Stack', 'Redux', 'Stripe']
    },
    {
        title: 'Gen AI Application',
        description: 'Generative AI application leveraging large language models for content generation.',
        image: 'https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?w=800&q=80',
        tags: ['Python', 'OpenAI', 'LangChain']
    },
    {
        title: 'Churn Prediction',
        description: 'Machine learning model to predict customer churn using advanced algorithms.',
        image: 'https://images.unsplash.com/photo-1717501217912-933d2792d493?w=800&q=80',
        tags: ['Python', 'Scikit-learn', 'XGBoost']
    },
    {
        title: 'EDA Projects',
        description: 'Comprehensive exploratory data analysis projects on various datasets.',
        image: 'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86?w=800&q=80',
        tags: ['Python', 'Matplotlib', 'Seaborn']
    }
];

const skills = [
    {
        category: 'AI/ML & Data Science',
        items: [
            { name: 'Machine Learning', pct: 90 },
            { name: 'Data Analytics', pct: 95 },
            { name: 'NLP', pct: 85 },
            { name: 'Gen AI', pct: 70 },
            { name: 'ETL Pipeline', pct: 80 }
        ]
    },
    {
        category: 'Programming & Backend',
        items: [
            { name: 'Python', pct: 90 },
            { name: 'FastAPI', pct: 90 },
            { name: 'Node.js', pct: 75 },
            { name: 'Kotlin', pct: 65 }
        ]
    },
    {
        category: 'Frontend Development',
        items: [
            { name: 'React', pct: 70 },
            { name: 'HTML/CSS', pct: 80 },
            { name: 'Tailwind CSS', pct: 80 },
            { name: 'JavaScript', pct: 75 }
        ]
    },
    {
        category: 'Extra Curri-cular Activity',
        items: [
            { name: 'Content Creation', pct: 95 },
            { name: 'Video Editing', pct: 95 },
            { name: 'Graphic Desiging', pct: 85 },
            { name: 'Social Media Marketing ', pct: 80 },
            { name: 'Athlete[Sports,Powerlifitng]', pct: 80 }
        ]
    },
];

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Icons
    lucide.createIcons();
    document.getElementById('year').textContent = new Date().getFullYear();

    // Render Projects
    const projectsContainer = document.getElementById('projects-grid');
    projectsContainer.innerHTML = projects.map(p => `
        <div class="card fade-in">
            <div class="project-img">
                <img src="${p.image}" alt="${p.title}">
            </div>
            <h3>${p.title}</h3>
            <p style="color: #94a3b8; margin: 0.5rem 0;">${p.description}</p>
            <div class="tags">
                ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
            </div>
        </div>
    `).join('');

    // Render Skills
    const skillsContainer = document.getElementById('skills-grid');
    skillsContainer.innerHTML = skills.map(cat => `
        <div class="card fade-in">
            <h3 style="margin-bottom: 1.5rem; padding-bottom: 0.5rem; border-bottom: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; gap: 0.5rem;">
                <span style="width: 4px; height: 20px; background: #3b82f6; border-radius: 2px;"></span>
                ${cat.category}
            </h3>
            <div>
                ${cat.items.map(item => `
                    <div class="skill-item">
                        <div class="skill-header">
                            <span>${item.name}</span>
                            <span style="color: #94a3b8">${item.pct}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${item.pct}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');

    // Scroll Animation Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.setAttribute('data-lucide', 'x');
            } else {
                icon.setAttribute('data-lucide', 'menu');
            }
            lucide.createIcons();
        });
        
        // Close menu when clicking links
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                menuBtn.querySelector('i').setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            });
        });
    }
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 23, 42, 0.95)';
        navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(15, 23, 42, 0.8)';
        navbar.style.boxShadow = 'none';
    }
});
