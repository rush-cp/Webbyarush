
function toggleMenu(){
  const nav=document.getElementById("nav");
  nav.classList.toggle("open");
}

document.querySelectorAll("#year").forEach(el=>{
  el.textContent=new Date().getFullYear();
});

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});

document.querySelectorAll(".reveal").forEach(el=>{
  observer.observe(el);
});
