import { Integration } from '@vue-storefront/middleware';
import { Queries } from './queries'
import { Mutations } from './mutations'

const odooIntegration: Integration = {
  location: '@erpgap/odoo-sdk-api-client/server',
  configuration: {
    odooGraphqlUrl: 'http://13.203.179.82:8069/graphql/vsf',
    queries: { ...Queries, ...Mutations }
  }
};

export default {
  integrations: {
    odoo: odooIntegration
  }
};
