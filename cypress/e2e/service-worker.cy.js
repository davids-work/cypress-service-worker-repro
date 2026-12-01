describe('service worker registration', () => {
  it('registers a service worker', () => {
    cy.visit('index.html');
    cy.window().then(async (win) => {
      const registration = await win.navigator.serviceWorker.register('/sw.js');
      await win.navigator.serviceWorker.ready;
      expect(registration.active).not.to.be.null;
    });
  });
});
