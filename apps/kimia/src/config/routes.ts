export const appPath = '/app';
export const routes = {
  dashboard: `${appPath}/dashboard`,
  eCommerce: {
    dashboard: `${appPath}/ecommerce`,
    products: `${appPath}/ecommerce/products`,
    createProduct: `${appPath}/ecommerce/products/create`,
    productDetails: (slug: string) => `${appPath}/ecommerce/products/${slug}`,
    ediProduct: (slug: string) => `${appPath}/ecommerce/products/${slug}/edit`,
    categories: `${appPath}/ecommerce/categories`,
    createCategory: `${appPath}/ecommerce/categories/create`,
    editCategory: (id: string) => `${appPath}/ecommerce/categories/${id}/edit`,
    orders: `${appPath}/ecommerce/orders`,
    createOrder: `${appPath}/ecommerce/orders/create`,
    orderDetails: (id: string) => `${appPath}/ecommerce/orders/${id}`,
    editOrder: (id: string) => `${appPath}/ecommerce/orders/${id}/edit`,
    reviews: `${appPath}/ecommerce/reviews`,
    shop: `${appPath}/ecommerce/shop`,
    cart: `${appPath}/ecommerce/cart`,
    checkout: `${appPath}/ecommerce/checkout`,
    trackingId: (id: string) => `/ecommerce/tracking/${id}`,
  },
  searchAndFilter: {
    realEstate: `${appPath}/search/real-estate`,
    nft: `${appPath}/search/nft`,
    flight: `${appPath}/search/flight`,
  },
  support: {
    dashboard: `${appPath}/support`,
    inbox: `${appPath}/support/inbox`,
    supportCategory: (category: string) => `${appPath}/support/inbox/${category}`,
    messageDetails: (id: string) => `${appPath}/support/inbox/${id}`,
    snippets: `${appPath}/support/snippets`,
    createSnippet: `${appPath}/support/snippets/create`,
    viewSnippet: (id: string) => `${appPath}/support/snippets/${id}`,
    editSnippet: (id: string) => `${appPath}/support/snippets/${id}/edit`,
    templates: `${appPath}/support/templates`,
    createTemplate: `${appPath}/support/templates/create`,
    viewTemplate: (id: string) => `${appPath}/support/templates/${id}`,
    editTemplate: (id: string) => `${appPath}/support/templates/${id}/edit`,
  },
  logistics: {
    dashboard: `${appPath}/logistics`,
    shipmentList: `${appPath}/logistics/shipments`,
    customerProfile: `${appPath}/logistics/customer-profile`,
    createShipment: `${appPath}/logistics/shipments/create`,
    editShipment: (id: string) => `${appPath}/logistics/shipments/${id}/edit`,
    shipmentDetails: (id: string) => `${appPath}/logistics/shipments/${id}`,
    tracking: (id: string) => `${appPath}/logistics/tracking/${id}`,
  },
  appointment: {
    dashboard: `${appPath}/appointment`,
    appointmentList: `${appPath}/appointment/list`,
  },
  executive: {
    dashboard: `${appPath}/executive`,
  },
  jobBoard: {
    dashboard: `${appPath}/job-board`,
    jobFeed: `${appPath}/job-board/feed`,
  },
  analytics: `${appPath}/analytics`,
  financial: {
    dashboard: `${appPath}/financial`,
  },
  file: {
    dashboard: `${appPath}/file`,
    manager: `${appPath}/file-manager`,
    upload: `${appPath}/file-manager/upload`,
    create: `${appPath}/file-manager/create`,
  },
  pos: {
    index: `${appPath}/point-of-sale`,
  },
  eventCalendar: `${appPath}/event-calendar`,
  rolesPermissions: `${appPath}/roles-permissions`,
  invoice: {
    home: `${appPath}/invoice`,
    create: `${appPath}/invoice/create`,
    details: (id: string) => `${appPath}/invoice/${id}`,
    edit: (id: string) => `${appPath}/invoice/${id}/edit`,
    builder: `${appPath}/invoice/builder`,
  },
  emailTemplates: `${appPath}/email-templates`,
  profile: {
    index: `/profile`,
    settings: `/profile/settings`
  },
  welcome: `${appPath}/welcome`,
  comingSoon: `${appPath}/coming-soon`,
  accessDenied: `${appPath}/access-denied`,
  notFound: `${appPath}/not-found`,
  maintenance: `${appPath}/maintenance`,
  auth: {
    login: `/auth/login`,
    register: `/auth/register`,
    forgotPassword: `/auth/forgot-password`,
    otp: `/auth/otp`,
  },
  login: `/auth/login`,
  self: `/self`
};

export const protectedRoutes: any[] = [];
