let products = {};
const API_URL = "https://eyebill-2-0.onrender.com/bill";

function startApp() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("app").classList.remove("hidden");

    loadData();

    // 🔥 REAL TIME CONNECTION
    const socket = io("https://eyebill-2-0.onrender.com");

    socket.on("update", (data) => {
        updateUI(data);
    });
}

function loadData() {
    fetch(API_URL, { cache: "no-store" })
        .then(res => res.json())
        .then(data => updateUI(data))
        .catch(err => console.log(err));
}

function updateUI(data) {
    products = {};

    data.forEach(item => {
        if (!products[item.product]) {
            products[item.product] = { qty: 0, price: item.price };
        }
        products[item.product].qty++;
    });

    render();
}

function render() {
    let container = document.getElementById("products");
    container.innerHTML = "";
    let total = 0;
    let receiptHTML = "";

    for (let name in products) {
        let item = products[name];

        let img = "images/default.png";
        if (name.includes("Cocacola")) img = "images/coca.png";
        else if (name.includes("Elastic")) img = "images/elastic.png";
        else if (name.includes("Multimeter")) img = "images/multimeter.png";
        else if (name.includes("Copo")) img = "images/copo.png";

        let subtotal = item.qty * item.price;
        total += subtotal;

        container.innerHTML += `
            <div class="card">
                <img src="${img}">
                <h3>${name}</h3>
                <p>x${item.qty}</p>
                <p>${item.price.toFixed(2)}€</p>
            </div>`;

        receiptHTML += `<p>${name} x${item.qty} - ${subtotal.toFixed(2)}€</p>`;
    }

    document.getElementById("total").innerText = total.toFixed(2) + "€";
    document.getElementById("receipt-items").innerHTML = receiptHTML;
    document.getElementById("receipt-total").innerText = "Total: " + total.toFixed(2) + "€";
    document.getElementById("time").innerText = new Date().toLocaleString();
}
