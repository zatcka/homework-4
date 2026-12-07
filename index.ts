type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  unitPrice: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

const COURIER_DELIVERY_COST = 300;
const URGENCY_FEE = 500;

function calculateOrder(order: Order) {
  const subtotal = order.unitPrice * order.quantity;
  const deliveryCost = order.delivery === "courier" ? COURIER_DELIVERY_COST : 0;
  const urgencyFee = order.urgent ? URGENCY_FEE : 0;
  const total = subtotal + deliveryCost + urgencyFee;

  return {
    subtotal,
    deliveryCost,
    urgencyFee,
    total,
  };
}

function printOrder(order: Order): void {
  const result = calculateOrder(order);
  console.log(
    `${order.name} | подытог: ${result.subtotal} | доставка: ${result.deliveryCost} | срочность: ${result.urgencyFee} | итог: ${result.total}`
  );
}

const orders: Order[] = [
  {
    name: "Набор стикеров",
    unitPrice: 250,
    quantity: 4,
    delivery: "pickup",
    urgent: false,
  },
  {
    name: "Футболка",
    unitPrice: 1200,
    quantity: 2,
    delivery: "courier",
    urgent: true,
  },
];

for (const order of orders) {
  printOrder(order);
}
