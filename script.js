const save = document.querySelector("#savecookie")
const load = document.querySelector("#loadcookie")
const input = document.querySelector("#cookieinput")
save.addEventListener("click", () => {
  document.cookie = input.value
})
load.addEventListener("click", ()=>{
  alert(document.cookie)
})
