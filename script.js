// Script minimal pour navigation et année dynamique
(function(){
  // année dynamique
  document.addEventListener('DOMContentLoaded', function(){
    var y = document.getElementById('year');
    if(y) y.textContent = new Date().getFullYear();

    // activer le lien de nav correspondant
    try{
      var page = document.body.getAttribute('data-page') || location.pathname.split('/').pop() || 'index.html';
      var links = document.querySelectorAll('.primary-nav a');
      links.forEach(function(a){
        var href = a.getAttribute('href');
        if(!href) return;
        if(href === page || (href === 'index.html' && (page === '' || page === 'index.html'))){
          a.setAttribute('aria-current','page');
          a.classList.add('active');
        } else {
          a.removeAttribute('aria-current');
          a.classList.remove('active');
        }
      });
    } catch(e){console.warn(e)}

    // mobile nav toggle
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('primary-nav');
    if(toggle && nav){
      toggle.addEventListener('click', function(){
        var expanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', String(!expanded));
        if(!expanded) nav.style.display = 'block'; else nav.style.display = '';
      });
    }
  });
})();

// Filtrage de la galerie
(function(){
  document.addEventListener('DOMContentLoaded', function(){
    var buttons = document.querySelectorAll('.filter-btn');
    var items = document.querySelectorAll('.gallery-item');
    if(!buttons.length || !items.length) return;

    buttons.forEach(function(btn){
      btn.addEventListener('click', function(){
        var filter = this.getAttribute('data-filter');
        buttons.forEach(function(b){b.classList.remove('active')});
        this.classList.add('active');
        items.forEach(function(it){
          if(filter === 'all'){
            it.style.display = '';
          } else {
            it.style.display = it.getAttribute('data-category') === filter ? '' : 'none';
          }
        });
      });
    });
  });
})();
