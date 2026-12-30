<script lang="ts">
import type { Snippet } from "svelte";

let {
  text,
  label,
  children,
}: {
  text: string;
  label?: string;
  children: Snippet;
} = $props();

const tooltipId = $props.id();
</script>

<span class="group relative z-20 inline-flex items-center">
  <button
    type="button"
    aria-label={label}
    aria-describedby={tooltipId}
    class="inline-flex items-center rounded border-0 bg-transparent p-0 text-inherit focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
  >
    {@render children()}
  </button>
  <span
    id={tooltipId}
    role="tooltip"
    class="pointer-events-none absolute left-0 top-full z-10 mt-1 hidden w-64 rounded bg-neutral-900 px-2 py-1 text-xs font-normal normal-case text-neutral-100 shadow-lg group-focus-within:block group-hover:block dark:bg-neutral-700"
  >
    {text}
  </span>
</span>
