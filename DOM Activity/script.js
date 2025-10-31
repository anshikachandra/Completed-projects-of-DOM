const body = document.body;
body.style.fontFamily = 'Arial, sans-serif';

let h1 = document.createElement('h1');
h1.textContent = 'DOM Mini Task';
h1.id = 'title';
// h1.style.color = 'black';
h1.style.margin = '20px';
body.appendChild(h1);

let btn = document.createElement('button');
btn.textContent = 'Toggle dark button';
btn.id = 'toggle';
btn.style.margin = '10px';
btn.style.padding = '10px';
btn.style.display = 'block';
btn.style.border = 'none';
btn.style.borderRadius = '3px';
body.appendChild(btn);

let btn1 = document.createElement('button');
btn1.textContent = 'Blue';
btn1.id = 'bluebtn';
btn1.style.margin = '10px';
btn1.style.padding = '10px';
btn1.style.backgroundColor = 'lightBlue';
btn1.style.border = 'none';
btn1.style.borderRadius = '3px';
body.appendChild(btn1);

let btn2 = document.createElement('button');
btn2.textContent = 'Green';
btn2.id = 'greenbtn';
btn2.style.margin = '10px';
btn2.style.padding = '10px';
btn2.style.backgroundColor = 'lightGreen';
btn2.style.border = 'none';
btn2.style.borderRadius = '3px';
body.appendChild(btn2);

let btn3 = document.createElement('button');
btn3.textContent = 'Pink';
btn3.id = 'pinkbtn';
btn3.style.margin = '10px';
btn3.style.padding = '10px';
btn3.style.backgroundColor = 'pink';
btn3.style.border = 'none';
btn3.style.borderRadius = '3px';
body.appendChild(btn3);

let p1 = document.createElement('p');
p1.textContent = 'Click the button to change this text.';
p1.id = 'textp1';
p1.style.margin = '20px';
// p1.style.color = 'black';
p1.style.fontSize = '18px';
body.appendChild(p1);

let btn4 = document.createElement('button');
btn4.textContent = 'Change Text';
btn4.id = 'tbtn4';
btn4.style.margin = '10px';
btn4.style.padding = '10px';
btn4.style.display = 'block';
btn4.style.border = 'none';
btn4.style.borderRadius = '3px';
body.appendChild(btn4);

let p2 = document.createElement('p');
p2.textContent = 'This is a toggle paragraph. Click the button to hide/show me!';
p2.id = 'textp2';
p2.style.margin = '20px';
// p2.style.color = 'black';
p2.style.fontSize = '18px';
body.appendChild(p2);

let btn5 = document.createElement('button');
btn5.textContent = 'Show/Hide Paragraph';
btn5.id = 'tbtn5';
btn5.style.margin = '15px';
btn5.style.padding = '10px';
btn5.style.display = 'block';
btn5.style.border = 'none';
btn5.style.borderRadius = '3px';
body.appendChild(btn5);

let h2 = document.createElement('h2');
h2.textContent = 'Add Item to List';
h2.id = 'textp2';
h2.style.marginTop = '30px';
h2.style.marginLeft = '10px';
// h2.style.color = 'black';
body.appendChild(h2);

let input = document.createElement('input');
input.type = 'text';
input.id = 'inputText';
input.style.margin = '10px';
input.style.padding = '10px';
input.placeholder = 'Enter Item...';
body.appendChild(input);

let btn6 = document.createElement('button');
btn6.textContent = 'Add Item';
btn6.id = 'tbtn6';
btn6.style.margin = '10px';
btn6.style.padding = '10px';
btn6.style.border = 'none';
btn6.style.borderRadius = '3px';
body.appendChild(btn6);


toggleEvent = document.getElementById('toggle');
if (toggleEvent) {
    toggleEvent.addEventListener('click', function () {
        if (body.style.backgroundColor === 'black') {
            body.style.backgroundColor = 'white';
            body.style.color = 'black';
        } else {
            body.style.backgroundColor = 'black';
            body.style.color = 'white';
        }
    });
}

blueBtnEvent = document.getElementById('bluebtn');
if (blueBtnEvent) {
    blueBtnEvent.addEventListener('click', function () {
        if (body.style.backgroundColor === 'white') {
            body.style.backgroundColor = 'lightBlue';
            body.style.color = 'white';
        } else {
            body.style.backgroundColor = 'white';
            body.style.color = 'black';
        }
    });
}

greenBtnEvent = document.getElementById('greenbtn');
if (greenBtnEvent) {
    greenBtnEvent.addEventListener('click', function () {
        if (body.style.backgroundColor === 'white') {
            body.style.backgroundColor = 'lightgreen';
            body.style.color = 'white';
        } else {
            body.style.backgroundColor = 'white';
            body.style.color = 'black';
        }
    });
}

pinkBtnEvent = document.getElementById('pinkbtn');
if (pinkBtnEvent) {
    pinkBtnEvent.addEventListener('click', function () {
        if (body.style.backgroundColor === 'white') {
            body.style.backgroundColor = 'pink';
            body.style.color = 'white';
        } else {
            body.style.backgroundColor = 'white';
            body.style.color = 'black';
        }
    });
}

changeTextEvent = document.getElementById('tbtn4');
if (changeTextEvent) {
    changeTextEvent.addEventListener('click', function () {
        if (p1.textContent === 'Click the button to change this text.') {
            p1.textContent = 'Text has been changed.'            
        } else {
            p1.textContent = 'Click the button to change this text.'
        }
    });
}

toggleParagraphEvent = document.getElementById('tbtn5');
if (toggleParagraphEvent) {
    toggleParagraphEvent.addEventListener('click', function () {
        if (p2.style.display === 'none') {
            p2.style.display = 'block';
        } else {
            p2.style.display = 'none';
        }
    });
}

addItemEvent = document.getElementById('tbtn6');
if (addItemEvent) {
    addItemEvent.addEventListener('click', function () {
        let itemText = input.value.trim();
        if (itemText !== '') {
            let ul = document.querySelector('ul');
            if (!ul) {
                ul = document.createElement('ul');
                body.appendChild(ul);
            }
            let li = document.createElement('li');
            li.textContent = itemText;
            ul.appendChild(li);
            input.value = ''; // Clear the input field
        } else {
            alert('Please enter an item.');
        }
    });
}
