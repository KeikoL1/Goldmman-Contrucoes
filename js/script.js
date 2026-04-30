/* LOADER */
window.addEventListener("load",()=>{
  setTimeout(()=>{
    document.getElementById("loader").style.opacity="0";
    setTimeout(()=>{
      document.getElementById("loader").style.display="none";
    },500);
  },1200);
});

/* HEADER */
window.addEventListener("scroll",()=>{
  document.getElementById("header")
  .classList.toggle("scrolled",window.scrollY>50);
});

/* ANIMAÇÃO */
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".hidden")
.forEach(el=>observer.observe(el));

function openModal(src){
  const modal = document.getElementById("modal");
  const img = document.getElementById("modal-img");

  img.src = src;
  modal.style.display = "flex";
}

function closeModal(){
  document.getElementById("modal").style.display = "none";
}


/* FORM */
function sendForm(e){
  e.preventDefault();

  const nome = e.target[0].value;
  const email = e.target[1].value;
  const msg = e.target[2].value;

  const texto = `Nome: ${nome}%0AEmail: ${email}%0AMensagem: ${msg}`;

  window.open(`https://wa.me/5511992576561?text=${texto}`);
  window.location.href = `mailto:goldmannconstrutora@gmail.com?subject=Contato&body=${texto}`;
}