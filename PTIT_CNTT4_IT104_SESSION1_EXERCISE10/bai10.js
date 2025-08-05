function getOrderSummary(products) {
  const details = [];

  let totalBeforeDiscount = 0;
  let totalAfterDiscount = 0;

  for (const product of products) {
    const { name, price, discount, quantity, bulkDiscount } = product;

    let totalDiscount = discount;

    if (bulkDiscount) {
      const { minQuantity, extraDiscount } = bulkDiscount;
      if (quantity >= minQuantity) {
        totalDiscount += extraDiscount;
      }
    }

    const finalPrice = Math.round(price * (1 - totalDiscount));
    const subtotal = finalPrice * quantity;

    totalBeforeDiscount += price * quantity;
    totalAfterDiscount += subtotal;

    details.push({
      name,
      finalPrice,
      quantity,
      subtotal,
    });
  }

  return {
    totalBeforeDiscount,
    totalAfterDiscount,
    details,
  };
}

const product = [
  { name: "A", price: 100, discount: 0.1, quantity: 2 },
  {
    name: "B",
    price: 200,
    discount: 0.2,
    quantity: 1,
    bulkDiscount: { minQuantity: 2, extraDiscount: 0.05 },
  },
  {
    name: "C",
    price: 300,
    discount: 0,
    quantity: 3,
    bulkDiscount: { minQuantity: 3, extraDiscount: 0.1 },
  },
];

console.log(getOrderSummary(product));
