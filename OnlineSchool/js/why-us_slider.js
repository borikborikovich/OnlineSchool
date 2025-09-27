document.querySelector("#btn-last").onclick = function(){
   $('.why-us_slider').slick('slickPrev');
   if (document.querySelector("#card1").classList.contains('active')){
      $('#card3').toggleClass('active');
      $('#card1').toggleClass('active');
   }
   else{
      if (document.querySelector("#card2").classList.contains('active')){
         $('#card1').toggleClass('active');
         $('#card2').toggleClass('active');
      }
      else{
         $('#card2').toggleClass('active');
         $('#card3').toggleClass('active');
      }
   }
}

document.querySelector("#btn-next").onclick = function(){
   $('.why-us_slider').slick('slickNext');
   if (document.querySelector("#card1").classList.contains('active')){
      $('#card2').toggleClass('active');
      $('#card1').toggleClass('active');
   }
   else{
      if (document.querySelector("#card2").classList.contains('active')){
         $('#card3').toggleClass('active');
         $('#card2').toggleClass('active');
      }
      else{
         $('#card1').toggleClass('active');
         $('#card3').toggleClass('active');
      }
   }
}


window.onload = function(){ 
   document.querySelector("#slick-slide-control20").onclick = function(){
      $('.card').each(function(i){
         if (this.classList.contains('active')){
            $(this).toggleClass("active");
         }
      });
      $('#card1').toggleClass('active');
   }
   document.querySelector("#slick-slide-control21").onclick = function(){
      $('.card').each(function(i){
         if (this.classList.contains('active')){
            $(this).toggleClass("active");
         }
      });
      $('#card2').toggleClass('active');
   }
   document.querySelector("#slick-slide-control22").onclick = function(){
      $('.card').each(function(i){
         if (this.classList.contains('active')){
            $(this).toggleClass("active");
         }
      });
      $('#card3').toggleClass('active');
   }
};