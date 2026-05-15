// smooth scroll
window.scrollTo({
  top: 0,
  behavior: 'smooth'
});

// menubar
const menubarIcon = document.querySelector('.menubar');
const navbar = document.querySelector('nav');
menubarIcon.addEventListener('click', ()=>{
  if (navbar.classList.contains('open')){
    navbar.classList.remove('open');
    navbar.classList.add('close')
  }else{
    navbar.classList.remove('close')
    navbar.classList.add('open');
  }  
});
// for home
  // main AOS
if (window.innerWidth < 769) {
  try{
      document.querySelectorAll('.main-job-title')[0].setAttribute('data-aos', 'fade-down');
  }catch{}
 
}
