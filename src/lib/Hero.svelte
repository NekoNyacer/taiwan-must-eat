<script lang="ts">
  import { categories, type CategoryId } from '../data/categories';
  import type { Level } from '../data/levels';
  import DarePicker from './DarePicker.svelte';

  interface Props {
    maxDare: Level;
    shown: number;
    /** Every card on the page. */
    total: number;
    /** How many of those cards are restaurants. */
    places: number;
    onDare: (level: Level) => void;
    onCategory: (id: CategoryId) => void;
    onVisible: (visible: boolean) => void;
  }
  const { maxDare, shown, total, places, onDare, onCategory, onVisible }: Props = $props();

  /** How far each sign hangs down, so the row reads as a street and not a menu bar. */
  const drops = [14, 52, 26, 66, 8, 40, 20];

  function watchSigns(nav: HTMLElement) {
    const observer = new IntersectionObserver(([entry]) => onVisible(entry.isIntersecting));
    observer.observe(nav);
    return () => observer.disconnect();
  }
</script>

<header>
  <nav aria-label="Kinds of food" {@attach watchSigns}>
    {#each categories as category, i (category.id)}
      <button
        type="button"
        data-category={category.id}
        style:--drop="{drops[i % drops.length]}px"
        style:--order={i}
        onclick={() => onCategory(category.id)}
      >
        <span class="zh" lang="zh-Hant-TW">{category.zh}</span>
        <span class="en">{category.en}</span>
      </button>
    {/each}
  </nav>

  <h1>
    <span class="zh" lang="zh-Hant-TW">台灣必吃</span>
    <span class="en">Taiwan must-eat</span>
  </h1>
  <p class="intro">
    {total - places} dishes from the street, the night market and the breakfast shop, plus {places} restaurants.
    See what it is, learn how to say it, then find it near you.
  </p>

  <DarePicker value={maxDare} {shown} {total} onChange={onDare} />
</header>

<style>
  header {
    padding: 0 var(--edge) 28px;
    background: var(--tiles);
  }

  nav {
    display: flex;
    gap: clamp(2px, 1.3vw, 7px);
    max-width: 460px;
    align-items: start;
  }

  button {
    position: relative;
    /* Sized by its own words, so “Breakfast” fits on a narrow phone. */
    flex: 1 1 auto;
    min-width: min-content;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    margin: calc(var(--drop) + env(safe-area-inset-top)) 3px 0 0;
    padding: 14px 2px 9px;
    border: 0;
    border-radius: 4px;
    background: var(--sign);
    color: var(--letter);
    box-shadow: 4px 3px 0 var(--side);
    cursor: pointer;
    transition: transform 120ms ease-out;
    animation: light-up 520ms calc(var(--order) * 90ms + 150ms) steps(1) backwards;
  }

  /* The bracket that holds the sign. */
  button::before {
    content: '';
    position: absolute;
    bottom: 100%;
    left: calc(50% - 9px);
    width: 18px;
    height: calc(var(--drop) + env(safe-area-inset-top));
    border-inline: 3px solid #7d958a;
  }

  button:active {
    transform: translateY(3px);
  }

  button .zh {
    writing-mode: vertical-rl;
    font-size: clamp(30px, 9.2vw, 38px);
    line-height: 1;
    letter-spacing: 0.06em;
    -webkit-text-stroke: var(--stroke, 0.035em) currentColor;
  }

  button .en {
    font-size: clamp(11.5px, 3.4vw, 13px);
    font-weight: 600;
    font-stretch: 75%;
    line-height: 1.05;
    text-align: center;
  }

  @keyframes light-up {
    0% { filter: brightness(0.35) saturate(0.6); }
    30% { filter: brightness(1.1); }
    45% { filter: brightness(0.45) saturate(0.6); }
    70% { filter: none; }
  }

  h1 {
    display: flex;
    flex-direction: column;
    margin-top: 34px;
    color: var(--bottle);
    line-height: 1;
  }

  h1 .zh {
    font-size: clamp(60px, 19vw, 84px);
    letter-spacing: 0.02em;
    margin-left: -0.05em;
    -webkit-text-stroke: 0.008em currentColor;
  }

  h1 .en {
    margin-top: 8px;
    font-size: 33px;
    font-weight: 800;
    font-stretch: 75%;
  }

  .intro {
    max-width: 34em;
    margin: 12px 0 26px;
  }

  @media (prefers-reduced-motion: reduce) {
    button {
      animation: none;
      transition: none;
    }
  }
</style>
