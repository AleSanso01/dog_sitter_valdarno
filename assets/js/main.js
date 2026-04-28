document.addEventListener('DOMContentLoaded', function() {
  
  // Selezioniamo i bottoni "Leggi di più"
  const bottoniLeggi = document.querySelectorAll('.btn-leggi');

  bottoniLeggi.forEach(function(bottone) {
    bottone.addEventListener('click', function() {
      // Cerca la card servizio
      const cardCorrente = this.closest('.card-servizio');
      // Trova il testo descrittivo da espandere
      const testo = cardCorrente.querySelector('.descrizione-servizio');

      // Attiva/disattiva il taglio del testo
      testo.classList.toggle('testo-espanso');

      // Aggiorna il testo del bottone
      if (testo.classList.contains('testo-espanso')) {
        this.textContent = 'Leggi di meno';
      } else {
        this.textContent = 'Leggi di più';
      }
    });
  });
  
});