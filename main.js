let btn = document.getElementById('btn');
let sideBar = document.getElementById('side-bar');

btn.addEventListener('click', () => {
    sideBar.style.display = 'block'
    sideBar.classList.toggle('active');
});

let images = document.querySelectorAll('.slider-img')
let LeftBtn = document.querySelector('.btnLeft')
let rightBtn = document.querySelector('.btnRight')


let currentIndex = 0;

    function showImage(index) {
      images.forEach((img, i) => {
        img.classList.toggle('active', i === index);
      });
    }

    LeftBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % images.length;
      showImage(currentIndex);
    });

    rightBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      showImage(currentIndex);
    });