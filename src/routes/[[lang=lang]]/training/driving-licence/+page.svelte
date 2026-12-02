<script lang="ts">
  import { page } from "$app/stores";
  import { dev } from "$app/environment";
  import { localize } from "$lib/nav";
  import { _ } from "svelte-i18n";
  import { ContactInfo } from "$lib/info";
  import {
    ASTRA_RECOGNISED,
    drivingLicenceCourse as course,
    getDrivingLicenceCopy,
  } from "$lib/driving-licence-copy";
  import WhatsApp from "virtual:icons/ri/whatsapp-fill";
  import Phone from "virtual:icons/lucide/phone";
  import Calendar from "virtual:icons/lucide/calendar-days";
  import Check from "virtual:icons/lucide/check";

  $: copy = getDrivingLicenceCopy($page.params.lang);
  $: showRecognition = ASTRA_RECOGNISED || dev;
  $: pageUrl = `https://www.swissdefibrillator.ch${$localize(`/training/${course.slug}`)}`;
  $: datesHref = $localize(`/contact?service=training&course=${course.slug}`);
  $: whatsAppHref = `https://wa.me/41794412406?text=${encodeURIComponent(copy.whatsAppMessage)}`;
  const telHref = `tel:${ContactInfo.phoneNumber.replace(/\s/g, "")}`;

  $: structuredData = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${pageUrl}#course`,
        name: copy.title,
        description: copy.metaDescription,
        url: pageUrl,
        provider: {
          "@type": "Organization",
          name: "Swiss Defibrillator",
          url: "https://www.swissdefibrillator.ch",
          telephone: ContactInfo.phoneNumber,
          email: ContactInfo.email,
        },
        offers: {
          "@type": "AggregateOffer",
          url: pageUrl,
          lowPrice: course.minPrice.toFixed(2),
          highPrice: course.maxPrice.toFixed(2),
          priceCurrency: "CHF",
          category: "Paid",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        url: pageUrl,
        inLanguage: $page.params.lang || "en",
        mainEntity: copy.faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  }).replace(/</g, "\\u003c");
</script>

<svelte:head>
  <title>{copy.metaTitle} | Swiss Defibrillator</title>
  <meta name="description" content={copy.metaDescription} />
  {@html `<script type="application/ld+json">${structuredData}${"<"}/script>`}
</svelte:head>

<div class="page">
  <header class="hero">
    <div class="hero-text">
      <a class="back" href={$localize("/training")}
        >{$_("section_general_training")}</a
      >
      <p class="eyebrow">{copy.eyebrow}</p>
      <h1>{copy.title}</h1>
      <p class="subtitle">{copy.subtitle}</p>
      <p>{copy.intro}</p>
      <div class="ctas">
        <a class="button primary" href={datesHref}
          ><Calendar aria-hidden="true" />{copy.ctaDates}</a
        >
        <a class="button secondary" href={whatsAppHref}
          ><WhatsApp class="wa-icon" aria-hidden="true" />{copy.ctaWhatsApp}</a
        >
        <a class="button secondary" href={telHref}
          ><Phone aria-hidden="true" />{copy.ctaCall}</a
        >
      </div>
    </div>
    <svg
      class="hero-image"
      viewBox="0 0 640 480"
      role="img"
      aria-label={copy.heroImageLabel}
    >
      <rect width="640" height="480" rx="12" fill="#f3f4f6" />
      <!-- road -->
      <line
        x1="40"
        y1="384"
        x2="600"
        y2="384"
        stroke="#c9ced4"
        stroke-width="4"
      />
      <line
        x1="60"
        y1="420"
        x2="580"
        y2="420"
        stroke="#d9dde2"
        stroke-width="6"
        stroke-dasharray="40 28"
        stroke-linecap="round"
      />
      <!-- car body -->
      <path
        d="M110 334 V292 Q112 272 136 267 L212 256 L270 207 Q285 196 306 196 H420 Q441 196 456 211 L502 256 L516 259 Q532 263 532 287 V334 Q532 344 522 344 H120 Q110 344 110 334 Z"
        fill="#ffffff"
        stroke="#1f2328"
        stroke-width="5"
        stroke-linejoin="round"
      />
      <path
        d="M284 216 H352 V254 H238 Z"
        fill="#d6e4f0"
        stroke="#1f2328"
        stroke-width="4"
        stroke-linejoin="round"
      />
      <path
        d="M368 216 H414 Q426 216 433 225 L458 254 H368 Z"
        fill="#d6e4f0"
        stroke="#1f2328"
        stroke-width="4"
        stroke-linejoin="round"
      />
      <line
        x1="300"
        y1="282"
        x2="330"
        y2="282"
        stroke="#1f2328"
        stroke-width="4"
        stroke-linecap="round"
      />
      <line
        x1="410"
        y1="282"
        x2="440"
        y2="282"
        stroke="#1f2328"
        stroke-width="4"
        stroke-linecap="round"
      />
      <rect x="512" y="276" width="14" height="12" rx="3" fill="#f2c14e" />
      <!-- wheels -->
      <circle cx="196" cy="344" r="38" fill="#1f2328" />
      <circle cx="196" cy="344" r="15" fill="#cfd4da" />
      <circle cx="444" cy="344" r="38" fill="#1f2328" />
      <circle cx="444" cy="344" r="15" fill="#cfd4da" />
      <!-- L plate on the rear -->
      <rect x="120" y="280" width="40" height="40" rx="4" fill="#1d4f91" />
      <path d="M132 288 H140 V306 H152 V313 H132 Z" fill="#ffffff" />
      <!-- large L plate -->
      <g transform="rotate(-6 128 118)">
        <rect x="70" y="60" width="116" height="116" rx="10" fill="#1d4f91" />
        <path d="M106 82 H126 V136 H160 V154 H106 Z" fill="#ffffff" />
      </g>
      <!-- first aid badge -->
      <circle cx="530" cy="112" r="50" fill="#b90016" />
      <path
        d="M520 80 H540 V102 H562 V122 H540 V144 H520 V122 H498 V102 H520 Z"
        fill="#ffffff"
      />
    </svg>
  </header>

  <ul class="facts" aria-label={copy.factsLabel}>
    {#each copy.facts as fact}
      <li><strong>{fact.value}</strong><span>{fact.label}</span></li>
    {/each}
  </ul>

  {#if showRecognition}
    <section class="recognition" class:draft={!ASTRA_RECOGNISED}>
      {#if !ASTRA_RECOGNISED}<p class="draft-note">
          Draft only: hidden in production until ASTRA confirms in writing.
        </p>{/if}
      <h2>{copy.recognitionTitle}</h2>
      <p>{copy.recognition}</p>
    </section>
  {/if}

  <section class="two-col">
    <div>
      <h2>{copy.whoTitle}</h2>
      {#each copy.who as paragraph}<p>{paragraph}</p>{/each}
    </div>
    <div class="card">
      <h2>{copy.scheduleTitle}</h2>
      <ul class="checks">
        {#each copy.schedule as item}<li>
            <Check aria-hidden="true" />{item}
          </li>{/each}
      </ul>
    </div>
  </section>

  <section>
    <h2>{copy.contentTitle}</h2>
    <p class="lead">{copy.contentIntro}</p>
    <ul class="content-list">
      {#each copy.content as item}<li>
          <Check aria-hidden="true" />{item}
        </li>{/each}
    </ul>
  </section>

  <section class="two-col media">
    <div>
      <h2>{copy.practiceTitle}</h2>
      {#each copy.practice as paragraph}<p>{paragraph}</p>{/each}
    </div>
    <picture>
      <source srcset="/assets/home/training.webp" type="image/webp" />
      <img src="/assets/home/training.png" alt={copy.photoAlt} loading="lazy" />
    </picture>
  </section>

  <section>
    <h2>{copy.whyTitle}</h2>
    <ul class="content-list">
      {#each copy.why as item}<li>
          <Check aria-hidden="true" />{item}
        </li>{/each}
    </ul>
  </section>

  <section class="groups">
    <h2>{copy.groupsTitle}</h2>
    {#each copy.groups as paragraph}<p>{paragraph}</p>{/each}
    <a href={datesHref}>{copy.ctaDates}</a>
  </section>

  <section class="faq">
    <h2>{copy.faqTitle}</h2>
    {#each copy.faqs as faq}<details>
        <summary>{faq.question}</summary>
        <p>{faq.answer}</p>
      </details>{/each}
  </section>

  <section class="closing">
    <h2>{copy.closingTitle}</h2>
    <p>{copy.closing}</p>
    <div class="ctas">
      <a class="button primary" href={datesHref}
        ><Calendar aria-hidden="true" />{copy.ctaDates}</a
      >
      <a class="button secondary" href={whatsAppHref}
        ><WhatsApp class="wa-icon" aria-hidden="true" />{copy.ctaWhatsApp}</a
      >
      <a class="button secondary" href={telHref}
        ><Phone aria-hidden="true" />{ContactInfo.phoneNumber}</a
      >
    </div>
    <p class="tagline">{copy.tagline}</p>
  </section>
</div>

<style>
  .page {
    max-width: 1120px;
    margin: 0 auto;
    padding: 3rem 1.5rem 4rem;
    text-align: left;
  }
  h1,
  h2 {
    font-family: Oswald-SemiBold, sans-serif;
    line-height: 1.2;
    color: #1a1a1a;
  }
  h1 {
    font-size: clamp(2rem, 4vw, 3rem);
    margin: 0 0 0.75rem;
  }
  h2 {
    font-size: 1.65rem;
    margin: 0 0 1rem;
  }
  p,
  li {
    line-height: 1.65;
  }
  p {
    margin: 0 0 1rem;
  }
  a {
    color: var(--global-color-primary, #b90016);
    text-underline-offset: 0.2em;
  }
  section {
    margin-bottom: 3.5rem;
  }
  .back {
    display: inline-block;
    margin-bottom: 1rem;
  }
  .hero {
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    gap: 3rem;
    align-items: center;
    margin-bottom: 2.5rem;
  }
  .eyebrow {
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--global-color-primary, #b90016);
    margin-bottom: 0.5rem;
  }
  .subtitle {
    font-size: 1.25rem;
    font-weight: 600;
  }
  .hero-image {
    width: 100%;
    height: auto;
    display: block;
  }
  .ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-top: 1.5rem;
  }
  .button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.85rem 1.2rem;
    border-radius: var(--border-radius, 6px);
    text-decoration: none;
    font-weight: 600;
    border: 2px solid transparent;
  }
  .button:hover {
    filter: brightness(0.92);
  }
  .primary {
    background: var(--global-color-primary, #b90016);
    color: white;
  }
  .secondary {
    background: white;
    color: #1f2328;
    border: 1px solid #cfd3d8;
  }
  .secondary:hover {
    filter: none;
    border-color: #1f2328;
  }
  .secondary :global(svg) {
    color: #5b616b;
  }
  .secondary :global(.wa-icon) {
    color: #1faa52;
  }
  a:focus-visible,
  summary:focus-visible {
    outline: 3px solid #202020;
    outline-offset: 4px;
  }
  .facts {
    list-style: none;
    padding: 0;
    margin: 0 0 3.5rem;
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 1px;
    background: #d8d8d8;
    border: 1px solid #d8d8d8;
    border-radius: 8px;
    overflow: hidden;
  }
  .facts li {
    padding: 1.25rem 1.25rem;
    display: flex;
    flex-direction: column;
    background: white;
  }
  .facts strong {
    font-family: Oswald-SemiBold, sans-serif;
    font-size: 1.6rem;
    color: var(--global-color-primary, #b90016);
  }
  .facts span {
    font-size: 0.95rem;
    line-height: 1.4;
  }
  .recognition {
    border-left: 5px solid var(--global-color-primary, #b90016);
    padding: 1.25rem 1.5rem;
    background: #f7f7f7;
    border-radius: 0 8px 8px 0;
  }
  .recognition.draft {
    outline: 2px dashed #e0a100;
  }
  .draft-note {
    font-size: 0.85rem;
    font-weight: 600;
    color: #8a5a00;
  }
  .two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
  }
  .media {
    align-items: center;
  }
  .media img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 8px;
  }
  .card {
    padding: 1.75rem;
    border: 1px solid #d8d8d8;
    border-top: 5px solid var(--global-color-primary, #b90016);
    border-radius: 8px;
  }
  .checks,
  .content-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  .checks li,
  .content-list li {
    display: flex;
    gap: 0.6rem;
    align-items: baseline;
    margin-bottom: 0.5rem;
  }
  .checks :global(svg),
  .content-list :global(svg) {
    flex: none;
    color: var(--global-color-primary, #b90016);
    transform: translateY(0.15em);
  }
  .lead {
    max-width: 65ch;
  }
  .content-list {
    columns: 2;
    column-gap: 3rem;
  }
  .content-list li {
    break-inside: avoid;
  }
  .groups {
    padding: 2rem;
    background: #f5f5f5;
    border-radius: 8px;
  }
  .groups p {
    max-width: 75ch;
  }
  .faq {
    max-width: 850px;
  }
  details {
    border-bottom: 1px solid #d8d8d8;
    padding: 1.1rem 0;
  }
  summary {
    font-weight: 600;
    cursor: pointer;
  }
  details p {
    margin: 0.75rem 0 0.25rem;
  }
  .closing {
    background: #f5f5f4;
    border-top: 4px solid var(--global-color-primary, #b90016);
    padding: 2.5rem;
    border-radius: 8px;
    margin-bottom: 0;
  }
  .closing p {
    max-width: 65ch;
  }
  .tagline {
    margin: 1.5rem 0 0;
    font-family: Oswald-SemiBold, sans-serif;
    font-size: 1.2rem;
  }
  @media (max-width: 800px) {
    .page {
      padding: 2rem 1.25rem 3rem;
    }
    .hero,
    .two-col {
      grid-template-columns: 1fr;
      gap: 1.5rem;
    }
    .hero-image {
      order: -1;
    }
    .facts {
      grid-template-columns: 1fr 1fr;
    }
    .facts li:last-child {
      grid-column: 1 / -1;
    }
    .content-list {
      columns: 1;
    }
    .closing,
    .groups {
      padding: 1.5rem;
    }
    .button {
      flex: 1 1 auto;
      justify-content: center;
    }
    .button.primary {
      flex-basis: 100%;
    }
  }
</style>
