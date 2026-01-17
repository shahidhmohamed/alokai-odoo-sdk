<script setup lang="ts">
import { computed } from 'vue';
import { Product } from '~/graphql';
import { QueryName } from '~/server/queries';

const { $sdk } = useNuxtApp();
const route = useRoute();
const products = useState<Product[]>('category-products', () => []);

const categoryId = computed(() => Number(route.params.id));

const { data } = await useAsyncData('category-products', async () => {
  return await $sdk.odoo.query<any, any>(
    { queryName: QueryName.GetProductTemplateList },
    { pageSize: 12, filter: { categoryId: [categoryId.value] } }
  );
});

products.value = data.value?.products?.products || [];
</script>
<template>
    <div>
        <Breadcrumb class="self-start mb-10" />
        <div class="flex flex-row items-stretch ">
            <ClientOnly>
                <CategoryFilterSidebar class="mr-10" />
            </ClientOnly>

            <div class="flex flex-row flex-wrap justify-between">
                <ProductCard v-for="product in products" class="mb-4" :product="product" />
            </div>
        </div>
    </div>
</template>

<style lang="">
    
</style>
