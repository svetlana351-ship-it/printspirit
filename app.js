// PrintSpirit: выбор марки картриджа и сборка ссылки WhatsApp.
(function () {
  var phone = '79191103883';
  var grid = document.querySelector('.brands__grid');
  var card = document.getElementById('brand-card');
  if (!grid || !card) return;

  var elBrand = document.getElementById('bc-brand');
  var elPrice = document.getElementById('bc-price');
  var elNote = document.getElementById('bc-note');
  var elLink = document.getElementById('bc-link');

  var base = 'Здравствуйте! Хочу заправить картридж';
  var baseNoBrand = base + '.';
  var notes = {
    '500': 'Заправка – от 500 ₽. Восстановление картриджа и ремонт аппарата – после диагностики.',
    '600': 'Заправка – от 600 ₽. Восстановление картриджа и ремонт аппарата – после диагностики.',
    'ask': 'Считаем по модели картриджа. Напишите марку и модель – назовём цену.'
  };
  var prices = {
    '500': 'от 500 ₽',
    '600': 'от 600 ₽',
    'ask': 'по модели'
  };

  function wa(text) {
    return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text);
  }

  function reset() {
    elBrand.textContent = 'любая из двенадцати';
    elPrice.textContent = 'от 500 ₽';
    elNote.textContent = 'Выберите марку – покажу, что делаем и сколько стоит. Точную сумму назовём по модели картриджа.';
    elLink.textContent = 'Написать в WhatsApp';
    elLink.href = wa(baseNoBrand);
    elLink.removeAttribute('data-brand');
  }

  reset();
  elLink.href = wa(baseNoBrand);

  grid.addEventListener('click', function (e) {
    var chip = e.target.closest('.chip');
    if (!chip) return;
    var brand = chip.getAttribute('data-brand');
    var group = chip.getAttribute('data-group');
    var active = chip.getAttribute('aria-pressed') === 'true';

    var chips = grid.querySelectorAll('.chip');
    for (var i = 0; i < chips.length; i++) chips[i].setAttribute('aria-pressed', 'false');

    if (active) {
      reset();
      return;
    }

    chip.setAttribute('aria-pressed', 'true');
    elBrand.textContent = brand;
    elPrice.textContent = prices[group] || 'уточнить';
    elNote.textContent = notes[group] || notes.ask;
    elLink.textContent = 'Спросить про ' + brand + ' в WhatsApp';
    elLink.href = wa(base + ' ' + brand + '. Модель: ');
    elLink.setAttribute('data-brand', brand);

    // на телефоне карточка стоит ниже сетки марок: показываем её, чтобы ответ не потерялся
    if (window.matchMedia('(max-width: 680px)').matches) {
      var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      card.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    }
  });
})();
