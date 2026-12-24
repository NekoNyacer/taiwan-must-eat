<script lang="ts">
  import { foods, type Food } from '../data/foods';
  import { dareNames, levels } from '../data/levels';
  import { photoUrl } from '../data/photos';
  import MapPin from './MapPin.svelte';
  import { mapsSearchUrl } from './maps';

  const { food }: { food: Food } = $props();
  const stand = $derived(foods.find((other) => other.id === food.photoOf));
  const ownPhoto = $derived(photoUrl(food.id));
  const photo = $derived(ownPhoto ?? (stand && photoUrl(stand.id)));
</script>

<article aria-labelledby="{food.id}-name">
  <div class="photo">
    {#if photo}
      <img
        src={photo}
        class:full-photo={ownPhoto ? food.showFullPhoto : stand?.showFullPhoto}
        alt={(!ownPhoto && stand?.en) || food.en}
        width="900"
        height="720"
        loading="lazy"
        decoding="async"
      />
    {/if}
    {#if food.tag}<p class="tag">{food.tag}</p>{/if}
  </div>
  <p class={['sign zh', food.zh.length > 5 && 'long']} lang="zh-Hant-TW">{food.zh}</p>

  <div class="body">
    <h3 id="{food.id}-name">{food.en}</h3>
    <p class="pinyin" lang="zh-Latn-pinyin">{food.pinyin}</p>

    <dl>
      <dt>Recommended</dt>
      <dd>
        <span class="pearls" role="img" aria-label="{food.recommend} out of 5">
          {#each levels as level (level)}<i class={{ on: level <= food.recommend }}></i>{/each}
        </span>
      </dd>
      <dt>Challenge</dt>
      <dd data-dare={food.dare}>
        <span class="bars" role="img" aria-label="{food.dare} out of 5">
          {#each levels as level (level)}<i class={{ on: level <= food.dare }} style:--level={level}></i>{/each}
        </span>
        {dareNames[food.dare]}
      </dd>
    </dl>

    <a class="find" href={mapsSearchUrl(food.mapQuery ?? food.zh)} target="_blank" rel="noopener">
      <MapPin />
      Find on Google Maps
    </a>

    <p class="what">{food.what}</p>
    {#if photo && !ownPhoto}<p class="stand-in">The photo shows the dish at another shop.</p>{/if}
  </div>

  {#if food.note || food.shops}
    <aside>
      <h4>My note</h4>
      {#if food.note}<p>{food.note}</p>{/if}
      {#if food.shops}
        <ul>
          {#each food.shops as shop (shop.zh)}
            <li>
              <a href={mapsSearchUrl(shop.zh)} target="_blank" rel="noopener">
                <MapPin />
                <span class="zh" lang="zh-Hant-TW">{shop.zh}</span>
                {shop.en ?? ''}
              </a>
            </li>
          {/each}
        </ul>
      {/if}
    </aside>
  {/if}
</article>

<style>
  article {
    position: relative;
    border-radius: 10px;
    background: var(--card);
  }

  .photo {
    position: relative;
    aspect-ratio: 5 / 4;
    overflow: hidden;
    border-radius: 10px 10px 0 0;
    /* Without a photo, the sign hangs on the same tiled wall as at the top of the page. */
    background: var(--tiles);
  }

  .tag {
    position: absolute;
    left: 10px;
    bottom: 10px;
    padding: 4px 9px 5px;
    border-radius: 4px;
    background: var(--card);
    color: var(--bottle);
    font-size: 15px;
    font-weight: 700;
    line-height: 1.2;
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  img.full-photo {
    object-fit: contain;
    background: #fff;
  }

  .sign {
    position: absolute;
    top: -12px;
    right: 14px;
    padding: 12px 8px 10px;
    border-radius: 4px;
    background: var(--sign);
    color: var(--letter);
    box-shadow: 4px 3px 0 var(--side);
    writing-mode: vertical-rl;
    font-size: 38px;
    line-height: 1;
    letter-spacing: 0.04em;
    -webkit-text-stroke: var(--stroke, 0.035em) currentColor;
  }

  .sign.long {
    font-size: 33px;
  }

  .body {
    padding: 14px 16px 16px;
  }

  h3 {
    font-size: 27px;
    font-weight: 800;
    font-stretch: 75%;
    line-height: 1.08;
    color: var(--bottle);
    text-wrap: balance;
  }

  .pinyin {
    margin-top: 3px;
    font-size: 20px;
    line-height: 1.3;
  }

  dl {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 5px 14px;
    align-items: center;
    margin: 12px 0 14px;
    font-size: 16px;
    line-height: 1.3;
  }

  dt {
    color: var(--ink-soft);
  }

  dd {
    display: flex;
    align-items: center;
    gap: 9px;
    margin: 0;
    font-weight: 600;
  }

  .pearls,
  .bars {
    display: flex;
    gap: 4px;
  }

  .pearls i {
    width: 15px;
    height: 15px;
    border: 1.5px solid #b9a79f;
    border-radius: 50%;
  }

  .pearls .on {
    border: 0;
    background: radial-gradient(circle at 34% 30%, #a57a63 0 9%, var(--pearl) 26%);
  }

  .bars {
    align-items: end;
  }

  .bars i {
    width: 15px;
    height: calc(3px + var(--level) * 3px);
    border-radius: 1.5px;
    background: #d5e2da;
  }

  .bars .on {
    background: var(--dare);
  }

  .find {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 50px;
    border-radius: 8px;
    background: var(--bottle);
    color: #fff;
    font-size: 18px;
    font-weight: 700;
    text-decoration: none;
    transition: background-color 120ms, transform 120ms ease-out;
  }

  .find:active {
    background: #08291f;
    transform: scale(0.98);
  }

  .what {
    margin-top: 13px;
  }

  .stand-in {
    margin-top: 6px;
    font-size: 15px;
    color: var(--ink-soft);
  }

  /* The pink paper slip you tick your order on in small restaurants. */
  aside {
    margin: 0 8px 8px;
    padding: 10px 12px 12px;
    border-radius: 3px;
    border-top: 2px dashed var(--slip-line);
    background: var(--slip);
    color: #4a1720;
    font-size: 16px;
    line-height: 1.42;
    /* Keeps a Chinese name on one line, so it can be shown to a stall owner. */
    word-break: keep-all;
  }

  h4 {
    margin: 0 0 2px;
    font-size: 16px;
    font-weight: 700;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 10px;
  }

  li a {
    display: flex;
    align-items: center;
    gap: 5px;
    min-height: 44px;
    padding: 4px 12px 4px 9px;
    border-radius: 6px;
    background: #fff;
    font-weight: 600;
    text-decoration: none;
  }

  li a:active {
    background: #ffeef0;
  }

  @media (prefers-reduced-motion: reduce) {
    .find {
      transition: none;
    }
  }
</style>
