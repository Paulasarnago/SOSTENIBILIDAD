// Versión sin optimizar: depende de jQuery para tareas triviales
$(document).ready(function () {
  $('.card').each(function (i) { $(this).css('animation-delay', i * 0.15 + 's'); });
  $('a[href^="#"]').on('click', function (e) {
    e.preventDefault();
    $('html, body').animate({ scrollTop: $($(this).attr('href')).offset().top }, 600);
  });
  $('#tema').on('click', function () {
    var r = $('html'); r.attr('data-tema', r.attr('data-tema') === 'oscuro' ? 'claro' : 'oscuro');
  });
});
