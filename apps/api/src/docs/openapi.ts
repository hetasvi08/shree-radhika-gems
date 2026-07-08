export const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Shree Radhika Gems API',
    version: '1.0.0',
    description: 'Enterprise MERN API for gemstone commerce, wholesale, authentication, and content management.'
  },
  servers: [{ url: '/api/v1' }],
  paths: {
    '/health': {
      get: {
        summary: 'Health check',
        responses: {
          200: { description: 'API is healthy' }
        }
      }
    },
    '/auth/login': { post: { summary: 'Login' } },
    '/auth/register': { post: { summary: 'Register' } },
    '/catalog/products': { get: { summary: 'List products' }, post: { summary: 'Create product' } },
    '/catalog/categories': { get: { summary: 'List categories' }, post: { summary: 'Create category' } },
    '/catalog/certificates': { get: { summary: 'List certificates' }, post: { summary: 'Create certificate' } },
    '/commerce/orders': { get: { summary: 'List orders' }, post: { summary: 'Create order' } },
    '/content/blogs': { get: { summary: 'List blogs' }, post: { summary: 'Create blog' } },
    '/content/appointments': { get: { summary: 'List appointments' }, post: { summary: 'Create appointment' } },
    '/wholesale/rfqs': { get: { summary: 'List RFQs' }, post: { summary: 'Create RFQ' } }
  }
} as const;
