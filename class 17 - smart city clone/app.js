
    let mIcon = document.querySelector(".mIcon")
    let nav = document.querySelector(".nav")

    mIcon.addEventListener("click", () => {
        mIcon.classList.toggle("fa-bars")
        mIcon.classList.toggle("fa-xmark")
        nav.classList.toggle("showMenu")
    })
