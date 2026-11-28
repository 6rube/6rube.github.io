pos = 0
const faviconDirectory = new URL('.', document.querySelector('[rel=icon]').href);

function set_favicon() {
    // Assign a constant variable and get them by the favicon Id
    const favicon = document.querySelector('[rel=icon]');
    if(pos == 0) {
        favicon.href = new URL('1.png', faviconDirectory).href;
    }
    if(pos == 1) {
        favicon.href = new URL('2.png', faviconDirectory).href;
    }
    if(pos == 2) {
        favicon.href = new URL('3.png', faviconDirectory).href;
    }
    if(pos == 3) {
        favicon.href = new URL('4.png', faviconDirectory).href;
        pos = -1
    }
    pos++
}

 const interval = setInterval(function () {
     set_favicon()
 }, 1000);
