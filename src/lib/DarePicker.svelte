<script lang="ts">
  import { dareNames, levels, type Level } from '../data/levels';

  interface Props {
    value: Level;
    shown: number;
    total: number;
    onChange: (level: Level) => void;
  }
  const { value, shown, total, onChange }: Props = $props();
</script>

<fieldset>
  <legend>How far will you go?</legend>
  <div class="steps">
    {#each levels as level (level)}
      <label class={{ on: level <= value }} data-dare={level} style:--level={level}>
        <input
          type="radio"
          name="dare"
          class="visually-hidden"
          value={level}
          checked={level === value}
          onchange={() => onChange(level)}
        />
        <span class="bar"></span>
        <span class="name">{dareNames[level]}</span>
      </label>
    {/each}
  </div>
  <p aria-live="polite">
    {#if shown === total}
      Showing everything, all {total} dishes.
    {:else}
      Showing {shown} of {total} dishes, up to “{dareNames[value]}”.
    {/if}
  </p>
</fieldset>

<style>
  fieldset {
    max-width: 460px;
    padding: 16px 16px 14px;
    border-radius: 10px;
    background: var(--card);
  }

  legend {
    float: left;
    padding: 0;
    font-size: 21px;
    font-weight: 700;
    line-height: 1.2;
    color: var(--bottle);
  }

  .steps {
    clear: both;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 4px;
    align-items: end;
  }

  label {
    display: flex;
    flex-direction: column;
    justify-content: end;
    gap: 6px;
    min-height: 84px;
    cursor: pointer;
    text-align: center;
  }

  .bar {
    height: calc(8px + var(--level) * 9px);
    border-radius: 3px;
    background: #d5e2da;
    transition: background-color 160ms;
  }

  .on .bar {
    background: var(--dare);
  }

  .name {
    font-size: 15px;
    font-stretch: 85%;
    line-height: 1.2;
    color: var(--ink-soft);
  }

  label:has(:checked) .name {
    font-weight: 700;
    color: var(--ink);
  }

  label:has(:focus-visible) {
    outline: 3px solid var(--bottle);
    outline-offset: 3px;
    border-radius: 4px;
  }

  p {
    margin-top: 10px;
    font-size: 15px;
    color: var(--ink-soft);
  }
</style>
