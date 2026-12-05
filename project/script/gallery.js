import { galleryItems } from "../data/galleryData.mjs";

const designGrid = document.querySelector(".designs-grid");
const selectOption = document.querySelector("#design-select")



async function getGallery() {

    try {

        const data = await import("../data/galleryData.mjs");

        const galleries = data.galleryItems;

        displayGallery(galleryItems);

    } catch (error) {

        console.error("Error loading attractions:", error);

    }
}

const displayGallery=(galleries)=>{
   
    galleries.slice(0, 4).forEach((gallery) => {
        console.log(gallery.image)
        const card= document.createElement("article");
        card.classList.add("gallery-card");
        card.innerHTML = `
            

            
                <div class="card-image-box">
                    <img src="${gallery.image}"
                        alt="${gallery.alt}"
                        loading="lazy"
                        >
                </div
                <span class="card-tag">${gallery.tag}</span>
                <h3 class="card-title">${gallery.title}</h3>
                <p class="card-price">₦${gallery.startingPrice.toLocaleString()}</p>
                <a href="#" class="button-order-style">Order this style</a>

            

            

            
        `;

        designGrid.appendChild(card);
    });
}


const start=async()=>{
    await getGallery()
}

start()