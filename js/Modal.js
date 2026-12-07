export class Modal {
  constructor(id) {
    this.modal = document.getElementById(id);
    this.overlay = document.getElementById("overlay");
    this.closeBtn = this.modal.querySelector(".modal__close");

    this.listenCloseBtn();
    this.listenOverlay();
  }

  open() {
    this.modal.classList.add("modal-showed");
    this.overlay.classList.add("modal-showed");
  }

  close() {
    this.modal.classList.remove("modal-showed");
    this.overlay.classList.remove("modal-showed");
  }

  isOpen() {
    return this.modal.classList.contains("modal-showed");
  }

  listenCloseBtn() {
    this.closeBtn.addEventListener("click", () => this.close());
  }

  listenOverlay() {
    this.overlay.addEventListener("click", () => this.close());
  }
}