 
    function handleClick(btn, plan) {
      const fb = document.getElementById('feedback');
      const labels = {
        Basic:      "Démarrer l'essai gratuit",
        Pro:        'Commencer avec Pro',
        Enterprise: 'Contacter les ventes'
      };
 
      fb.textContent = '✓ Plan "' + plan + '" sélectionné — redirection en cours…';
      btn.textContent = '✓ Sélectionné';
      btn.disabled = true;
 
      setTimeout(() => {
        fb.textContent = '';
        btn.textContent = labels[plan];
        btn.disabled = false;
      }, 2500);
    }
  