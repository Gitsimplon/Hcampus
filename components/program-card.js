class CustomProgramCard extends HTMLElement {
  static get observedAttributes() {
    return ['title', 'category', 'duration', 'level', 'image', 'description', 'tags'];
  }
  
  connectedCallback() {
    this.render();
  }
  
  attributeChangedCallback() {
    this.render();
  }
  
  render() {
    const title = this.getAttribute('title') || '';
    const category = this.getAttribute('category') || '';
    const duration = this.getAttribute('duration') || '';
    const level = this.getAttribute('level') || '';
    const image = this.getAttribute('image') || '';
    const description = this.getAttribute('description') || '';
    const tags = JSON.parse(this.getAttribute('tags') || '[]');
    
    this.innerHTML = `
      <div class="program-card group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-100 dark:border-slate-700" data-category="${category}">
        <div class="relative h-48 overflow-hidden">
          <img src="${image}" alt="${title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
          <div class="absolute top-4 left-4">
            <span class="px-3 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm text-primary-700 dark:text-primary-400 text-xs font-semibold rounded-full uppercase tracking-wide">
              ${level}
            </span>
          </div>
        </div>
        <div class="p-6">
          <div class="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-3">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            <span>${duration}</span>
          </div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            ${title}
          </h3>
          <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4 line-clamp-3">
            ${description}
          </p>
          <div class="flex flex-wrap gap-2 mb-4">
            ${tags.map(tag => `
              <span class="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-md">
                ${tag}
              </span>
            `).join('')}
          </div>
          <a href="#contact" class="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-semibold text-sm hover:gap-3 transition-all">
            En savoir plus
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>
      </div>
    `;
  }
}

customElements.define('custom-program-card', CustomProgramCard);