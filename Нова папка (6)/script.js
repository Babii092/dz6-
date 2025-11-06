  // 1
  document.getElementById("btn").onclick = function() {
      let div = document.createElement("div");
      div.textContent = "Новий елемент";
      div.style.background = "lightblue";
      div.style.padding = "10px";
      div.style.margin = "10px 0";
      document.querySelector(".container").appendChild(div);
    };
    // 2
      document.getElementById("edit").onclick = function() {
      let newText = prompt("Введіть новий текст:");
      if (newText !== null) {
        document.getElementById("text").textContent = newText;
      }
    };
    //3
      document.getElementById("toggle").onclick = function() {
      document.querySelectorAll(".box").forEach(el => {
        el.style.display = (el.style.display === "none") ? "block" : "none";
      });
    };