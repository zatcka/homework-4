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

function validateOrder(order: Order): string | null {
  if (order.name.trim() === "") {
    return "название товара не должно быть пустым";
  }

  if (!Number.isFinite(order.unitPrice) || order.unitPrice < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }

  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }

  return null;
}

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
  const error = validateOrder(order);
  if (error !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${error}`);
    return;
  }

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
  {
    name: "Значок",
    unitPrice: 150,
    quantity: 0,
    delivery: "pickup",
    urgent: false,
  },
  {
    name: "Плакат",
    unitPrice: -100,
    quantity: 1,
    delivery: "courier",
    urgent: false,
  },
];

for (const order of orders) {
  printOrder(order);
}
