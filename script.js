const roomList = document.getElementById("room-list");
const roomSelect = document.getElementById("room");
const bookingForm = document.getElementById("booking-form");
const bookingMessage = document.getElementById("booking-message");

// Hämta rum från mock-API
fetch("http://localhost:3000/rooms")
    .then(res => res.json())
    .then(rooms => {
        displayRooms(rooms);
        populateSelect(rooms);
    });

function displayRooms(rooms) {
    roomList.innerHTML = "";
    rooms.forEach(room => {
        const div = document.createElement("div");
        div.className = "room";
        if (!room.available) div.classList.add("unavailable");

        div.innerHTML = `
            <h3>${room.type}</h3>
            <p>Pris: ${room.price} kr/natt</p>
            <p>${room.available ? "Tillgänglig" : "Inte tillgänglig"}</p>
        `;
        roomList.appendChild(div);
    });
}

function populateSelect(rooms) {
    rooms.forEach(room => {
        if(room.available){
            const option = document.createElement("option");
            option.value = room.id;
            option.textContent = `${room.type} (${room.price} kr/natt)`;
            roomSelect.appendChild(option);
        }
    });
}

// Hantera bokning
bookingForm.addEventListener("submit", function(e){
    e.preventDefault();
    const selectedRoomId = roomSelect.value;
    bookingMessage.textContent = `Du har bokat rum #${selectedRoomId}! Tack för din bokning.`;
});
