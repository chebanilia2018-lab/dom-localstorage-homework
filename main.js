'use strict';

// ==========================
// ЗАДАНИЕ №1
// ==========================

function createDomElement(tagName, textContent, container) {
  const element = document.createElement(tagName);

  element.textContent = textContent;

  container.appendChild(element);

  return element;
}

const container = document.getElementById('container');
createDomElement('p', 'This paragraph was added using JavaScript.', container);

// ==========================
// ЗАДАНИЕ №2
// ==========================

function saveUserInfo(key, value) {
  let data = value;

  if (typeof value === 'object') {
    data = JSON.stringify(value);
  }

  localStorage.setItem(key, data);

 
  console.log('Saved', key + ':', value);
}

function getUserInfo(key) {
  const data = localStorage.getItem(key);

  if (data === null) {
    return null;
  }

  try {
    const parsedData = JSON.parse(data);


    console.log('Retrieved', key + ':', parsedData);
    return parsedData;
  } catch (error) {
    console.log('Retrieved', key + ':', data);
    return data;
  }
}


saveUserInfo('username', 'JohnDoe');
getUserInfo('username');

saveUserInfo('user', {
  name: 'Illia',
  age: 19
});
getUserInfo('user');
