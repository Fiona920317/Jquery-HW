$(document).ready(function () {
    $('.header-menu-btn').click(function (e) { 
        e.preventDefault();
        $('.header-menu').toggleClass('active');
    });

    $('.top a').click(function (e) { 
      e.preventDefault();
      $('html, body').animate({
        scrollTop:0
      }, 700);
    });
    $('.header-menu>li>a').click(function () {
      $(this).toggleClass('active');
      $(this).parent().find('ul').slideToggle(300);

      $(this).parent().siblings().find('a').removeClass('active');
      $(this).parent().siblings().find('ul').slideUp(300);
      }
    );
    const swiper = new Swiper('.swiper', {
  // Optional parameters
  loop: true,
  speed: 1500,
  //Autoplay
  autoplay: {
   delay: 3000,
 },
  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

});
});