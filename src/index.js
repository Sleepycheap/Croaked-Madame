import "./style.css"
import { clearPage } from "./utils.js";
import { addElement } from "./utils.js";
import { pageLoad } from "./utils.js";

// const homeButton = document.querySelector('button#home');
// const menuButton = document.querySelector('button#menu');
// const aboutButton = document.querySelector('button#about');
// const resetButton = document.querySelector('button#clear');
// const body = document.querySelector('body');
// const content = document.querySelector('div#content');


// resetButton.addEventListener('click', (e) => {
//   e.preventDefault();
//   clearPage(content);
// });

// homeButton.addEventListener('click', (e) => {
//   e.preventDefault();
//   addElement(content);
// }); 

const button = document.querySelector('button.load');
button.addEventListener('click', (e) => {
  e.preventDefault();
  pageLoad();
})
