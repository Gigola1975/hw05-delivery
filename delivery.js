
// delivery.js - calculates delivery cost based on order total, distance and membership.
// Rules: Delivery is free for members and orders of 50 GEL or more.
// Otherwise, delivery costs 3 GEL plus 0.5 GEL per kilometer.

// data
const orderTotal = 42;
const distanceKm = 10;
const isMember = false;

// calculation
let deliveryFee = 3 + 0.5 * distanceKm;

// decision
let isFreeDelivery = false;

if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
  isFreeDelivery = true;
} else {
  deliveryFee = 3 + 0.5 * distanceKm;
}

// result
console.log(`Order: ${orderTotal} GEL. Distance: ${distanceKm} km. Delivery fee: ${deliveryFee} GEL. Free delivery: ${isFreeDelivery}.`);
