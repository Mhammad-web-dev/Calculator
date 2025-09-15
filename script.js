const output = document.querySelector("input");
const btns = document.querySelectorAll(".number-container button");
const btnClear = document.querySelector(".output-container button");

btns.forEach((b) => {
  b.addEventListener("click", (e) => {
    if (b.value != "=") {
      output.value = output.value + b.value;
    }
    if (b.value == "=") {
      const answer = eval(output.value);
      output.value = answer
    }
  });
});

btnClear.addEventListener("click",()=>{
    output.value = ""
})