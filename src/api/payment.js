import client from "./client";

// The bundle id is what the server prices the order from. The amount is never
// trusted from the browser — sending it was what allowed a tampered request to
// create a ₹1 order.
export const createOrder = (bundleId) =>
  client.post("/api/payment/create-order", { bundleId });

export const verifyPayment = (data) =>
  client.post("/api/payment/verify", data);
