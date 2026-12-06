import { cart, products } from "./data.js";
import {
  calculateSubtotal, calculateDiscount, calculateTotal,
  getLowStock, getInventoryValue, findFirstOutOfStock, getByCategory,
} from "./catalog.js";
import { formatIDR } from "./utils.js";

const lines = [];
const log = (...args) => {
  lines.push(args.map((a) => typeof a === "string" ? a : JSON.stringify(a)).join(" "));
  console.log(...args);
};

log("== Contoh 1: Tagihan ==");
const subtotal = calculateSubtotal(cart);
log("Subtotal  :", "Rp" + formatIDR(subtotal));
log("Diskon    :", "Rp" + formatIDR(calculateDiscount(subtotal, 0.10)));
log("Total     :", "Rp" + formatIDR(calculateTotal(cart)));

log("\n== Contoh 2: Iterasi ==");
const lowStock = getLowStock(products);
const labels = lowStock.map((p) => `${p.name}: Rp${formatIDR(p.price)}`);
log("Label stok rendah:", labels);
log("Nilai inventaris :", "Rp" + formatIDR(getInventoryValue(products)));
log("Stok habis pertama:", findFirstOutOfStock(products));

log("\n== Contoh 3: ES Modules ==");
const minuman = getByCategory(products, "minuman");
log("Minuman         :", minuman.map((p) => p.name));
log("Kategori tak ada :", getByCategory(products, "elektronik"));

log("\n== Pengujian manual ==");
log("1. Cart kosong - subtotal:", calculateSubtotal([]), "| total:", calculateTotal([]));
log("2. Satu item - total:", calculateTotal([{ name: "Teh", price: 10000, qty: 1 }]));
log("3. Ambang tepat 50000 - diskon:", calculateDiscount(50000, 0.10));
log("4. Tanpa kecocokan - hasil:", getByCategory(products, "jasa"));
document.getElementById("output").textContent = lines.join("\n");
