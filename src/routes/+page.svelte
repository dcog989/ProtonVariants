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
let search = $state("");
let searchInput = $state<HTMLInputElement | undefined>();

function clearSearch() {
  search = "";
  searchInput?.focus();
}

const searching = $derived(search.trim().length > 0);

const allOptions = $derived.by(() => {
  const byName = new Map<string, { name: string; description: string; variantIds: string[] }>();
  for (const v of data.variants) {
    for (const o of v.options) {
      const existing = byName.get(o.name);
      if (existing) {
        existing.variantIds.push(v.id);
      } else {
        byName.set(o.name, { name: o.name, description: o.description, variantIds: [v.id] });
      }
    }
  }
  return [...byName.values()];
});

const searchResults = $derived.by(() => {
  const q = search.trim().toLowerCase();
  if (!q) return [];
  return allOptions
    .filter((o) => o.name.toLowerCase().includes(q) || o.description.toLowerCase().includes(q))
    .sort((a, b) => a.name.localeCompare(b.name));
});

const displayNameOf = (id: string) => data.registry.find((r) => r.id === id)?.displayName ?? id;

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

<div class="relative mb-4 max-w-md">
  <input
    type="search"
    bind:value={search}
    bind:this={searchInput}
    placeholder="Search variables and descriptions…"
    aria-label="Search environment variables across all variants"
    class="w-full rounded border border-neutral-300 bg-white px-3 py-1.5 pr-8 text-sm outline-none focus:border-sky-500 dark:border-neutral-700 dark:bg-neutral-900 [&::-webkit-search-cancel-button]:appearance-none"
  >
  {#if search}
    <button
      type="button"
      onclick={clearSearch}
      aria-label="Clear search"
      title="Clear search"
      class="absolute right-1 top-1/2 -translate-y-1/2 rounded p-1 text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 hover:text-neutral-700 dark:text-neutral-500 dark:hover:text-neutral-300"
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="size-4" aria-hidden="true">
        <path
          d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.75.75 0 1 1 1.06 1.06L9.06 8l3.22 3.22a.75.75 0 1 1-1.06 1.06L8 9.06l-3.22 3.22a.75.75 0 0 1-1.06-1.06L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z"
        />
      </svg>
    </button>
  {/if}
</div>

{#if searching}
  <p class="mb-4 text-sm text-neutral-600 dark:text-neutral-400">
    {searchResults.length} matching environment variables.
  </p>
  {#if searchResults.length === 0}
    <p class="text-sm text-neutral-500">No matching environment variables.</p>
  {:else}
    <div class="overflow-x-auto">
      <table class="w-full border-collapse text-sm">
        <thead>
          <tr
            class="border-b border-neutral-200 text-left text-neutral-500 dark:border-neutral-800 dark:text-neutral-400"
          >
            <th class="py-2 pr-4 font-medium">Variable</th>
            <th class="py-2 pr-4 font-medium">Description</th>
            <th class="py-2 font-medium">Variants</th>
          </tr>
        </thead>
        <tbody>
          {#each searchResults as o (o.name)}
            <tr class="border-b border-neutral-200 align-top dark:border-neutral-900">
              <td class="py-2 pr-4 font-mono text-sky-600 dark:text-sky-300">{o.name}</td>
              <td class="py-2 pr-4 text-neutral-700 [overflow-wrap:anywhere] dark:text-neutral-300">{o.description}</td>
              <td class="py-2">
                <div class="flex flex-wrap gap-x-2 gap-y-1 text-neutral-600 dark:text-neutral-400">
                  {#each o.variantIds as id (id)}
                    <a
                      href={`${resolve("/variant/[id]", { id })}#${o.name}`}
                      class="whitespace-nowrap text-sky-500 hover:underline"
                      >{displayNameOf(id)}</a
                    >
                  {/each}
                </div>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}
{:else}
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
{/if}

{#if !searching}
  <div class="mt-6">
    <a
      href={compareHref}
      class="inline-block rounded bg-neutral-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-600"
    >
      Compare {selectedIds.length} selected
    </a>
  </div>
{/if}
