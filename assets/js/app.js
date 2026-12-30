const pos = document.documentElement;

pos.style.setProperty("--x", `${window.innerWidth / 2}px`);
pos.style.setProperty("--y", `${window.innerHeight / 2}px`);

pos.addEventListener("mousemove", (event) => {
  pos.style.setProperty("--x", `${event.clientX}px`);

  pos.style.setProperty("--y", `${event.clientY}px`);
});
