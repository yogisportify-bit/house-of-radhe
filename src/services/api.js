import productsData from '../data/products.json';
import collectionsData from '../data/collections.json';

/**
 * Backend-ready API service layer.
 * Currently backed by local JSON; swap implementations with fetch() calls
 * to your Java Spring Boot + MySQL + JWT REST API when ready.
 */
export const api = {
  async getProducts(filters = {}) {
    let list = [...productsData];

    if (filters.category && filters.category !== 'all') {
      if (filters.category === 'mul-chanderi') {
        list = list.filter((p) => p.fabric.toLowerCase().includes('chanderi'));
      } else if (filters.category === 'pure-cotton') {
        list = list.filter((p) => p.fabric.toLowerCase().includes('cotton'));
      } else {
        list = list.filter((p) => p.category === filters.category);
      }
    }

    if (filters.fabric && filters.fabric !== 'all') {
      list = list.filter((p) => p.fabric === filters.fabric);
    }

    if (filters.size && filters.size !== 'all') {
      list = list.filter((p) => p.sizes.includes(filters.size));
    }

    if (filters.inStockOnly) {
      list = list.filter((p) => p.inStock);
    }

    if (filters.priceRange && filters.priceRange !== 'all') {
      if (filters.priceRange === 'under-1000') {
        list = list.filter((p) => p.price < 1000);
      } else if (filters.priceRange === '1000-1500') {
        list = list.filter((p) => p.price >= 1000 && p.price <= 1500);
      } else if (filters.priceRange === 'above-1500') {
        list = list.filter((p) => p.price > 1500);
      }
    }

    if (filters.search) {
      const q = filters.search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (filters.sort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (filters.sort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (filters.sort === 'newest') {
      list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    }

    return list;
  },

  async getProductBySlug(slug) {
    return productsData.find((p) => p.slug === slug) || null;
  },

  async getRelatedProducts(product, limit = 4) {
    if (!product) return [];
    const sameCat = productsData.filter(
      (p) => p.id !== product.id && p.category === product.category
    );
    const others = productsData.filter(
      (p) => p.id !== product.id && p.category !== product.category
    );
    return [...sameCat, ...others].slice(0, limit);
  },

  async getCollections() {
    return collectionsData.map((col) => {
      const count = productsData.filter((p) => {
        if (col.slug === 'mul-chanderi') return p.fabric.toLowerCase().includes('chanderi');
        if (col.slug === 'pure-cotton') return p.fabric.toLowerCase().includes('cotton');
        return p.category === col.slug;
      }).length;
      return { ...col, productCount: count };
    });
  },

  async getCollectionBySlug(slug) {
    const all = await this.getCollections();
    return all.find((c) => c.slug === slug) || null;
  }
};
