const { test, expect, _electron: electron } = require('@playwright/test');

test('Application launch and initial state', async () => {
  // Point to the main process entry file
  const electronApp = await electron.launch({ args: ['main.js'] });

  // Wait for the first BrowserWindow to open
  const window = await electronApp.firstWindow();

  // Check that the window title is correct
  await expect(window).toHaveTitle('Electron Website Switcher');

  // Check that the sidebar is visible
  const sidebar = window.locator('#sidebar');
  await expect(sidebar).toBeVisible();

  // Check that the heading in the sidebar is correct
  await expect(sidebar.locator('h2')).toHaveText('Websites');

  // Check that the website list is populated with 4 items
  const websiteList = window.locator('#website-list');
  await expect(websiteList.locator('li')).toHaveCount(4);

  // Check the names of the websites
  await expect(window.locator('#website-list li:nth-child(1) a')).toHaveText('Google');
  await expect(window.locator('#website-list li:nth-child(2) a')).toHaveText('GitHub');
  await expect(window.locator('#website-list li:nth-child(3) a')).toHaveText('Electron');
  await expect(window.locator('#website-list li:nth-child(4) a')).toHaveText('Bing');

  // Check that the webview is visible
  const webview = window.locator('#webview');
  await expect(webview).toBeVisible();

  // Wait for the first navigation to complete and check the webview's content
  // Note: Accessing webview content directly is complex and often restricted.
  // We'll check if the src attribute is set correctly on the first click.
  const firstLink = window.locator('#website-list a').first();
  await expect(firstLink).toHaveClass('active');

  // Take a screenshot of the initial state
  await window.screenshot({ path: 'jules-scratch/verification/verification.png' });

  // Close the app
  await electronApp.close();
});
