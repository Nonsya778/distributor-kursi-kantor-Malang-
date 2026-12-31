// Menu navigasi untuk tablet dan ponsel
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
}


// Interaksi produk di homepage: klik foto memberi efek gerak singkat.
document.querySelectorAll(".product-card .product-photo img").forEach((image) => {
  image.closest(".product-photo")?.addEventListener("click", () => {
    image.classList.remove("product-pop");
    void image.offsetWidth;
    image.classList.add("product-pop");
  });
});
