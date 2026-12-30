<script lang="ts">
import Tooltip from "#lib/Tooltip.svelte";
import { browser } from "$app/env";
import { replaceState } from "$app/navigation";
import { resolve } from "$app/paths";
import { page } from "$app/state";

let { data } = $props();

let query = $state("");
let queryInput = $state<HTMLInputElement | undefined>();
let differencesOnly = $state(false);
let selectedIds = $state<string[] | null>(null);
let hydrated = $state(false);

function clearQuery() {
  query = "";
  queryInput?.focus();
}

if (browser) {
  $effect(() => {
    if (hydrated) return;
    const params = page.url.searchParams;
    query = params.get("q") ?? "";
    differencesOnly = params.get("diff") === "1";
    selectedIds = params.get("ids")?.split(",").filter(Boolean) ?? null;
    hydrated = true;
  });

  $effect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams();
    if (selectedIds !== null) params.set("ids", selectedIds.join(","));
    if (query) params.set("q", query);
    if (differencesOnly) params.set("diff", "1");
    const search = params.toString();
    const url = `${window.location.pathname}${search ? `?${search}` : ""}${window.location.hash}`;
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== url) {
      replaceState(url, page.state);
    }
  });
}

const visibleVariants = $derived.by(() => {
  const ids = selectedIds;
  if (!ids) return data.variants;
  return data.variants.filter((v) => ids.includes(v.id));
});

const selectedVariantIds = $derived(new Set(visibleVariants.map((v) => v.id)));

function toggleVariant(id: string, checked: boolean) {
  const current = selectedIds ?? data.variants.map((v) => v.id);
  selectedIds = checked ? [...new Set([...current, id])] : current.filter((selected) => selected !== id);
}

const variantById = $derived(new Map(visibleVariants.map((v) => [v.id, v])));
const displayName = (id: string) => data.registry.find((r) => r.id === id)?.displayName ?? id;

const visibleNames = $derived(new Set(visibleVariants.flatMap((v) => v.options.map((o) => o.name))));

function optionFor(variantId: string, name: string) {
  return variantById.get(variantId)?.options.find((o) => o.name === name);
}

function isDifferentAcrossVariants(name: string): boolean {
  const [firstId, ...restIds] = visibleVariants.map((v) => v.id);
  if (firstId === undefined) return false;
  const first = optionFor(firstId, name);
  return restIds.some((id) => {
    const opt = optionFor(id, name);
    if (!first || !opt) return first !== opt;
    return opt.type !== first.type || opt.description !== first.description;
  });
}

function matchesFilters(name: string): boolean {
  if (!visibleNames.has(name)) return false;
  if (query && !name.toLowerCase().includes(query.toLowerCase())) return false;
  if (differencesOnly && !isDifferentAcrossVariants(name)) return false;
  return true;
}

const filteredNames = $derived(data.allNames.filter(matchesFilters));
</script>

<svelte:head><title>Compare — Proton Variants</title></svelte:head>

<nav class="mb-4 text-2xl text-neutral-500 dark:text-neutral-400">
  <a href={resolve("/")} class="text-sky-400 hover:underline">All variants</a>
  <span class="px-2">→</span>
  <span class="font-bold text-neutral-900 dark:text-neutral-100">Compare</span>
</nav>

<fieldset class="mb-4">
  <legend class="mb-2 text-sm font-medium text-neutral-700 dark:text-neutral-300">Variants</legend>
  <div class="flex flex-wrap gap-x-4 gap-y-2">
    {#each data.registry as ref (ref.id)}
      <label class="flex items-center gap-1.5 text-sm text-neutral-700 dark:text-neutral-300">
        <input
          type="checkbox"
          checked={selectedVariantIds.has(ref.id)}
          onchange={(e) => toggleVariant(ref.id, e.currentTarget.checked)}
        >
        {ref.displayName}
      </label>
    {/each}
  </div>
</fieldset>

<div class="mb-4 flex flex-wrap items-center gap-4">
  <div class="relative w-72">
    <input
      type="search"
      bind:value={query}
      bind:this={queryInput}
      placeholder="Filter by variable name…"
      aria-label="Filter variables by name"
      class="w-full rounded border border-neutral-300 bg-white px-3 py-1.5 pr-8 text-sm outline-none focus:border-sky-500 dark:border-neutral-700 dark:bg-neutral-900 [&::-webkit-search-cancel-button]:appearance-none"
    >
    {#if query}
      <button
        type="button"
        onclick={clearQuery}
        aria-label="Clear filter"
        title="Clear filter"
        class="absolute right-1 top-1/2 -translate-y-1/2 rounded p-1 text-neutral-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 hover:text-neutral-700 dark:text-neutral-500 dark:hover:text-neutral-300"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          fill="currentColor"
          class="size-4"
          aria-hidden="true"
        >
          <path
            d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.75.75 0 1 1 1.06 1.06L9.06 8l3.22 3.22a.75.75 0 1 1-1.06 1.06L8 9.06l-3.22 3.22a.75.75 0 0 1-1.06-1.06L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z"
          />
        </svg>
      </button>
    {/if}
  </div>
  <div class="flex items-center gap-1.5">
    <label class="flex items-center gap-1.5 text-sm text-neutral-700 dark:text-neutral-300">
      <input type="checkbox" bind:checked={differencesOnly}>
      differences only
    </label>
    <Tooltip text="Show only variables that differ across the selected variants." label="About differences only">
      <span
        class="inline-flex cursor-help text-neutral-400 hover:text-sky-500 dark:text-neutral-600 dark:hover:text-sky-400"
        aria-hidden="true"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 16"
          fill="currentColor"
          class="size-4"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM7.25 5.25a.75.75 0 0 0 1.5 0 .75.75 0 0 0-1.5 0ZM8 7a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 8 7Z"
            clip-rule="evenodd"
          />
        </svg>
      </span>
    </Tooltip>
  </div>
  <p class="text-sm text-neutral-600 dark:text-neutral-400">{filteredNames.length} environment variables listed</p>
</div>

<p class="mb-4 text-sm text-neutral-600 dark:text-neutral-400">
  <span class="text-amber-600 dark:text-amber-400">Amber highlights</span>
  indicate a unique env var for that Proton variant.
</p>

<div class="overflow-x-auto">
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="border-b border-neutral-200 text-left text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
        <th class="py-2 pr-4 font-medium">Env Var</th>
        {#each visibleVariants as v (v.id)}
          <th class="py-2 pr-4 font-medium">{displayName(v.id)}</th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each filteredNames as name (name)}
        {const unique = $derived(data.uniqueNames.includes(name))}
        <tr id={name} class="border-b border-neutral-200 align-top dark:border-neutral-900">
          <td
            class={[
              "py-2 pr-4 font-mono",
              unique ? "text-amber-600 dark:text-amber-400" : "text-neutral-900 dark:text-neutral-100",
            ]}
          >
            {name}
            {#if data.descriptions[name]}
              <Tooltip text={data.descriptions[name]} label={`Description for ${name}`}>
                <span
                  class="cursor-help pl-1 text-neutral-400 hover:text-sky-500 dark:text-neutral-600 dark:hover:text-sky-400"
                  aria-hidden="true"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    class="h-4 w-4"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM7.25 5.25a.75.75 0 0 0 1.5 0 .75.75 0 0 0-1.5 0ZM8 7a.75.75 0 0 1 .75.75v3a.75.75 0 0 1-1.5 0v-3A.75.75 0 0 1 8 7Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </span>
              </Tooltip>
            {/if}
          </td>
          {#each visibleVariants as v (v.id)}
            {const opt = $derived(optionFor(v.id, name))}
            <td
              class={[
                "py-2 pr-4",
                unique ? "text-amber-600 dark:text-amber-400" : "text-neutral-700 dark:text-neutral-300",
              ]}
            >
              {#if opt}
                {opt.type}
              {:else}
                <span class="text-neutral-400 dark:text-neutral-700">—</span>
              {/if}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<div class="mt-6 text-sm text-neutral-600 dark:text-neutral-400">
  <h2 class="mb-2 font-semibold text-neutral-900 dark:text-neutral-200">Unique per variant</h2>
  <ul class="space-y-1">
    {#each visibleVariants as v (v.id)}
      {const uniques = $derived(v.options.filter((o) => data.uniqueNames.includes(o.name) && matchesFilters(o.name)))}
      <li>
        <span class="font-medium text-neutral-900 dark:text-neutral-200">{displayName(v.id)}:</span>
        {#if uniques.length}
          <span class="font-mono text-amber-600 dark:text-amber-400">{uniques.map((o) => o.name).join(", ")}</span>
        {:else}
          <span class="text-neutral-500 dark:text-neutral-600">none</span>
        {/if}
      </li>
    {/each}
  </ul>
</div>
