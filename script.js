function togglemode() {
  const html = document.documentElement
  html.classList.toggle("light")

  //pegar tag img
  const img = document.querySelector("#profile img")
  //substituir a imagem

  if (html.classList.contains("light")) {
    //se tiver light mode, adicionar avatar 3
    img.setAttribute("src", "./assets/avatar3.png")
  } else {
    img.setAttribute("src", "./assets/avatar2.png")
  }
  // se tiver dark mode, manter imagem normal
}
