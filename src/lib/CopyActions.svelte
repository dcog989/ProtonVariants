<script lang="ts">
let { name }: { name: string } = $props();

type CopyKind = "name" | "assignment" | "launch";

let copied = $state<CopyKind | null>(null);
let copyTimer: ReturnType<typeof setTimeout> | undefined;

const actions: Array<{ kind: CopyKind; label: string; value: string; title: string }> = $derived([
  { kind: "name", label: "name", value: name, title: `Copy ${name}` },
  { kind: "assignment", label: "env", value: `${name}=value`, title: `Copy ${name}=value` },
  { kind: "launch", label: "launch", value: `${name}=value %command%`, title: `Copy ${name}=value %command%` },
]);

async function copy(kind: CopyKind, value: string) {
  try {
    await navigator.clipboard.writeText(value);
  } catch {
    copied = null;
    return;
  }
  copied = kind;
  if (copyTimer) clearTimeout(copyTimer);
  copyTimer = setTimeout(() => {
    copied = null;
  }, 1500);
}
</script>

<span class="ml-2 inline-flex items-center gap-1 align-middle font-sans">
  {#each actions as action (action.kind)}
    <button
      type="button"
      onclick={() => copy(action.kind, action.value)}
      aria-label={action.title}
      title={action.title}
      class="rounded border border-neutral-300 px-1 py-0.5 text-[10px] text-neutral-500 transition hover:border-sky-500 hover:text-sky-500 dark:border-neutral-700 dark:text-neutral-400 dark:hover:border-sky-400 dark:hover:text-sky-400"
    >
      {copied === action.kind ? "copied" : action.label}
    </button>
  {/each}
  <span class="sr-only" aria-live="polite">{copied ? "Copied to clipboard" : ""}</span>
</span>
