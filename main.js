let title = document.querySelector('.title')
let num = 0


function counter() {
    num++
    title.innerHTML = num

    if (num === 100) {
        title.innerHTML = '100 HP!';
        title.style.color = 'black';
        return
    }

    if (num < 30) {
        title.style.color = 'red';
    } else if (num < 60) {
        title.style.color = 'yellow';
    } else {
        title.style.color = 'green';
    }

    setTimeout(() => {
        counter()
    }, 100);
}

counter()