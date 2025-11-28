describe('Notes App E2E', () => {
  beforeEach(() => {
    // Vite usually runs on port 5173
    cy.visit('http://localhost:5173');
  });

  it('should create a new note', () => {
    // 1. Open Modal
    cy.contains('Add Note').click();
    
    // 2. Type in inputs
    cy.get('input').type('Cypress Title');
    cy.get('textarea').type('Cypress Content');
    
    // 3. Save
    cy.contains('Save').click();
    
    // 4. Verify
    cy.contains('Cypress Title').should('be.visible');
  });
});