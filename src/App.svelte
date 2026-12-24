<script lang="ts">
  import { flushSync } from 'svelte';
  import { categories, type CategoryId } from './data/categories';
  import { foods } from './data/foods';
  import type { Level } from './data/levels';
  import Credits from './lib/Credits.svelte';
  import Hero from './lib/Hero.svelte';
  import Shelf from './lib/Shelf.svelte';
  import TabBar from './lib/TabBar.svelte';

  let maxDare = $state<Level>(5);
  let current = $state<CategoryId>(categories[0].id);
  let heroVisible = $state(true);

  const shelves = $derived(
    categories.map((category) => {
      const all = foods.filter((food) => food.category === category.id);
      return { category, total: all.length, foods: all.filter((food) => food.dare <= maxDare) };
    }),
  );
  const shown = $derived(shelves.reduce((sum, shelf) => sum + shelf.foods.length, 0));

  function setMaxDare(level: Level) {
    const update = () => flushSync(() => (maxDare = level));
    if (document.startViewTransition) document.startViewTransition(update);
    else update();
  }

  function goTo(id: CategoryId) {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }

  /** Marks the shelf that crosses the upper middle of the screen as the current one. */
  function trackShelves(main: HTMLElement) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) current = entry.target.id as CategoryId;
        }
      },
      { rootMargin: '-35% 0px -64% 0px' },
    );
    for (const section of main.querySelectorAll('section')) observer.observe(section);
    return () => observer.disconnect();
  }
</script>

<Hero
  {maxDare}
  {shown}
  total={foods.length}
  places={foods.filter((food) => food.category === 'restaurants').length}
  onDare={setMaxDare}
  onCategory={goTo}
  onVisible={(visible) => (heroVisible = visible)}
/>

<main {@attach trackShelves}>
  {#each shelves as shelf (shelf.category.id)}
    <Shelf {...shelf} onShowAll={() => setMaxDare(5)} />
  {/each}
</main>

<Credits />

<TabBar {current} hidden={heroVisible} onCategory={goTo} />
