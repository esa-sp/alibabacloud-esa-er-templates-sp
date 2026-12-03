<script setup lang="ts">
const props = defineProps<{
  generatedAt: string;
  revalidateSeconds?: number;
}>();

const { t } = useLocale();

const now = ref<number | null>(null);
let timer: ReturnType<typeof setInterval> | null = null;

onMounted(() => {
  now.value = Date.now();
  timer = setInterval(() => {
    now.value = Date.now();
  }, 1000);
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});

const elapsedSec = computed(() => {
  if (now.value === null) return null;
  const generatedMs = Date.parse(props.generatedAt);
  if (Number.isNaN(generatedMs)) return null;
  return Math.max(0, Math.floor((now.value - generatedMs) / 1000));
});

const progress = computed(() => {
  if (!props.revalidateSeconds || elapsedSec.value === null) return null;
  return Math.min(100, Math.round((elapsedSec.value / props.revalidateSeconds) * 100));
});

const isStale = computed(
  () =>
    props.revalidateSeconds !== undefined &&
    elapsedSec.value !== null &&
    elapsedSec.value >= props.revalidateSeconds
);
</script>

<template>
  <div class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
    <div class="flex flex-wrap items-baseline justify-between gap-2">
      <span class="text-xs font-medium uppercase tracking-wider text-[var(--ink-muted)]">
        {{ t("clock.title") }}
      </span>
      <span class="font-mono text-xs text-[var(--ink-secondary)]">
        {{ now ? new Date(now).toISOString() : t("clock.syncing") }}
      </span>
    </div>

    <div class="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2">
      <div>
        <div class="text-xs text-[var(--ink-muted)]">{{ t("clock.ageLabel") }}</div>
        <div class="mt-0.5 font-mono text-xl font-semibold text-[var(--ink)]">
          {{ elapsedSec !== null ? `${elapsedSec}s` : "--" }}
        </div>
      </div>

      <div v-if="revalidateSeconds !== undefined">
        <div class="text-xs text-[var(--ink-muted)]">{{ t("clock.windowLabel") }}</div>
        <div class="mt-0.5 font-mono text-sm font-medium text-[var(--ink)]">
          <template v-if="elapsedSec !== null">
            {{
              isStale
                ? t("clock.expired", { elapsed: elapsedSec, total: revalidateSeconds })
                : t("clock.fresh", { elapsed: elapsedSec, total: revalidateSeconds })
            }}
          </template>
          <template v-else>{{ revalidateSeconds }}s</template>
        </div>
      </div>
    </div>

    <div v-if="progress !== null" class="mt-4">
      <div class="h-1.5 w-full overflow-hidden rounded-xs bg-[var(--surface-subtle)]">
        <div
          class="h-full transition-all duration-500"
          :class="isStale ? 'bg-amber-600' : 'bg-[var(--accent)]'"
          :style="{ width: `${progress}%` }"
        />
      </div>
    </div>
  </div>
</template>
