/* ABOUT IMAGE SLIDESHOW */

const aboutImageContainer = document.querySelector(".about-image");

if (aboutImageContainer) {

    const aboutImages = aboutImageContainer.querySelectorAll("img");

    let currentImage = 0;

    aboutImageContainer.addEventListener("click", () => {

        aboutImages[currentImage].classList.remove("active");

        currentImage = (currentImage + 1) % aboutImages.length;

        aboutImages[currentImage].classList.add("active");

    });

}