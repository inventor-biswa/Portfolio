/**
 * Biswajeet Mishra Portfolio - Main JavaScript
 */

// ============================================
// Mobile Navigation
// ============================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const nav = document.getElementById('nav');

if (mobileMenuBtn && nav) {
  mobileMenuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
    mobileMenuBtn.classList.toggle('active');
  });

  // Close menu when clicking a link
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      mobileMenuBtn.classList.remove('active');
    });
  });
}

// ============================================
// Data Loading
// ============================================
async function loadJSON(path) {
  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error('Failed to load');
    return await response.json();
  } catch (error) {
    console.error(`Error loading ${path}:`, error);
    return null;
  }
}

// ============================================
// Project Card Template
// ============================================
function createProjectCard(project) {
  const tags = project.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
  
  return `
    <article class="card" data-categories="${project.categories.join(' ')}">
      <img src="${project.image || 'assets/images/project-placeholder.svg'}" alt="${project.title}" class="card-image">
      <div class="tags" style="margin-bottom: var(--space-md);">
        ${tags}
      </div>
      <h3 class="card-title">${project.title}</h3>
      <p class="card-description">${project.description}</p>
      ${project.link ? `
        <a href="${project.link}" target="_blank" class="read-more">
          View Project <i class="fas fa-external-link-alt"></i>
        </a>
      ` : ''}
    </article>
  `;
}

// ============================================
// Blog Card Template
// ============================================
function createBlogCard(post) {
  const date = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  
  return `
    <article class="card blog-card" data-category="${post.category}">
      <div class="blog-meta">
        <span class="blog-category">${post.category}</span>
        <span>${date}</span>
      </div>
      <h3 class="card-title">${post.title}</h3>
      <p class="card-description">${post.excerpt}</p>
      <a href="${post.link || '#'}" class="read-more">
        Read More <i class="fas fa-arrow-right"></i>
      </a>
    </article>
  `;
}

// ============================================
// Load and Render Projects
// ============================================
async function loadProjects() {
  const data = await loadJSON('data/projects.json');
  if (!data) return;
  
  const projectsGrid = document.getElementById('projectsGrid');
  const featuredGrid = document.getElementById('featuredProjects');
  
  if (projectsGrid) {
    projectsGrid.innerHTML = data.projects.map(createProjectCard).join('');
    setupProjectFilters(data.projects);
  }
  
  if (featuredGrid) {
    const featured = data.projects.filter(p => p.featured).slice(0, 3);
    featuredGrid.innerHTML = featured.map(createProjectCard).join('');
  }
}

// ============================================
// Load and Render Blog Posts
// ============================================
async function loadPosts() {
  const data = await loadJSON('data/posts.json');
  if (!data) return;
  
  const blogGrid = document.getElementById('blogGrid');
  const latestPosts = document.getElementById('latestPosts');
  
  if (blogGrid) {
    blogGrid.innerHTML = data.posts.map(createBlogCard).join('');
    setupBlogFilters(data.posts);
  }
  
  if (latestPosts) {
    const latest = data.posts.slice(0, 3);
    latestPosts.innerHTML = latest.map(createBlogCard).join('');
  }
}

// ============================================
// Project Filtering
// ============================================
function setupProjectFilters(projects) {
  const filterButtons = document.getElementById('filterButtons');
  const projectsGrid = document.getElementById('projectsGrid');
  const noProjects = document.getElementById('noProjects');
  
  if (!filterButtons) return;
  
  filterButtons.addEventListener('click', (e) => {
    if (!e.target.classList.contains('filter-btn')) return;
    
    // Update active button
    filterButtons.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    const filter = e.target.dataset.filter;
    const cards = projectsGrid.querySelectorAll('.card');
    let visibleCount = 0;
    
    cards.forEach(card => {
      const categories = card.dataset.categories.split(' ');
      const show = filter === 'all' || categories.includes(filter);
      
      card.style.display = show ? 'block' : 'none';
      if (show) visibleCount++;
    });
    
    noProjects.style.display = visibleCount === 0 ? 'block' : 'none';
  });
}

// ============================================
// Blog Filtering
// ============================================
function setupBlogFilters(posts) {
  const categoryFilter = document.getElementById('categoryFilter');
  const blogGrid = document.getElementById('blogGrid');
  const noPosts = document.getElementById('noPosts');
  
  if (!categoryFilter) return;
  
  categoryFilter.addEventListener('click', (e) => {
    if (!e.target.classList.contains('filter-btn')) return;
    
    // Update active button
    categoryFilter.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    const filter = e.target.dataset.category;
    const cards = blogGrid.querySelectorAll('.card');
    let visibleCount = 0;
    
    cards.forEach(card => {
      const category = card.dataset.category.toLowerCase();
      const show = filter === 'all' || category === filter;
      
      card.style.display = show ? 'flex' : 'none';
      if (show) visibleCount++;
    });
    
    noPosts.style.display = visibleCount === 0 ? 'block' : 'none';
  });
}

// ============================================
// Scroll Animations
// ============================================
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fadeInUp');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.card, .section-header').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
}

// ============================================
// Header Scroll Effect
// ============================================
function setupHeaderScroll() {
  const header = document.querySelector('.header');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      header.style.boxShadow = 'var(--shadow-md)';
    } else {
      header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
  });
}

// ============================================
// Initialize
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  loadProjects();
  loadPosts();
  setupScrollAnimations();
  setupHeaderScroll();
});
