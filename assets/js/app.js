const pos = document.documentElement;

pos.addEventListener("mousemove", (event) => {
  pos.style.setProperty("--x", `${event.clientX}px`);

  pos.style.setProperty("--y", `${event.clientY}px`);
});
