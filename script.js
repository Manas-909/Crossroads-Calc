const prizes = [
    {
        id: 1,
        name: "guak grant",
        tickets: 20,
        image: "assets/guaks_grant.webp",
        quantity: 0
    },
    {
        id: 2,
        name: "rog ally",
        tickets: 50,
        image: "assets/rog_ally.jpg",
        quantity: 0
    },
    {
        id: 3,
        name: "Logitech mouse",
        tickets: 100,
        image: "assets/logitech-mx-master-3s.webp",
        quantity: 0
    },

];

const prizesGrid = document.getElementById("prizes-grid");

function showPrizes() {
    prizesGrid.innerHTML = "";

    prizes.forEach(prize => {
        const card = document.createElement("div");
        card.classList.add("prize-card");

        card.innerHTML = `
            <img src="${prize.image}" alt="${prize.name}" class="prize-image">

            <div class="prize-info">
                <h3>${prize.name}</h3>

                <p class="prize-price">
                    <img src="assets/crossroads-logo.webp" alt="" class="tickets-icon">
                    <input type="number" class="ticket-input" min="0" step="1"
                        value="${prize.tickets}"
                        oninput="updateTickets(${prize.id}, this.value)"
                        onblur="resetEmptyTickets(this, ${prize.id})">
                </p>

                <div class="prize-controls" id="controls-${prize.id}">
                    <button class="add-btn" onclick="addPrize(${prize.id})">
                        + ADD
                    </button>
                </div>
            </div>
        
        `;

        prizesGrid.appendChild(card);
    })
}

showPrizes();