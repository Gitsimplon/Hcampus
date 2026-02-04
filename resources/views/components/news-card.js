class CustomNewsCard extends HTMLElement {
  static get observedAttributes() {
    return ['title', 'date', 'category', 'image', 'excerpt'];
  }
  
  connectedCallback() {
    this.render();
  }
  
  attributeChangedCallback() {
    this.render();
  }
  
  render() {
    const title = this.getAttribute('title') || '';
    const date = this.getAttribute('date') || '';
    const category = this.getAttribute('category') || '';
    const image = this.getAttribute('image') || '';
    const excerpt = this.getAttribute('excerpt') || '';
    
    this.innerHTML = `
      <article class="news-card group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 dark:border-slate-700">
        <div class="relative h-52 overflow-hidden">
          <img src="${image}" alt="${title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
          <div class="absolute top-4 left-4">
            <span class="px-3 py-1 bg-secondary-500 text-white text-xs font-semibold rounded-full">
              ${category}
            </span>
          </div>
        </div>
        <div class="p-6">
          <div class="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mb-3">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>${date}</span>
          </div>
          <h3 class="text-lg font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
            ${title}
          </h3>
          <p class="text-slate-600 dark:text-slate-300 text-sm leading-relaxed line-clamp-3">
            ${excerpt}
          </p>
        </div>
      </article>
    `;
  }
}

customElements.define('custom-news-card', CustomNewsCard);