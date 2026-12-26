const prizes = [
    {
        id: 1,
        name: "Guac's Feet picture",
        tickets: 300,
        image: "assets/guac-feet.jpg",
        quantity: 0
    },
    {
        id: 2,
        name: "Apple USB-C dongle",
        tickets: 62,
        image: "assets/apple-usb-dongle.png",
        quantity: 0
    },
    {
        id: 3,
        name: "Anbernic RG35XX H",
        tickets: 396,
        image: "assets/anbernic-rg35xxh.avif",
        quantity: 0
    },
    {
        id: 4,
        name: "Aseprite",
        tickets: 100,
        image: "assets/aseprite.webp",
        quantity: 0
    },
    {
        id: 5,
        name: "Moondrop Chu III",
        tickets: 100,
        image: "assets/moondrop-chu.webp",
        quantity: 0
    },
    {
        id: 6,
        name: "Crinacle Zero",
        tickets: 164,
        image: "assets/crinacle-zero.webp",
        quantity: 0
    },
    {
        id: 7,
        name: "Koss Porta Pro",
        tickets: 293,
        image: "assets/koss-porta-pro.avif",
        quantity: 0
    },
    {
        id: 8,
        name: "REAPER Licence",
        tickets: 300,
        image: "assets/reaper-licence.jpg",
        quantity: 0
    },
    {
        id: 9,
        name: "Retroid Pocket 5",
        tickets: 531,
        image: "assets/retroid-pocket5.png",
        quantity: 0
    },
    {
        id: 10,
        name: "Duolingo Test Voucher",
        tickets: 349,
        image: "assets/duolingo-test.webp",
        quantity: 0
    },
    {
        id: 11,
        name: "Chess.com Diamond (1 year)",
        tickets: 503,
        image: "assets/chess-diamond.png",
        quantity: 0
    },
    {
        id: 12,
        name: "Sony WH 1000XM5",
        tickets: 1777,
        image: "assets/sony-wh1000xm5.avif",
        quantity: 0
    },
    {
        id: 13,
        name: "Akai MPK Mini",
        tickets: 660,
        image: "assets/akai-mpk-mini.jpg",
        quantity: 0
    },
    {
        id: 14,
        name: "XPPen Artist 12",
        tickets: 704,
        image: "assets/xppen-artist12.jpg",
        quantity: 0
    },
    {
        id: 15,
        name: "GUAC GRANT",
        tickets: 120,
        image: "assets/guac-grant.png",
        quantity: 0
    },
    {
        id: 16,
        name: "BLAHAJ",
        tickets: 140,
        image: "assets/blahaj.jpg",
        quantity: 0
    },
    {
        id: 17,
        name: "$600 in Amp",
        tickets: 900,
        image: "assets/amp-credit.jpg",
        quantity: 0
    },
    {
        id: 18,
        name: "Rog Ally",
        tickets: 2720,
        image: "assets/rog-ally.jpg",
        quantity: 0
    },
    {
        id: 19,
        name: "Kindle Paperwhite",
        tickets: 1090,
        image: "assets/kindle.jpg",
        quantity: 0
    },
    {
        id: 20,
        name: "Nothing Headphone",
        tickets: 1518,
        image: "assets/nothing-headphones.webp",
        quantity: 0
    },
    {
        id: 21,
        name: "Teenage Engineering",
        tickets: 2354,
        image: "assets/teenage-engineering.webp",
        quantity: 0
    },
    {
        id: 22,
        name: "Nothing",
        tickets: 1,
        image: "assets/nothing.webp",
        quantity: 0
    },
    {
        id: 23,
        name: "SOLDR Kit",
        tickets: 1735,
        image: "assets/soldr-kit.webp",
        quantity: 0
    },
    {
        id: 24,
        name: "Fusion Reactor",
        tickets: 200000000,
        image: "assets/fussion-reactor.jpg",
        quantity: 0
    },
    {
        id: 25,
        name: "Pebble Time 2",
        tickets: 1325,
        image: "assets/pebble-watch.webp",
        quantity: 0
    },
    {
        id: 26,
        name: "Laptop grant",
        tickets: 460,
        image: "assets/laptop-grant.webp",
        quantity: 0
    },
    {
        id: 27,
        name: "Camera Grant",
        tickets: 460,
        image: "assets/camera-grant.jpg",
        quantity: 0
    },
    {
        id: 28,
        name: "Logitech MX Master 3S",
        tickets: 460,
        image: "assets/logitech-mx-master-3s.webp",
        quantity: 0
    },
    {
        id: 29,
        name: "AULA F75 keyboard",
        tickets: 370,
        image: "assets/aula-f75-keyboard.webp",
        quantity: 0
    },
    {
        id: 30,
        name: "Bambu Lab A1 mini",
        tickets: 1000,
        image: "assets/bambu-lab-a1-mini.webp",
        quantity: 0
    },
    {
        id: 31,
        name: "Domain & hosting grant",
        tickets: 45,
        image: "assets/domain-hosting-grant.webp",
        quantity: 0
    },
    {
        id: 32,
        name: "Kick Start Lockpick Set",
        tickets: 165,
        image: "assets/lockpick-set.jpg",
        quantity: 0
    },
    {
        id: 33,
        name: "Minecraft (Java & Bedrock)",
        tickets: 135,
        image: "assets/minecraft-java-bedrock.webp",
        quantity: 0
    },
    {
        id: 34,
        name: "YubiKey 5C NFC",
        tickets: 335,
        image: "assets/yubikey-5c-nfc.webp",
        quantity: 0
    },
    {
        id: 35,
        name: "PICO-8",
        tickets: 70,
        image: "assets/pico-8.webp",
        quantity: 0
    },
    {
        id: 36,
        name: "Rubber duck",
        tickets: 90,
        image: "assets/rubber-duck.webp",
        quantity: 0
    },
    {
        id: 37,
        name: "CMF Buds 2 Plus",
        tickets: 320,
        image: "assets/cmf-buds-2-plus.webp",
        quantity: 0
    },
    {
        id: 38,
        name: "Factorio",
        tickets: 160,
        image: "assets/factoria.webp",
        quantity: 0
    },
    {
        id: 39,
        name: "Drawing tablet",
        tickets: 180,
        image: "assets/drawing-tablet.webp",
        quantity: 0
    },
    {
        id: 40,
        name: "PC parts grant",
        tickets: 230,
        image: "assets/pc-parts-grant.webp",
        quantity: 0
    },
    {
        id: 41,
        name: "3D printing grant",
        tickets: 115,
        image: "assets/3d-printing-grant.webp",
        quantity: 0
    },
    {
        id: 42,
        name: "PineTime",
        tickets: 240,
        image: "assets/pinetime.webp",
        quantity: 0
    },
    {
        id: 43,
        name: "microSD card (128GB)",
        tickets: 180,
        image: "assets/microsd-card-128gb.webp",
        quantity: 0
    },
    {
        id: 44,
        name: "Nest resource doubler!",
        tickets: 260,
        image: "assets/nest-container.png",
        quantity: 0
    },
    {
        id: 45,
        name: "Hardware & PCB grant",
        tickets: 90,
        image: "assets/hardware-pcb-grant.webp",
        quantity: 0
    },
    {
        id: 46,
        name: "Pinecil soldering iron",
        tickets: 240,
        image: "assets/pinecil-soldering-iron.webp",
        quantity: 0
    },

];

const prizesGrid = document.getElementById("prize-grid");
const tickets_per_hour = 30;

function showPrizes() {
    prizesGrid.innerHTML = "";

    for (let i = 0; i < prizes.length; i += 3) {
        const carriage = document.createElement("div");
        carriage.classList.add("carriage");

        const roof = document.createElement("div");
        roof.classList.add("carriage-roof");
        carriage.appendChild(roof);

        const body = document.createElement("div");
        body.classList.add("carriage-body");
        carriage.appendChild(body);

        prizes.slice(i, i + 3).forEach(prize => { 
            const card = document.createElement("div");
            card.classList.add("prize-card");

            card.innerHTML = `
                <div class="prize-window">
                    <img src="${prize.image}" alt="${prize.name}" class="prize-image">

                    <div class="window-shutter">
                        <div class="shutter-slats"></div>
                        <div class="shutter-handle">
                            <span class="handle-bar"></span>
                        </div>
                    </div>
                    
                </div>

                <div class="prize-info">
                    <h3>${prize.name}</h3>

                    <p class="prize-price">
                        <img src="assets/crossroads-logo.webp" alt="image" class="tickets-icon">
                        <input type="number" class="ticket-input" min="0" step="1"
                            value="${prize.tickets}"
                            oninput="resizeTicketInput(this); updateTickets(${prize.id}, this.value)"
                            onblur="resetEmptyTickets(this, ${prize.id})">
                    </p>

                    <div class="prize-controls" id="controls-${prize.id}">
                        <button class="add-btn" onclick="addPrize(${prize.id})">
                            + Add
                        </button>
                    </div>
                </div>
            
            `;

            body.appendChild(card);
            resizeTicketInput(card.querySelector(".ticket-input"));

            updateContols(prize);
        });

        prizesGrid.appendChild(carriage);

    }
    
}

showPrizes();

let allOpen = false;
function toggleAllCards() {
allOpen = !allOpen;
document.querySelectorAll(".prize-card").forEach(card => {
    card.classList.toggle("is-open", allOpen);
});
const btn = document.getElementById("btnToggleAll");
btn.textContent = allOpen ? "Close all" : "Open all";
}

function addPrize(id) {
    const prize = prizes.find(item => item.id === id);

    prize.quantity++;

    updateContols(prize);
    calculateTotal();
}

function updateTickets(id, newValue) {
    const prize = prizes.find(item => item.id === id)

    prize.tickets = Math.max(0, Math.floor(Number(newValue)) || 0);

    calculateTotal();
}

function resizeTicketInput(input) {
    const digits = String(input.value || "0").length;
    input.style.width = `${Math.max(5, digits + 4)}ch`;
}

function resetEmptyTickets(input, id) {
    if (input.value === "") {
        const prize = prizes.find(item => item.id === id);
        input.value = prize.tickets;
    }
}

function removePrize(id) {
    const prize = prizes.find(item => item.id === id);

    prize.quantity--;

    updateContols(prize);
    calculateTotal();
}

function updateContols(prize) {
    const controls = document.getElementById(`controls-${prize.id}`);
    if (!controls) return;

    if (prize.quantity === 0) {
        controls.innerHTML = `
            <button class="add-btn" type="button" onclick="addPrize(${prize.id})">
                + Add
            </button>
        `;
    } else {
        controls.innerHTML = `
            <div class="quantity-group">
                <button class="quantity-button" onclick="removePrize(${prize.id})">
                    -
                </button>

                <input type="number" class="quantity-input" min="0" step="1"
                    value="${prize.quantity}"
                    onfocus="this.select()"
                    onkeydown="blockBadKeys(event)"
                    oninput="setQuantity(${prize.id}, this.value)"
                    onchange="finishedQuantity(${prize.id})">

                <button class="quantity-button" onclick="addPrize(${prize.id})">
                    +
                </button>
            </div>
        `;
    }
}

function blockBadKeys(event) {
    if (["-", "+", "e", "E"].includes(event.key)) {
        event.preventDefault();
    }
}

function setQuantity(id, newValue) {
    const prize = prizes.find(item => item.id === id);

    prize.quantity = Math.max(0, Math.floor(Number(newValue)) || 0);

    calculateTotal();
}

function finishedQuantity(id) {
    const prize = prizes.find(item => item.id === id)

    updateContols(prize);
    calculateTotal();
}

const crossroads_start = new Date("2026-11-01T00:00:00");
const crossroads_end = new Date("2027-02-28T23:59:59");
const DAY_MS = 1000 * 60 * 60 * 24;
let selectedStart = null;
let selectedEnd = null;
let choosingEnd = false;

let viewDate = new Date()
viewDate.setDate(1);
viewDate.setHours(0, 0, 0, 0);

function calculateTotal () {
    let totalTickets = 0;

    prizes.forEach(prize => {
        totalTickets += (Number(prize.tickets) || 0) *
                        (Number(prize.quantity) || 0);
    });

    const requiredHours = tickets_per_hour > 0
        ? totalTickets / tickets_per_hour
        : 0;

    const approvedHours = Math.max(
        0,
        Number(approvedInput.value) || 0
    );

    const remainingHours = Math.max(0, requiredHours - approvedHours);

    document.getElementById("tickets-required").textContent = totalTickets;
    document.getElementById("hours-required").textContent = `${requiredHours.toFixed(1)} hours`;
    document.getElementById("remaining-hours").textContent = `${remainingHours.toFixed(1)} hours`;

    const resultBox = document.querySelector(".calc-rslt");

    if (resultBox) {
        resultBox.classList.toggle(
            "goal-reached",
            totalTickets > 0 && remainingHours === 0
        );
    }
    updatePerDay(remainingHours);
}

const approvedInput = document.getElementById("approved-hours");

approvedInput.addEventListener("keydown", event => {
    if (["-", "+", "e", "E"].includes(event.key)) {
        event.preventDefault();
    }
});

approvedInput.addEventListener("input", () => {
    if (approvedInput.value !== "" && Number(approvedInput.value) < 0) {
        approvedInput.value = 0;
    }

    calculateTotal();
});

function atMidnight(date) {
    const copy = new Date(date);
    copy.setHours(0, 0, 0, 0);
    return copy;
}

function calendarDayNumber(date) {
    return Date.UTC(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    ) / DAY_MS;
}

function updatePerDay(remainingHours) {
    const today = atMidnight(new Date());
    const startLimit = atMidnight(crossroads_start);
    const endLimit = atMidnight(crossroads_end);

    const earliest = new Date(Math.max(today.getTime(), startLimit.getTime()));
    const hasAvailableDays = earliest <= endLimit;

    if (hasAvailableDays) {
        if (selectedStart === null || selectedEnd === null) {
            selectedStart = new Date(earliest);
            selectedEnd = new Date(endLimit);
        }

        if (selectedStart < earliest) {
            selectedStart = new Date(earliest);
        }

        if (selectedEnd > endLimit) {
            selectedEnd = new Date(endLimit);
        }

        if (selectedEnd < selectedStart) {
            selectedEnd = new Date(selectedStart);
        }
    }

    const daysToCode = hasAvailableDays
        ? calendarDayNumber(selectedEnd) -
          calendarDayNumber(selectedStart) + 1
        : 0;

    const hoursPerDay = daysToCode > 0
        ? remainingHours / daysToCode
        : 0;

    document.getElementById("hours-per-day").textContent =
        daysToCode > 0 ? hoursPerDay.toFixed(1) : "—";

    document.getElementById("days-to-code").textContent = daysToCode;

    const hint = document.getElementById("calendar-hint");
    const formatDate = date => date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });

    if (!hasAvailableDays) {
        hint.textContent = "No coding days remain before Crossroads ends.";
    } else if (choosingEnd) {
        hint.textContent =
            `Start: ${formatDate(selectedStart)}. Now choose an end date.`;
    } else {
        hint.textContent =
            `${formatDate(selectedStart)} – ${formatDate(selectedEnd)}. ` +
            "Click a day to choose a new range.";
    }

    renderCalendar(today, earliest, endLimit);
}

function renderCalendar(today, earliest, latest) {
    const grid = document.getElementById("calendar-grid");
    const title = document.getElementById("calendar-title");

    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();

    title.textContent = viewDate.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
    });

    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    grid.innerHTML = "";

    for (let i = 0; i < firstWeekday; i++) {
        grid.appendChild(document.createElement("div"));
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const dayDate = atMidnight(date);
        const available = dayDate >= earliest && dayDate <= latest;

        const cell = document.createElement("button");
        cell.type = "button";
        cell.classList.add("cal-day");
        cell.textContent = day;
        cell.disabled = !available;

        cell.setAttribute("aria-label", date.toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        }));

        const inRange = available &&
            selectedStart !== null &&
            selectedEnd !== null &&
            dayDate >= selectedStart &&
            dayDate <= selectedEnd;

        cell.setAttribute("aria-pressed", String(inRange));

        if (inRange) {
            cell.classList.add("coding");

            if (
                dayDate.getTime() === selectedStart.getTime() ||
                dayDate.getTime() === selectedEnd.getTime()
            ) {
                cell.classList.add("range-edge");
            }
        }

        if (!available) {
            cell.classList.add("unavailable");
        } else {
            cell.classList.add("clickable");

            cell.addEventListener("click", () => {
                if (!choosingEnd || dayDate < selectedStart) {
                    selectedStart = new Date(dayDate);
                    selectedEnd = new Date(dayDate);
                    choosingEnd = true;
                } else {
                    selectedEnd = new Date(dayDate);
                    choosingEnd = false;
                }

                calculateTotal();
            });
        }

        grid.appendChild(cell);

    }

    const firstMonth = new Date(
        earliest.getFullYear(),
        earliest.getMonth(),
        1
    );

    const lastMonth = new Date(
        latest.getFullYear(),
        latest.getMonth(),
        1
    );

    document.getElementById("prev-month").disabled =
        viewDate <= firstMonth;

    document.getElementById("next-month").disabled =
        viewDate >= lastMonth;
}

function updateCrossroadsStatus() {
    const now = new Date();
    const totalMs = crossroads_end - crossroads_start;
    const elapsedMs = now - crossroads_start;

    const daysLeft = Math.max(
        0,
        Math.ceil((crossroads_end - now) / DAY_MS)
    );

    const percent = totalMs > 0
        ? Math.min(100, Math.max(0, (elapsedMs / totalMs) * 100))
        : 0;

    const daysEl = document.getElementById("days-remaining");
    const labelEl = document.getElementById("progress-label");
    const progressFill = document.getElementById("progress-fill");

    if (daysEl) daysEl.textContent = daysLeft;
    if (labelEl) {
        labelEl.textContent = `${percent.toFixed(0)}% of Crossroads complete`;
    }
    if (progressFill) {
        progressFill.style.width = `${percent}%`;
    }
}

function updateTrainProgress() {
    const route = document.querySelector(".train");
    const trainImage = route?.querySelector("img");
    if (!route || !trainImage) return;

    const duration = crossroads_end - crossroads_start;
    const progress = duration > 0
        ? Math.max(0, Math.min(
            1,
            (Date.now() - crossroads_start.getTime()) / duration
        ))
        : 1;

    const percent = document.getElementById("counter");
    percent.textContent = `${Math.round(progress * 100)}%`;

    const visualWidth = trainImage.getBoundingClientRect().width;
    const startX = -visualWidth;
    const endX = route.clientWidth - visualWidth;
    const x = startX + (endX - startX) * progress;

    trainImage.style.left = `${x}px`;
}

function startTrainFromLeft() {
    const route = document.querySelector(".train");
    const trainImage = route?.querySelector("img");
    if (!route || !trainImage) return;

    const placeAndMove = () => {
        const width = trainImage.getBoundingClientRect().width;

        // Put it offscreen first, without animating.
        trainImage.style.transition = "none";
        trainImage.style.left = `${-width}px`;
        void trainImage.offsetWidth; // force the browser to apply this position

        // Then animate to its current date-based position.
        requestAnimationFrame(() => {
            trainImage.style.transition = "";
            updateTrainProgress();
        });
    };

    if (trainImage.complete && trainImage.naturalWidth > 0) {
        placeAndMove();
    } else {
        trainImage.addEventListener("load", placeAndMove, { once: true });
    }
}

if (document.readyState === "complete") {
    startTrainFromLeft();
} else {
    window.addEventListener("load", startTrainFromLeft, { once: true });
}

document.getElementById("prev-month").addEventListener("click", () => {
    viewDate = new Date(
        viewDate.getFullYear(),
        viewDate.getMonth() - 1,
        1
    );
    calculateTotal();
});

document.getElementById("next-month").addEventListener("click", () => {
    viewDate = new Date(
        viewDate.getFullYear(),
        viewDate.getMonth() + 1,
        1
    );
    calculateTotal();
});


showPrizes();
calculateTotal();

if (document.readyState === "complete") {
    startTrainFromLeft();
} else {
    window.addEventListener("load", startTrainFromLeft, { once: true });
}

window.addEventListener("resize", () => updateTrainProgress());

setInterval(() => {
    updateCrossroadsStatus();
    updateTrainProgress();
    calculateTotal();
}, 60 * 60 * 1000);

