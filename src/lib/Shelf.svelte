<script lang="ts">
  import type { Category } from '../data/categories';
  import type { Food } from '../data/foods';
  import FoodCard from './FoodCard.svelte';

  interface Props {
    category: Category;
    foods: Food[];
    total: number;
    onShowAll: () => void;
  }
  const { category, foods, total, onShowAll }: Props = $props();
  const hiddenCount = $derived(total - foods.length);
</script>

<section id={category.id} data-category={category.id} aria-labelledby="{category.id}-title">
  <div class="head">
    <h2 id="{category.id}-title">
      <span class="zh" lang="zh-Hant-TW">{category.zh}</span>
      {category.en}
    </h2>
    {#if hiddenCount}
      <button type="button" onclick={onShowAll}>Show {hiddenCount} braver</button>
    {:else}
      <span class="count">{total} {category.id === 'restaurants' ? 'places' : 'dishes'}</span>
    {/if}
  </div>

  {#if foods.length}
    <ul>
      {#each foods as food (food.id)}
        <li><FoodCard {food} /></li>
      {/each}
    </ul>
  {:else}
    <p>Nothing here at this level. Go one step braver to see more.</p>
  {/if}
</section>

<style>
  section {
    padding-top: 30px;
    scroll-margin-top: env(safe-area-inset-top);
  }

  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    padding: 0 var(--edge);
  }

  h2 {
    font-size: 27px;
    font-weight: 800;
    font-stretch: 75%;
    line-height: 1.1;
    color: var(--bottle);
  }

  h2 .zh {
    margin-right: 4px;
    font-size: 30px;
    -webkit-text-stroke: 0.03em currentColor;
  }

  .count,
  button {
    flex: none;
    font-size: 15px;
    color: var(--ink-soft);
  }

  button {
    margin: -12px 0;
    padding: 12px 0;
    border: 0;
    background: none;
    color: var(--bottle);
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
  }

  ul {
    display: flex;
    align-items: start;
    gap: 12px;
    /* Room for the dish signs, which stick out above their cards. */
    padding: 24px var(--edge) 10px;
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scroll-snap-type: x mandatory;
    scroll-padding-inline: var(--edge);
    scrollbar-width: none;
  }

  ul::-webkit-scrollbar {
    display: none;
  }

  li {
    flex: none;
    width: min(82vw, 340px);
    scroll-snap-align: start;
  }

  p {
    padding: 16px var(--edge) 10px;
  }
</style>
