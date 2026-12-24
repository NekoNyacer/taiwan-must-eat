<script lang="ts">
  import { categories, type CategoryId } from '../data/categories';

  interface Props {
    current: CategoryId;
    hidden: boolean;
    onCategory: (id: CategoryId) => void;
  }
  const { current, hidden, onCategory }: Props = $props();
</script>

<nav aria-label="Jump to" class={{ hidden }} inert={hidden}>
  {#each categories as category (category.id)}
    <button
      type="button"
      data-category={category.id}
      aria-current={category.id === current ? 'true' : undefined}
      onclick={() => onCategory(category.id)}
    >
      <span class="zh" lang="zh-Hant-TW">{'tabZh' in category ? category.tabZh : category.zh}</span>
      <span class="en">{category.tab}</span>
    </button>
  {/each}
</nav>

<style>
  nav {
    position: fixed;
    inset: auto 0 0;
    z-index: 10;
    display: flex;
    gap: 2px;
    height: var(--tabs-height);
    padding: 5px max(6px, env(safe-area-inset-right)) calc(5px + env(safe-area-inset-bottom))
      max(6px, env(safe-area-inset-left));
    background: var(--card);
    border-top: 1px solid #c3d6cb;
    transition: transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
    view-transition-name: tabs;
  }

  .hidden {
    transform: translateY(100%);
  }

  button {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: none;
    cursor: pointer;
    transition: background-color 140ms, color 140ms;
  }

  .zh {
    font-size: 19px;
    line-height: 1;
  }

  .en {
    font-size: 13px;
    font-weight: 500;
    font-stretch: 85%;
    line-height: 1;
    white-space: nowrap;
  }

  [aria-current] {
    background: var(--sign);
    color: var(--letter);
    box-shadow: inset 0 -3px 0 var(--side);
  }

  @media (prefers-reduced-motion: reduce) {
    nav,
    button {
      transition: none;
    }
  }
</style>
