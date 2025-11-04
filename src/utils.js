const body = document.querySelector('body')

export const clearPage = (element) => {
  body.removeChild(element);
}

export const addElement = (element) => {
  element.classList.remove('hidden');
}


export const pageLoad = () => {
  const contentDiv = document.createElement('div');
  contentDiv.id = 'content';
  body.appendChild(contentDiv);

  const titleDiv = document.createElement('div');
  titleDiv.id = 'title';
  titleDiv.textContent = 'Croaked Madame';
  contentDiv.appendChild(titleDiv);

  const reviewDiv = document.createElement('div');
  reviewDiv.id = 'review';
  const reviewP = document.createElement('p');
  reviewP.textContent = `Croaked Madame's breakfast and brunch buffet is absolutely to die for! If you have been looking for a place to satisfy those cravings, Croaked is the place to go!`
  const reviewer = document.createElement('p');
  reviewer.textContent = 'Jormugandr';
  reviewer.classList.add('bold');
  reviewP.appendChild(reviewer);
  reviewDiv.appendChild(reviewP);
  contentDiv.appendChild(reviewDiv);

  const hours = document.createElement('div');
  hours.id = 'hours';
  const timeHeader = document.createElement('h1');
  timeHeader.textContent = 'Hours';
  const hoursList = document.createElement('ul');
  hoursList.id = 'hours-list';
  const sunday = document.createElement('li');
  sunday.classList.add('day');
  const sundayP = document.createElement('p');
  sundayP.textContent = 'Sunday: 6am - 8pm';
  contentDiv.appendChild(hours);
  hours.appendChild(timeHeader);
  hours.appendChild(sunday);
  sunday.appendChild(sundayP);
  const mf = document.createElement('li');
  mf.classList.add('day');
  const mfP = document.createElement('p');
  mfP.textContent = 'M-F: 8am - 8pm';
  hours.appendChild(mf);
  mf.appendChild(mfP);
  const sat = document.createElement('li');
  sat.classList.add('day');
  const satP = document.createElement('p');
  satP.textContent = 'Saturday: 8am - 10pm';
  hours.appendChild(sat);
  sat.appendChild(satP);

  const location = document.createElement('div');
  location.id = 'location';
  const addH = document.createElement('h1');
  addH.textContent = 'Address';
  const addP = document.createElement('p');
  addP.textContent = '9082 Thor Pkway, KC MO';
  location.appendChild(addH);
  location.appendChild(addP);
  contentDiv.appendChild(location);
}

export const menuLoad = () => {
  const menuDiv = document.createElement('div');
  menuDiv.id = 'content';
  body.appendChild(menuDiv);
  const menu = document.createElement('div');
  menu.id = 'menu-title';
  menuDiv.appendChild(menu);
  const menuP = document.createElement('p');
  menuP.textContent = 'Menu';
  menuP.classList.add('menu-text');
  menu.appendChild(menuP);
  const mContent = document.createElement('div');
  mContent.id = 'menu-content';
  menuDiv.appendChild(mContent);
  const menuList = document.createElement('ul');
  menuList.id = 'menu-items';
  mContent.appendChild(menuList);
  const pancakes = document.createElement('li');
  pancakes.classList.add('item');
  const pHead = document.createElement('h1');
  pHead.textContent = 'Pancakes';
  const pP = document.createElement('p');
  pP.textContent = 'These delicious and airy pancakes will fill you up and leave you wanting a long nap';
  menuList.appendChild(pancakes);
  pancakes.appendChild(pHead);
  pancakes.appendChild(pP);

  const bG = document.createElement('li');
  bG.classList.add('item');
  const bHead = document.createElement('h1');
  bHead.textContent = 'Biscuits and Gravy';
  const bP = document.createElement('p');
  bP.textContent = 'You have never had B&G like this...';
  menuList.appendChild(bG);
  bG.appendChild(bHead);
  bG.appendChild(bP);

  const cheese = document.createElement('li');
  cheese.classList.add('item');
  const cHead = document.createElement('h1');
  cHead.textContent = 'Cheeseburger';
  const cP = document.createElement('p');
  cP.textContent = '1/2 pound of the best ground beef, smashed and seared to perfection';
  menuList.appendChild(cheese);
  cheese.appendChild(cHead);
  cheese.appendChild(cP);

  const waffle = document.createElement('li');
  waffle.classList.add('item');
  const wHead = document.createElement('h1');
  wHead.textContent = 'Chicken and Waffles';
  const wP = document.createElement('p');
  wP.textContent = 'Fluffy buttermilk waffles served alongside crispy fried chicken, seasoned with our propietary blend of spices';
  menuList.appendChild(waffle);
  waffle.appendChild(wHead);
  waffle.appendChild(wP);

}

export const aboutLoad = () => {
  const aContent = document.createElement('div');
  aContent.id = 'content';
  body.appendChild(aContent);
  const about = document.createElement('div');
  about.id = 'about-content';
  aContent.appendChild(about);
  const aH = document.createElement('h1');
  aH.textContent = 'Contact Us';
  about.appendChild(aH);
  const aP = document.createElement('p');
  aP.textContent = 'We can be reached by phone at 555-555-5555 or by email at emailme@croaked.me';
  about.appendChild(aP);
}

const menuButton = document.querySelector('button#menu');
menuButton.addEventListener('click', (e) => {
  const contentDiv = document.querySelector('#content');
  e.preventDefault();
 if (contentDiv) {
  clearPage(contentDiv)
  menuLoad();
 } else {
  menuLoad();
 }
 
})

const homeButton = document.querySelector('button#home');
homeButton.addEventListener('click', (e) => {
  const contentDiv = document.querySelector('#content');
  const menuText = document.querySelector('#menu-title');
  e.preventDefault();
  if (contentDiv) {
    clearPage(contentDiv)
    
    pageLoad();
  } else {
    pageLoad();
  }
})

const aboutButton = document.querySelector('button#about');
aboutButton.addEventListener('click', (e) => {
  const contentDiv = document.querySelector('#content');
  e.preventDefault();
  if (contentDiv) {
    clearPage(contentDiv)
    aboutLoad();
  } else {
    aboutLoad();
  }
})
