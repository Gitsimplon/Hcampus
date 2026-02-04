class CustomTestimonialCard extends HTMLElement {
  static get observedAttributes() {
    return ['name', 'role', 'program', 'image', 'quote'];
  }
  
  connectedCallback() {
    this.render();
  }
  
  attributeChangedCallback() {
    this.render();
  }
  
  render() {
    const name = this.getAttribute('name') || '';
    const role = this.getAttribute('role') || '';
    const program = this.getAttribute('program') || '';
    const image = this.getAttribute('image') || '';
    const quote = this.getAttribute('quote') || '';
    
    this.innerHTML = `
      <div class="testimonial-card bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700">
        <div class="flex items-center gap-1 mb-4">
          ${[1,2,3,4,5].map(() => `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" stroke-width="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          `).join('')}
        </div>
        <p class="text-slate-600 dark:text-slate-300 leading-relaxed mb-6 italic">
          "${quote}"
        </p>
        <div class="flex items-center gap-4">
          <img src="${image}" alt="${name}" class="w-14 h-14 rounded-full object-cover">
          <div>
            <h4 class="font-semibold text-slate-900 dark:text-white">${name}</h4>
            <p class="text-sm text-slate-500 dark:text-slate-400">${role}</p>
            <p class="text-xs text-primary-600 dark:text-primary-400 mt-1">${program}</p>
          </div>
        </div>
      </div>
    `;
  }
}

customElements.define('custom-testimonial-card', CustomTestimonialCard);