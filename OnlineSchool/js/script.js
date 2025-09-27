// Дата до которой ведется отсчёт
var countDownDate = new Date("Jan 14, 2026 0:0:0").getTime();

// обновляем каждую секунду
var x = setInterval(function() {

  // Дата сейчас
  var now = new Date().getTime();

  // Разница между датами
  var distance = countDownDate - now;

  // Вычисляем
  var days = Math.floor(distance / (1000 * 60 * 60 * 24));
  var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Присваиваем переменые на сайт
  // дни
  if(days < 10){
    document.getElementById("days").innerHTML = "0" + days;
  }
  else
    document.getElementById("days").innerHTML = days;
  // часы
  if(hours < 10){
    document.getElementById("hour").innerHTML = "0" + hours;
  }
  else
    document.getElementById("hour").innerHTML = hours;
  // минуты
  if(minutes < 10){
    document.getElementById("min").innerHTML = "0" + minutes;
  }
  else
    document.getElementById("min").innerHTML = minutes;
  // секунды
  if(seconds < 10){
    document.getElementById("sec").innerHTML = "0" + seconds;
  }
  else
    document.getElementById("sec").innerHTML = seconds;

  // если таймер дошёл до 0
  if (distance < 0) {
    clearInterval(x);
    document.getElementById("days").innerHTML = 0;
    document.getElementById("hour").innerHTML = 0;
    document.getElementById("min").innerHTML = 0;
    document.getElementById("sec").innerHTML = 0;
  }
}, 1000);

// Slider slick
$(function() {

  $('.number_slider').slick({
    arrows: false,
    dots: false,
    slidesToShow: 5,
    responsive: [
      {
        breakpoint: 769,
        settings: {
          arrows: false,
          dots: true,
          slidesToShow: 1,
        }
      },
    ]
  });
  $('.block_slider').slick({
    arrows: false,
    dots: false,
    slidesToShow: 5,

    responsive: [
      {
        breakpoint: 769,
        settings: {
          arrows: false,
          dots: true,
          slidesToShow: 1,
        }
      },
    ]
  });

  $('.why-us_slider').slick({
    swipe: false,
    arrows: false,
    infinite: true,
    speed: 500,
    fade: true,
    cssEase: 'linear',

    responsive: [
      {
        breakpoint: 769,
        settings: {
          swipe: false,
          arrows: false,
          dots: true,
          infinite: true,
          speed: 500,
          fade: true,
          cssEase: 'linear',
        }
      },
    ]
  });

  $('.rev_slider').slick({
    swipe: false,
    arrows: false,
    dots: false,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    variableWidth: true
  });

})