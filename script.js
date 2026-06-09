window.addEventListener("DOMContentLoaded", () => {
  document.querySelector("#contact").style.opacity = 0;
  setTimeout(() => {
    document.querySelector("#contact").style.transition = "opacity 1s";
    document.querySelector("#contact").style.opacity = 1;
  }, 300);
});


// document.querySelector('.contact-btn').addEventListener('click', function(e) {
//   e.preventDefault(); // <-- this would block mailto from working
// }); iski wajah se problem aa rahi i don't know mene ise kab lagaya my mistake sorry!! Pls ignore!🙏🙏

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
});

