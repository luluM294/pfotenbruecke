// MOBILE NAVIGATION
document.documentElement.classList.add('js');
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});

// TIERFILTER UND SUCHE: wirken nur auf der Seite Tiervermittlung.
const filters = document.querySelector('#filters');
if (filters) {
  filters.hidden = false;
  const search = document.querySelector('#animal-search');
  const buttons = Array.from(filters.querySelectorAll('[data-filter]'));
  const animals = Array.from(document.querySelectorAll('[data-animal]'));
  const resultCount = document.querySelector('#result-count');
  const noResults = document.querySelector('#no-results');
  let selectedSpecies = 'alle';

  function updateAnimals() {
    const terms = search.value.toLocaleLowerCase('de-DE').trim().split(/\s+/).filter(Boolean);
    let count = 0;
    animals.forEach(animal => {
      const matchSpecies = selectedSpecies === 'alle' || animal.dataset.species === selectedSpecies;
      const text = animal.dataset.search.toLocaleLowerCase('de-DE');
      animal.hidden = !(matchSpecies && terms.every(term => text.includes(term)));
      if (!animal.hidden) count += 1;
    });
    resultCount.textContent = count === 1 ? '1 Tier gefunden' : count + ' Tiere gefunden';
    noResults.hidden = count !== 0;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selectedSpecies)));
  }

  buttons.forEach(button => button.addEventListener('click', () => {
    selectedSpecies = button.dataset.filter;
    updateAnimals();
  }));
  search.addEventListener('input', updateAnimals);
  document.querySelector('#reset-filters').addEventListener('click', () => {
    search.value = '';
    selectedSpecies = 'alle';
    updateAnimals();
    search.focus();
  });
  updateAnimals();
}

// KONTAKTFORMULAR: lokale Demonstration; keine Daten werden gesendet.
const form = document.querySelector('#contact-form');
if (form) {
  const topic = document.querySelector('#topic');
  const message = document.querySelector('#message');
  const status = document.querySelector('#form-status');
  const context = document.querySelector('#animal-context');
  const params = new URLSearchParams(location.search);
  const knownTopics = ['Tiervermittlung', 'Ehrenamt', 'Allgemeine Frage'];
  const names = {milo: 'Milo', luna: 'Luna', bruno: 'Bruno'};
  if (knownTopics.includes(params.get('thema'))) topic.value = params.get('thema');
  const animal = params.get('tier');
  if (Object.hasOwn(names, animal)) {
    context.hidden = false;
    context.textContent = 'Deine Testanfrage bezieht sich auf ' + names[animal] + '.';
  }
  document.querySelector('#submit-demo').disabled = false;
  message.addEventListener('input', () => message.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (message.value.trim().length < 5) {
      message.setCustomValidity('Bitte schreibe mindestens fünf Zeichen.');
      message.reportValidity();
      return;
    }
    if (!form.checkValidity()) return;
    status.hidden = false;
    status.textContent = 'Test erfolgreich! Alle Pflichtfelder sind ausgefüllt. Es wurde keine Nachricht versendet oder gespeichert.';
  });
}
