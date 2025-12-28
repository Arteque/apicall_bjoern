const Button = document.querySelector("#call");
const call1 = document.querySelector("#call-1");
const call2 = document.querySelector("#call-2");

const URL = "https://jsonplaceholder.typicode.com/todos/Language=";

Button.addEventListener("click", (e) => {
  e.preventDefault();
  const data = async () => {
    const response = await fetch(URL);
    const theData = await response.json();
    console.log(theData);
  };

  data();
});

call1.addEventListener("click", (e) => {
  e.preventDefault();
  const data = async () => {
    const response = await fetch(URL + "/10");
    const theData = await response.json();
    console.log(theData);
  };

  data();
});
