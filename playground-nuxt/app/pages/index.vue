<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { Category, Product } from '~/graphql';
import { QueryName } from '~/server/queries';

const { $sdk } = useNuxtApp();
const user = useState('user', () => null);
const products = ref<Product[]>([]);
const categories = ref<Category[]>([]);

onMounted(async () => {
  try {
    const userResponse = await $sdk.odoo.query<any, any>(
      { queryName: QueryName.LoadUserQuery },
      {}
    );

    if (!userResponse?.partner) {
      await navigateTo('/login');
      return;
    }

    user.value = userResponse.partner;
  } catch (error) {
    await navigateTo('/login');
    return;
  }

  // Product templates
  const productsResponse = await $sdk.odoo.query<any, any>(
    { queryName: QueryName.GetProductTemplateList },
    {}
  );
  products.value = productsResponse?.products?.products || [];

  // Categories
  const categoriesResponse = await $sdk.odoo.query<any, any>(
    { queryName: QueryName.GetCategories },
    {}
  );
  categories.value = categoriesResponse?.categories?.categories || [];
});
</script>

<template>
  <div>
    <MainBanner />
    <div class="max-w-[1336px] mx-auto px-4 lg:px-6">
      <section class="py-8">
        <h2 class="text-xl font-semibold mb-4">Categories</h2>
        <div class="flex flex-wrap gap-3">
          <NuxtLink v-for="category in categories" :key="category.id" :to="`/category/${category.id}`"
            class="px-3 py-1.5 border border-neutral-200 rounded-md hover:bg-neutral-100">
            {{ category.name }}
          </NuxtLink>
        </div>
      </section>
      <section class="py-8">
        <h2 class="text-xl font-semibold mb-4">Products</h2>
        <div class="flex flex-wrap gap-4">
          <ProductCard v-for="product in products" :key="product.id" :product="product" />
        </div>
      </section>
    </div>
  </div>
</template>
