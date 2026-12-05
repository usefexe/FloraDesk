





let successTimeout;

export function showAddSuccess(addsuscsses) {
  clearTimeout(successTimeout);

 

  requestAnimationFrame(() => {
    addsuscsses.classList.remove("opacity-0", "translate-x-10");
    addsuscsses.classList.add("flex", "opacity-100", "translate-x-0");
  });

  successTimeout = setTimeout(() => {
    addsuscsses.classList.remove("opacity-100", "translate-x-0");
    addsuscsses.classList.add("opacity-0", "translate-x-10");

    setTimeout(() => {
      addsuscsses.remove()
      addsuscsses.classList.remove("flex");
    }, 500);
  }, 3000);
}