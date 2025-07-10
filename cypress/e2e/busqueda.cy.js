describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://localhost:3000')

    const searchInput = cy.get('html body div#root div div.MuiBox-root.css-zf0iqh div.MuiPaper-root.MuiPaper-elevation.MuiPaper-rounded.MuiPaper-elevation2.css-1cjlyxx-MuiPaper-root button.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-sizeMedium.css-eljffo-MuiButtonBase-root-MuiIconButton-root')
    searchInput.click()
    const tituloAlojamientoPreview= cy.get('html body div#root div div.list-alojamientos div.alojamientos-container a.alojamiento-preview div.alojamiento-info h1.alojamiento-title').first()
    tituloAlojamientoPreview.should('have.text', 'Casa del Lago')
    tituloAlojamientoPreview.click()
    

  })
})