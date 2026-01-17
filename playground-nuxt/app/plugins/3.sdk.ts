import { initSDK, buildModule } from '@vue-storefront/sdk'
import { OdooModule, OdooModuleType } from '../../../packages/sdk/src'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  const sdkConfig = {
    odoo: buildModule<OdooModuleType>(OdooModule, {
      apiUrl: `${config.public.middlewareUrl}api/odoo/`,
      // IMPORTANT: use $fetch (Nitro/ofetch), NOT useFetch composable
      ofetch: $fetch,
    }),
  }

  // IMPORTANT: create SDK instance here (not a function factory)
  const sdk = initSDK<typeof sdkConfig>(sdkConfig)

  return {
    provide: {
      sdk,
    },
  }
})
