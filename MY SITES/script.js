alert("THANK YOU FOR VISITING MY SITE....!!");

// A FUNTION TO GENERATE RANDOM COLOR....!!
function getrandomcolor() {
  let val1 = Math.ceil(0 + Math.random() * 255);
  let val2 = Math.ceil(0 + Math.random() * 255);
  let val3 = Math.ceil(0 + Math.random() * 255);
  return `rgb(${val1} , ${val2} , ${val3})`;
}

setInterval(() => {
  document.querySelector(".hello").style.background = getrandomcolor();
}, 1000);