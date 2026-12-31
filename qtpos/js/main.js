// ---- Settings ----
// YouTube video id: the part after "v=" in the address, for example "abc123XYZ_0".
// If it is empty, the video section offers a demo on WhatsApp instead.
const VIDEO = "IidyfZ4_Bqg";
const WHATSAPP = "923111123173"; // 03-111-123-173

const $ = (s, el = document) => el.querySelector(s);
const waLink = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

// ---- Video ----
if (VIDEO) {
  const player = $(".player");
  const play = document.createElement("button");
  play.type = "button";
  play.textContent = "Play the video";
  play.onclick = () => {
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${VIDEO}?autoplay=1&rel=0`;
    frame.title = "QT POS introduction";
    frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    player.replaceChildren(frame);
  };
  $(".soon").replaceWith(play);
}

// ---- Try a bill ----
const goods = [
  ["Black Tea 430g", 890], ["Cooking Oil 1L", 560], ["Eggs (dozen)", 340], ["Bath Soap 130g", 140],
  ["Biscuits Family Pack", 150], ["Basmati Rice 1kg", 380], ["Fresh Milk 1L", 290], ["Toothpaste 100g", 260]
];
const bill = new Map();
let paid = false, number = 142;
const lines = $("#lines"), cash = $("#cash"), clear = $("#clear");
const rupees = n => n.toLocaleString("en-US");

function showBill(changed) {
  const total = [...bill].reduce((sum, [i, qty]) => sum + goods[i][1] * qty, 0);
  lines.replaceChildren(...[...bill].map(([i, qty]) => {
    const li = document.createElement("li");
    li.innerHTML = `<div>${goods[i][0]}<small>${qty} x ${rupees(goods[i][1])}</small></div><span>${rupees(goods[i][1] * qty)}</span>`;
    if (i !== changed) li.style.animation = "none";
    if (!paid) {
      const less = document.createElement("button");
      less.type = "button";
      less.textContent = "\u2212";
      less.setAttribute("aria-label", `One less ${goods[i][0]}`);
      less.onclick = () => {
        qty > 1 ? bill.set(i, qty - 1) : bill.delete(i);
        showBill();
        ($("button", lines) || $(".goods button")).focus({ preventScroll: true });
      };
      li.append(less);
    }
    return li;
  }));
  if (!bill.size) lines.innerHTML = '<li class="empty">Tap an item to start the bill.</li>';
  $("#total").textContent = `Rs ${rupees(total)}`;
  $("#number").textContent = number;
  $("#thanks").textContent = paid ? "Paid in cash. Thank you!" : "";
  cash.disabled = !bill.size || paid;
  clear.disabled = !bill.size;
  clear.textContent = paid ? "Next customer" : "Clear bill";
}

function newBill() {
  if (paid) number++;
  paid = false;
  bill.clear();
}

goods.forEach(([name, rate], i) => {
  const b = document.createElement("button");
  b.type = "button";
  b.innerHTML = `${name}<span>Rs ${rate}</span>`;
  b.onclick = () => {
    if (paid) newBill();
    bill.set(i, (bill.get(i) || 0) + 1);
    showBill(i);
  };
  $(".goods").append(b);
});
cash.onclick = () => { paid = true; showBill(); clear.focus(); };
clear.onclick = () => { newBill(); showBill(); };
bill.set(0, 1);
showBill();

// ---- Larger screenshots ----
const viewer = $("dialog");
document.querySelectorAll(".shot").forEach(b => b.onclick = () => {
  const small = $("img", b), large = $("img", viewer);
  large.src = small.src;
  large.alt = small.alt;
  viewer.showModal();
});
viewer.onclick = e => { if (e.target === viewer) viewer.close(); };

// ---- Which edition ----
document.querySelectorAll(".ask input").forEach(input => input.onchange = () => {
  document.querySelectorAll(".edition").forEach(e => e.classList.toggle("pick", e.id === input.value));
  $(".answer").textContent = input.dataset.why;
});

// ---- WhatsApp message ----
$(".message").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const name = f.get("name").trim(), city = f.get("city").trim();
  let text = "Assalam o Alaikum, I want to know about QT POS.";
  if (name) text += `\nName: ${name}`;
  if (city) text += `\nCity: ${city}`;
  text += `\nShop: ${f.get("shop")}\nI want: ${f.get("want")}`;
  window.open(waLink(text), "_blank", "noopener");
};
