let state = { count: 0 };
const btn = document.getElementById("btn-action");
const out = document.getElementById("counter");
function render() { out.textContent = "Interações: " + state.count; }
btn.addEventListener("click", () => {
  state = { ...state, count: state.count + 1 };
  render();
  console.log("Estado atualizado:", state);
});
