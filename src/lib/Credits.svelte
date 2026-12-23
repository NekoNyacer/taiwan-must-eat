<script lang="ts">
  import { foods } from '../data/foods';
  import { photoCredits } from '../data/photos';

  const credited = foods.filter((food) => photoCredits[food.id]);
</script>

<footer>
  <p>
    Recommendations and challenge levels are one person’s opinion. Ingredients differ from stall to
    stall, so ask before you eat if you have an allergy.
  </p>
  {#if credited.length}
    <details>
      <summary>Photo credits</summary>
      <p>The photos come from Wikimedia Commons. They have been cropped and resized.</p>
      <ul>
        {#each credited as food (food.id)}
          {@const credit = photoCredits[food.id]}
          <li>
            {food.en}: <a href={credit.source}>{credit.title}</a> by {credit.author},
            {#if credit.licenseUrl}<a href={credit.licenseUrl}>{credit.license}</a
              >{:else}{credit.license}{/if}
          </li>
        {/each}
      </ul>
    </details>
  {/if}
</footer>

<style>
  footer {
    max-width: 40em;
    padding: 36px var(--edge) calc(var(--tabs-height) + 28px);
    font-size: 15px;
    color: var(--ink-soft);
  }

  summary {
    padding: 14px 0;
    font-weight: 600;
    cursor: pointer;
  }

  li {
    margin-top: 8px;
    overflow-wrap: anywhere;
  }
</style>
