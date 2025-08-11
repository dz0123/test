window.addEventListener('DOMContentLoaded', () => {
  const websites = [
    { name: 'Google', url: 'https://www.google.com' },
    { name: 'GitHub', url: 'https://github.com' },
    { name: 'Electron', url: 'https://www.electronjs.org' },
    { name: 'Bing', url: 'https://www.bing.com' }
  ];

  const websiteList = document.getElementById('website-list');
  const webview = document.getElementById('webview');

  // Populate the sidebar with website links
  websites.forEach(site => {
    const listItem = document.createElement('li');
    const link = document.createElement('a');
    link.href = '#'; // Use a placeholder href
    link.textContent = site.name;
    link.setAttribute('data-url', site.url);
    listItem.appendChild(link);
    websiteList.appendChild(listItem);
  });

  // Handle clicks on website links
  websiteList.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      e.preventDefault();
      const url = e.target.getAttribute('data-url');
      if (url) {
        // Update the webview source
        webview.src = url;

        // Update the active link style
        const currentActive = document.querySelector('#website-list a.active');
        if (currentActive) {
          currentActive.classList.remove('active');
        }
        e.target.classList.add('active');
      }
    }
  });

  // Load the first website by default
  const firstLink = document.querySelector('#website-list a');
  if (firstLink) {
    firstLink.click();
  }
});
