$(function() {
   $("input#email").inputmask({
      mask: "*{3,20}@*{3,20}.*{2,7}",
      greedy: false,
      clearMaskOnLostFocus: false
   });
});