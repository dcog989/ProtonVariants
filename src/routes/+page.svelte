<script lang="ts">
import { formatDate } from "#lib/format.js";
import Tooltip from "#lib/Tooltip.svelte";
import { resolve } from "$app/paths";

let { data } = $props();

const variantOf = (id: string) => data.variants.find((x) => x.id === id);

const releaseInfo = (id: string) => {
  const v = variantOf(id);
  return { release: v?.release, releaseDate: v?.releaseDate };
};

function initialSelected() {
  return new Set(data.registry.map((r) => r.id));
}

let selected = $state(initialSelected());

const allSelected = $derived(data.registry.length > 0 && data.registry.every((r) => selected.has(r.id)));
const selectedIds = $derived([...selected]);

function toggleAll() {
  selected = allSelected ? new Set() : initialSelected();
}
const compareHref = $derived(
  selectedIds.length ? `${resolve("compare")}?ids=${selectedIds.join(",")}` : resolve("compare"),
);
</script>

<svelte:head><title>Proton Variants</title></svelte:head>

<p class="mb-4 text-sm text-neutral-600 dark:text-neutral-400">
  Compare different variants of <em>Proton</em>, the compatibility layer for Valve Software's <em>Steam</em> gaming
  platform, which enables Windows games to run on Linux.
</p>

<div class="mb-4 flex items-center justify-between gap-4">
  <p class="text-sm text-neutral-600 dark:text-neutral-400">
    Click a card to view its details, or select cards to compare them…
  </p>
  <button
    type="button"
    onclick={toggleAll}
    class="rounded border border-neutral-300 px-2 py-1 text-xs text-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
  >
    {allSelected ? "Select none" : "Select all"}
  </button>
</div>

<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
  {#each data.registry as ref (ref.id)}
    {const v = $derived(data.variants.find((x) => x.id === ref.id))}
    <div
      class="relative flex items-start gap-3 rounded-lg border border-neutral-200 bg-neutral-100 p-4 transition hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600"
    >
      <div class="min-w-0 flex-1">
        <a href={resolve("/variant/[id]", { id: ref.id })} class="absolute inset-0" aria-label={ref.displayName}>
          <span class="sr-only">{ref.displayName}</span>
        </a>
        <h3 class="text-base font-semibold">
          <Tooltip text={ref.description}>
            <span
              class="cursor-help text-neutral-900 underline decoration-dotted underline-offset-2 dark:text-neutral-100"
            >
              {ref.displayName}
            </span>
          </Tooltip>
        </h3>
        {#if variantOf(ref.id)}
          {const vInfo = $derived(releaseInfo(ref.id))}
          {#if vInfo.release}
            <p class="mt-1 text-xs text-neutral-400">{vInfo.release}</p>
            {#if vInfo.releaseDate}
              <p class="text-xs text-neutral-500">{formatDate(vInfo.releaseDate)}</p>
            {/if}
          {/if}
        {/if}
        <p class="mt-1 text-xs text-neutral-500">{v ? `${v.options.length} env vars` : "pending scrape"}</p>
        <a
          href={ref.repoUrl}
          target="_blank"
          rel="noreferrer"
          class="relative z-10 mt-2 block truncate text-xs text-sky-400 hover:underline"
        >
          {ref.repoUrl}
        </a>
      </div>
      <input
        type="checkbox"
        checked={selected.has(ref.id)}
        onchange={(e) => {
          const next = new Set(selected);
          if (e.currentTarget.checked) next.add(ref.id);
          else next.delete(ref.id);
          selected = next;
        }}
        class="relative z-10 mt-1"
        aria-label={`Select ${ref.displayName}`}
      >
    </div>
  {/each}
</div>

<div class="mt-6">
  <a
    href={compareHref}
    class="inline-block rounded bg-neutral-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-600"
  >
    Compare {selectedIds.length} selected
  </a>
</div>
