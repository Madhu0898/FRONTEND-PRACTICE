const container = document.getElementById("rdom");

function renderHtml() {
  const heading = document.createElement("h1");
  heading.innerText = "Timer app using-Real DOM";
  const input = document.createElement("input");
  input.placeholder = "Username";
  const button = document.createElement("button");
  button.innerText = "Update Time";
  button.addEventListener("click", renderHtml);
  const timer = document.createElement("p");
  timer.innerText = new Date().toTimeString();

  container.innerHTML = "";
  // debugger;
  container.append(heading, input, button, timer);
}

renderHtml();
