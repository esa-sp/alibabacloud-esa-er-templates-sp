<script setup lang="ts">
import staticArchitecture from "~/assets/images/static-architecture.png";

const { t } = useLocale();

useHead({
  title: computed(() => t("image.pageTitle")),
});

const remoteImageUrl =
  "https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png";
// Keep IPX input site-relative on both SSR and client hydration.
const staticImageSrc = new URL(staticArchitecture, "http://localhost").pathname;
const publicImageSrc = "/images/public-horizon.png";

interface TelemetryState {
  status: "loading" | "loaded" | "failed";
  dimensions: string;
  url: string;
}

const telemetry = reactive<Record<"remote" | "static" | "relative", TelemetryState>>({
  remote: { status: "loading", dimensions: "", url: "--" },
  static: { status: "loading", dimensions: "", url: "--" },
  relative: { status: "loading", dimensions: "", url: "--" },
});

function formatDecoded(state: TelemetryState) {
  if (state.status === "loaded") return state.dimensions;
  if (state.status === "failed") return t("image.telemetry.failed");
  return t("image.telemetry.loading");
}

function readImage(key: "remote" | "static" | "relative", el: HTMLImageElement | null) {
  if (!el) return;
  const raw = el.currentSrc || el.getAttribute("src") || "";
  let display = raw;
  try {
    const parsed = new URL(raw, window.location.origin);
    if (parsed.origin === window.location.origin) {
      display = `${parsed.pathname}${parsed.search}`;
    }
  } catch {
    // Keep raw string
  }
  telemetry[key] = {
    status: el.naturalWidth > 0 ? "loaded" : "failed",
    dimensions:
      el.naturalWidth > 0 ? `${el.naturalWidth} × ${el.naturalHeight}px` : "",
    url: display,
  };
}

function inspectAll() {
  const pairs: Array<["remote" | "static" | "relative", string]> = [
    ["remote", "img-remote"],
    ["static", "img-static"],
    ["relative", "img-relative"],
  ];
  for (const [key, id] of pairs) {
    const img = document.getElementById(id) as HTMLImageElement | null;
    if (!img) continue;
    if (img.complete && img.naturalWidth > 0) {
      readImage(key, img);
    } else {
      img.addEventListener("load", () => readImage(key, img), { once: true });
      img.addEventListener("error", () => readImage(key, img), { once: true });
    }
  }
}

onMounted(() => {
  inspectAll();
});
</script>

<template>
  <div class="space-y-8">
    <header class="border-t-2 border-[var(--ink)] pt-5">
      <div class="flex flex-wrap items-center gap-2">
        <span class="rounded-xs border border-sky-200 bg-sky-50 px-2 py-0.5 font-mono text-[11px] font-medium text-sky-800">
          {{ t("image.badge") }}
        </span>
        <span class="font-mono text-xs text-[var(--ink-muted)]">
          {{ t("image.endpoint") }}
        </span>
      </div>
      <h1 class="mt-3 text-2xl font-semibold tracking-tight text-[var(--ink)]">
        {{ t("image.heading") }}
      </h1>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
        {{ t("image.desc.part1") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
          &lt;NuxtImg&gt;
        </code>
        {{ t("image.desc.part2") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
          /_ipx
        </code>
        {{ t("image.desc.part3") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
          app/assets/
        </code>{{ t("image.desc.part4") }}
        <code class="rounded-xs bg-[var(--surface-subtle)] px-1 py-0.5 text-xs">
          public/
        </code>{{ t("image.desc.part5") }}
      </p>
    </header>

    <section class="grid gap-6 lg:grid-cols-3">
      <article class="flex flex-col rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("image.card1.title") }}
          </span>
          <span class="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
            image.domains
          </span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {{ t("image.card1.desc1") }}
          <code class="font-mono">image.domains</code>{{ t("image.card1.desc2") }}
          <code class="font-mono">/_ipx</code>{{ t("image.card1.desc3") }}
        </p>
        <div class="mt-3 overflow-hidden rounded-xs border border-[var(--border)] bg-[var(--bg)] aspect-[16/10]">
          <NuxtImg
            id="img-remote"
            :src="remoteImageUrl"
            :alt="t('image.card1.alt')"
            width="502"
            height="493"
            format="webp"
            quality="75"
            class="h-full w-full object-cover"
          />
        </div>
        <div class="mt-auto pt-3">
          <div class="space-y-1.5 rounded-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-mono text-[11px]">
            <div class="flex items-start justify-between gap-2">
              <span class="shrink-0 text-[var(--ink-muted)]">{{ t("image.telemetry.decoded") }}</span>
              <span class="text-[var(--ink)]">{{ formatDecoded(telemetry.remote) }}</span>
            </div>
            <div class="flex items-start justify-between gap-2">
              <span class="shrink-0 text-[var(--ink-muted)]">{{ t("image.telemetry.resolvedUrl") }}</span>
              <a
                :href="telemetry.remote.url"
                target="_blank"
                rel="noreferrer"
                class="min-w-0 truncate text-right text-[var(--accent)] no-underline hover:underline"
                :title="telemetry.remote.url"
              >
                {{ telemetry.remote.url }}
              </a>
            </div>
          </div>
        </div>
      </article>

      <article class="flex flex-col rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("image.card2.title") }}
          </span>
          <span class="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
            app/assets/
          </span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {{ t("image.card2.desc1") }}
          <code class="font-mono">~/assets/images/static-architecture.png</code>
          {{ t("image.card2.desc2") }}
          <code class="font-mono">/_nuxt/</code>
          {{ t("image.card2.desc3") }}
        </p>
        <div class="mt-3 overflow-hidden rounded-xs border border-[var(--border)] bg-[var(--bg)] aspect-[16/10]">
          <NuxtImg
            id="img-static"
            :src="staticImageSrc"
            :alt="t('image.card2.alt')"
            width="640"
            height="400"
            format="webp"
            quality="75"
            class="h-full w-full object-cover"
          />
        </div>
        <div class="mt-auto pt-3">
          <div class="space-y-1.5 rounded-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-mono text-[11px]">
            <div class="flex items-start justify-between gap-2">
              <span class="shrink-0 text-[var(--ink-muted)]">{{ t("image.telemetry.decoded") }}</span>
              <span class="text-[var(--ink)]">{{ formatDecoded(telemetry.static) }}</span>
            </div>
            <div class="flex items-start justify-between gap-2">
              <span class="shrink-0 text-[var(--ink-muted)]">{{ t("image.telemetry.resolvedUrl") }}</span>
              <a
                :href="telemetry.static.url"
                target="_blank"
                rel="noreferrer"
                class="min-w-0 truncate text-right text-[var(--accent)] no-underline hover:underline"
                :title="telemetry.static.url"
              >
                {{ telemetry.static.url }}
              </a>
            </div>
          </div>
        </div>
      </article>

      <article class="flex flex-col rounded-sm border border-[var(--border)] bg-[var(--surface)] p-4">
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
            {{ t("image.card3.title") }}
          </span>
          <span class="rounded-xs border border-[var(--border)] bg-[var(--bg)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
            public/
          </span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {{ t("image.card3.desc1") }}
          <code class="font-mono">/images/public-horizon.png</code>
          {{ t("image.card3.desc2") }}
          <code class="font-mono">/_ipx</code>{{ t("image.card3.desc3") }}
        </p>
        <div class="mt-3 overflow-hidden rounded-xs border border-[var(--border)] bg-[var(--bg)] aspect-[16/10]">
          <NuxtImg
            id="img-relative"
            :src="publicImageSrc"
            :alt="t('image.card3.alt')"
            width="640"
            height="400"
            format="webp"
            quality="75"
            class="h-full w-full object-cover"
          />
        </div>
        <div class="mt-auto pt-3">
          <div class="space-y-1.5 rounded-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-mono text-[11px]">
            <div class="flex items-start justify-between gap-2">
              <span class="shrink-0 text-[var(--ink-muted)]">{{ t("image.telemetry.decoded") }}</span>
              <span class="text-[var(--ink)]">{{ formatDecoded(telemetry.relative) }}</span>
            </div>
            <div class="flex items-start justify-between gap-2">
              <span class="shrink-0 text-[var(--ink-muted)]">{{ t("image.telemetry.resolvedUrl") }}</span>
              <a
                :href="telemetry.relative.url"
                target="_blank"
                rel="noreferrer"
                class="min-w-0 truncate text-right text-[var(--accent)] no-underline hover:underline"
                :title="telemetry.relative.url"
              >
                {{ telemetry.relative.url }}
              </a>
            </div>
          </div>
        </div>
      </article>
    </section>

    <section class="rounded-sm border border-[var(--border)] bg-[var(--surface)] p-5">
      <h2 class="m-0 text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
        {{ t("image.matrix.heading") }}
      </h2>
      <div class="mt-3 overflow-x-auto">
        <table class="w-full border-collapse text-left text-xs">
          <thead>
            <tr class="border-b border-[var(--border)] text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
              <th class="py-2 pr-4">{{ t("image.matrix.col.sourceType") }}</th>
              <th class="py-2 pr-4">{{ t("image.matrix.col.input") }}</th>
              <th class="py-2 pr-4">{{ t("image.matrix.col.endpoint") }}</th>
              <th class="py-2">{{ t("image.matrix.col.notes") }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[var(--border)] text-[var(--ink-secondary)]">
            <tr>
              <td class="py-2.5 pr-4 font-medium text-[var(--ink)]">{{ t("image.matrix.row1.type") }}</td>
              <td class="py-2.5 pr-4 font-mono">zos.alipayobjects.com/...</td>
              <td class="py-2.5 pr-4 font-mono">/_ipx</td>
              <td class="py-2.5">{{ t("image.matrix.row1.notes") }}</td>
            </tr>
            <tr>
              <td class="py-2.5 pr-4 font-medium text-[var(--ink)]">{{ t("image.matrix.row2.type") }}</td>
              <td class="py-2.5 pr-4 font-mono">~/assets/images/static-architecture.png</td>
              <td class="py-2.5 pr-4 font-mono">/_ipx</td>
              <td class="py-2.5">{{ t("image.matrix.row2.notes") }}</td>
            </tr>
            <tr>
              <td class="py-2.5 pr-4 font-medium text-[var(--ink)]">{{ t("image.matrix.row3.type") }}</td>
              <td class="py-2.5 pr-4 font-mono">/images/public-horizon.png</td>
              <td class="py-2.5 pr-4 font-mono">/_ipx</td>
              <td class="py-2.5">{{ t("image.matrix.row3.notes") }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
