// Public entry of the views layer: one function per page.
module.exports = {
  landing: require('./landing/LandingPage'),
  dashboard: require('./dashboard/DashboardPage'),
  publicInvoice: require('./client-invoice/InvoicePage'),
  notFound: require('./NotFoundPage'),
};
