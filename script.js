"use strict";

const menuToggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');

const modal = document.getElementById('modal');
const btnModalClose = document.getElementById('btnModalClose');

const btnContactForm = document.getElementById('btnContactForm');

menuToggle.addEventListener('click', (e) => {
  e.preventDefault();
  menu.classList.toggle('is-open');
});

btnModalClose.addEventListener('click', (e) => {
  e.preventDefault();
  modal.remove();
});

btnContactForm.addEventListener('click', (e) => {
  e.preventDefault();
  modal.classList.toggle('is-shown');
});
