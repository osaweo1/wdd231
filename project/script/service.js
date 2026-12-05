

const servicesGrid = document.querySelector(".services-grid");
async function getService() {

    try {
          
        const data = await import("../data/servicesData.mjs");

        const serviceItem= data.services;

        displayServices(serviceItem);

    } catch (error) {

        console.error("Error loading attractions:", error);

    }
}

const displayServices = (services) => {

    servicesGrid.innerHTML = "";

    services.slice(0,4).forEach((service) => {
        console.log(service)

        const card = document.createElement("article");
        card.classList.add("service-card");

        card.innerHTML = `
            <div>
                <div class="service-icon">${service.id}</div>

                <h3 class="service-card-title">
                    ${service.title}
                </h3>

                <p class="service-card-desc">
                    ${service.description}
                </p>
            </div>

            <a href="${service.link}" class="service-card-link">
                ${service.linkText} &rarr;
            </a>
        `;

        servicesGrid.appendChild(card);

    });
};

const start=async()=>{
    await getService()
}

start()