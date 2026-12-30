<script lang="ts">
import CopyActions from "#lib/CopyActions.svelte";
import { formatDate } from "#lib/format.js";
import Tooltip from "#lib/Tooltip.svelte";
import { resolve } from "$app/paths";

let { data } = $props();
let query = $state("");
let queryInput = $state<HTMLInputElement | undefined>();
let uniqueOnly = $state(false);

function clearQuery() {
  query = "";
  queryInput?.focus();
}

const filtered = $derived(
  data.options.filter((o) => {
    if (uniqueOnly && !o.unique) return false;
    if (query && !`${o.name} ${o.description}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  }),
);
</script>

<svelte:head><title>{data.ref.displayName} — Proton Variants</title></svelte:head>

<nav class="mb-4 text-2xl text-neutral-500 dark:text-neutral-400">
  <a href={resolve("/")} class="text-sky-400 hover:underline">All variants</a>
  <span class="px-2">→</span>
  <span class="font-bold text-neutral-900 dark:text-neutral-100">{data.ref.displayName}</span>
</nav>
<div class="mb-4 flex flex-wrap items-center gap-3">
  <div class="relative w-64">
    <input
      type="search"
      bind:value={query}
      bind:this={queryInput}
      placeholder="Filter by name or description…"
      aria-label="Filter options by name or description"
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
  <label class="flex items-center gap-1.5 text-sm text-neutral-700 dark:text-neutral-300">
    <input type="checkbox" bind:checked={uniqueOnly}>
    unique only
  </label>
</div>

<p class="mb-4 text-sm text-neutral-500">
  {data.options.length}
  env vars · {data.uniqueCount} unique to this variant · scraped
  {data.variant?.scrapedAt ? formatDate(data.variant.scrapedAt) : "n/a"}
</p>

{#if filtered.length === 0}
  <p class="text-sm text-neutral-500">No matching environment variables.</p>
{:else}
  <table class="w-full border-collapse text-sm">
    <thead>
      <tr class="border-b border-neutral-200 text-left text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
        <th class="py-2 pr-4 font-medium">Name</th>
        <th class="py-2 pr-4 font-medium">Type</th>
        <th class="py-2 font-medium">Description</th>
      </tr>
    </thead>
    <tbody>
      {#each filtered as o (o.name)}
        <tr
          id={o.name}
          class={[
            "border-b border-neutral-200 align-top dark:border-neutral-900",
            o.unique ? "text-amber-600 dark:text-amber-400" : "",
          ]}
        >
          <td class="py-2 pr-4 font-mono text-sky-600 dark:text-sky-300">
            {o.name}
            {#if o.unique}
              <span class="ml-2 inline-flex align-middle text-amber-600 dark:text-amber-400">
                <Tooltip text="This variable is unique to this variant." label="Unique to this variant">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    class="size-3.5"
                    aria-hidden="true"
                  >
                    <path
                      d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                    />
                  </svg>
                </Tooltip>
              </span>
            {/if}
            <CopyActions name={o.name} />
          </td>
          <td class="py-2 pr-4 text-neutral-500 dark:text-neutral-400">{o.type}</td>
          <td class="py-2 text-neutral-700 dark:text-neutral-300">{o.description}</td>
        </tr>
      {/each}
    </tbody>
  </table>
{/if}
