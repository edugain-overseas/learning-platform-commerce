const CURRENCY = "EUR";

const send = (event, params) => window.gtag?.("event", event, params);

const toItem = (course, quantity = 1) => ({
  item_id: String(course.id),
  item_name: course.title,
  item_category: "Courses",
  price: Number(course.price),
  quantity,
});

export const trackViewItem = (course) =>
  send("view_item", {
    currency: CURRENCY,
    value: Number(course.price),
    items: [toItem(course)],
  });

export const trackAddToCart = (course) =>
  send("add_to_cart", {
    currency: CURRENCY,
    value: Number(course.price),
    items: [toItem(course)],
  });

export const trackBeginCheckout = (courses, total) =>
  send("begin_checkout", {
    currency: CURRENCY,
    value: total,
    items: courses.map((c) => toItem(c)),
  });

export const trackPurchase = ({ orderId, items }) =>
  send("purchase", {
    transaction_id: String(orderId),
    items,
  });
