import { routes } from "@core/config/routes";
import { DUMMY_ID } from "@/config/constants";

// Note: do not add href in the label object, it is rendering as label
export const pageLinks = [
  // label start
  {
    name: "Home",
  },
  // label end
  {
    name: "E-Commerce",
    href: routes.eCommerce.dashboard,
  },
  {
    name: "Support",
    href: routes.support.dashboard,
  },
  {
    name: "Logistics",
    href: routes.logistics.dashboard,
  },
  {
    name: "Analytics",
    href: routes.analytics,
  },
  {
    name: "File Manager",
    href: routes.file.dashboard,
  },
  {
    name: "Appointment",
    href: routes.appointment.dashboard,
  },
  {
    name: "Executive",
    href: routes.executive.dashboard,
  },
  {
    name: "Job Board",
    href: routes.jobBoard.dashboard,
  },
  {
    name: "Financial",
    href: routes.financial.dashboard,
  },
  // label start
  {
    name: "Apps",
  },
  // label end
  {
    name: "Products",
    href: routes.eCommerce.products,
  },
  {
    name: "Product Details",
    href: routes.eCommerce.productDetails(DUMMY_ID),
  },
  {
    name: "Create Product",
    href: routes.eCommerce.createProduct,
  },
  {
    name: "Edit Product",
    href: routes.eCommerce.ediProduct(DUMMY_ID),
  },
  {
    name: "Categories",
    href: routes.eCommerce.categories,
  },
  {
    name: "Create Category",
    href: routes.eCommerce.createCategory,
  },
  {
    name: "Edit Category",
    href: routes.eCommerce.editCategory(DUMMY_ID),
  },
  {
    name: "Orders",
    href: routes.eCommerce.orders,
  },
  {
    name: "Order Details",
    href: routes.eCommerce.orderDetails(DUMMY_ID),
  },
  {
    name: "Create Order",
    href: routes.eCommerce.createOrder,
  },
  {
    name: "Edit Order",
    href: routes.eCommerce.editOrder(DUMMY_ID),
  },
  {
    name: "Reviews",
    href: routes.eCommerce.reviews,
  },
  {
    name: "Shop",
    href: routes.eCommerce.shop,
  },
  {
    name: "Cart",
    href: routes.eCommerce.cart,
  },
  {
    name: "Checkout & Payment",
    href: routes.eCommerce.checkout,
  },
  {
    name: "Support Inbox",
    href: routes.support.inbox,
  },
  {
    name: "Support Snippets",
    href: routes.support.snippets,
  },
  {
    name: "Support Templates",
    href: routes.support.templates,
  },
  {
    name: "Invoice List",
    href: routes.financial.invoices.list,
  },
  {
    name: "Invoice Details",
    href: routes.financial.invoices.details(DUMMY_ID),
  },
  {
    name: "Create Invoice",
    href: routes.financial.invoices.create,
  },
  {
    name: "Edit Invoice",
    href: routes.financial.invoices.edit(DUMMY_ID),
  },
  {
    name: "Shipment List",
    href: routes.logistics.shipmentList,
  },
  {
    name: "Shipment Details",
    href: routes.logistics.shipmentDetails(DUMMY_ID),
  },
  {
    name: "Tracking",
    href: routes.logistics.tracking(DUMMY_ID),
  },
  {
    name: "File Manager",
    href: routes.file.manager,
  },
  // label start
  {
    name: "Widgets",
  },
  // label end
  {
    name: "Payment checkout",
    href: routes.eCommerce.checkout,
  },
  // label end
  {
    name: "Profile",
    href: routes.self.profile,
  },
  {
    name: "Welcome",
    href: routes.welcome,
  },
  {
    name: "Coming soon",
    href: routes.comingSoon,
  },
  {
    name: "Access Denied",
    href: routes.accessDenied,
  },
  {
    name: "Not Found",
    href: routes.notFound,
  },
  {
    name: "Maintenance",
    href: routes.maintenance,
  },
];
