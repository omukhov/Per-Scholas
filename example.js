const divOl = document.createElement('div');
const divUl = document.createElement('div');
const ul = document.createElement('ul');
const ol = document.createElement('ol');
const liUl = ['first ul li', 'second ul li', 'third ul li'];
const liOl = ['first ol li', 'second ol li', 'third ol li'];

const createLi = (array) =>
    array.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
    })

createLi(liOl);
createLi(liUl)

divOl.appendChild(ol);
divUl.appendChild(ul);
document.body.appendChild(divOl);
document.body.appendChild(divUl);