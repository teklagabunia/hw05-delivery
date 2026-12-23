// delivery.js - ითვლის შეკვეთის მიტანის საფასურს.
// Rules: წევრებისთვის ან 50 ლარიდან მიტანა უფასოა.
// სხვა შემთხვევაში საფასურია 3 ლარი + 0.5 ლარი თითო კილომეტრზე.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const standardFee = 3 + 0.5 * distanceKm;

// decision
let deliveryFee;
if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
} else {
  deliveryFee = standardFee;
}

// result
console.log(`მიტანის საფასურია ${deliveryFee.toFixed(2)} ლარი.`);
