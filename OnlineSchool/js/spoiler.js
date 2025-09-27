$(document).ready(function(){
  $('.spoiler_links').click(function(){
    $("div[class^='spoiler_body']").hide('normal');
    if ($(this).parent().children('div.spoiler_body').css("display")=="none") {
      $("div[class^='spoiler_body']").hide('normal');
      $(this).parent().children('div.spoiler_body').toggle('normal');

      $('.spoiler_item').each(function(i){
        if (this.classList.contains('_active')){
          $(this).toggleClass("_active");
        }
      });

      $(this).parent().toggleClass("_active");
    } else {
      $("div[class^='spoiler_body']").hide('normal');
      $(this).parent().toggleClass("_active");
    }
    return false;
  });
});