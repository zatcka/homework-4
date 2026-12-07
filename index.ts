type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  unitPrice: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}
