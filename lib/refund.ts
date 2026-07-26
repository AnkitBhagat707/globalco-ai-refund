import orders from "@/data/orders.json";

type Order = {
  orderId: string;
  customer: string;
  product: string;
  daysSinceDelivery: number;
  status: string;
};

export function getRefundDecision(orderId: string) {
  const order = (orders as Order[]).find(
    (o) => o.orderId.toLowerCase() === orderId.toLowerCase()
  );

  if (!order) {
    return {
      found: false,
      approved: false,
      message: `❌ ORDER NOT FOUND

Please check the Order ID and try again.

Example:
ORD-1001`,
    };
  }

  if (order.daysSinceDelivery <= 30) {
    return {
      found: true,
      approved: true,
      message: `✅ REFUND APPROVED

━━━━━━━━━━━━━━━━━━

📦 Order ID
${order.orderId}

🛍 Product
${order.product}

📋 Status
Eligible for Refund

📝 Reason
Your order is within the 30-day refund policy.

Thank you for shopping with Globalco.`,
    };
  }

  return {
    found: true,
    approved: false,
    message: `❌ REFUND REJECTED

━━━━━━━━━━━━━━━━━━

📦 Order ID
${order.orderId}

🛍 Product
${order.product}

📋 Status
Not Eligible

📝 Reason
The refund period has expired.

If you need further assistance, please contact Globalco Support.`,
  };
}