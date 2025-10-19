// static/js/create.js
(function(){
  const prev = document.querySelector('.nav-prev');
  const next = document.querySelector('.nav-next');

  // Hook these into your future step logic
  prev?.addEventListener('click', () => {
    // TODO: load previous step
    console.log('prev clicked');
  });
  next?.addEventListener('click', () => {
    // TODO: validate + load next step
    console.log('next clicked');
  });
})();
