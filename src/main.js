import { PREP_TIME } from './js/menu';
const form = document.querySelector('.form');
const listOrder = document.querySelector('.order-log');
form.addEventListener('submit', e => {
  e.preventDefault();
  let data = new FormData(e.currentTarget);
  const drink = data.get('drink');
  const state = data.get('state');
  const row = addOrderRow(drink);
  makeOrder(PREP_TIME[drink], state === 'fulfilled')
    .then(delay => {
      row.classList.replace('row-pending', 'row-fulfilled');
      row.textContent = `✅ ${drink} · готово за ${delay} мс`;
    })
    .catch(delay => {
      row.classList.replace('row-pending', 'row-rejected');
      row.textContent = `❌ ${drink} · відхилено за ${delay} мс`;
    })
    .finally(() => {
      const time = new Date().toLocaleTimeString('uk-UA');
      row.insertAdjacentText('beforeend', ` · ${time}`);
    });
});
const makeOrder = (delay, shouldResolve) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve === true) resolve(delay);
      else if (shouldResolve === false) reject(delay);
    }, delay);
  });
};
const addOrderRow = name => {
  const item = document.createElement('li');
  item.classList.add('row-pending');
  item.textContent = `⏳ ${name} · у роботі…`;
  listOrder.append(item);
  return item;
};
