const body = document.querySelector('body')

export const clearPage = (element) => {
  element.classList.add('hidden');
}

export const addElement = (element) => {
  element.classList.remove('hidden');
}

export const pageLoad = () => {
  const header = document.createElement('header');
  body.appendChild(header)
  const nav = document.createElement('nav');
  header.appendChild(nav)
  const buttons = ['Home', 'Menu', 'About'];
  for (const i of buttons) {
    const button = document.createElement('button');
    const id = i.toLowerCase();
    button.classList.add(id);
    button.textContent = i;
    nav.appendChild(button);
  }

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