<script lang="ts">
  import { page } from "$app/stores";
  import { dev } from "$app/environment";
  import { localize } from "$lib/nav";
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
          "@type": "Offer",
          url: pageUrl,
          price: course.price.toFixed(2),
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
      <a class="back" href={$localize("/training")}>Training</a>
      <p class="eyebrow">{copy.eyebrow}</p>
      <h1>{copy.title}</h1>
      <p class="subtitle">{copy.subtitle}</p>
      <p>{copy.intro}</p>
      <div class="ctas">
        <a class="button primary" href={datesHref}
          ><Calendar aria-hidden="true" />{copy.ctaDates}</a
        >
        <a class="button whatsapp" href={whatsAppHref}
          ><WhatsApp aria-hidden="true" />{copy.ctaWhatsApp}</a
        >
        <a class="button ghost" href={telHref}
          ><Phone aria-hidden="true" />{copy.ctaCall}</a
        >
      </div>
    </div>
    <picture class="hero-image">
      <source srcset="/assets/home/training.webp" type="image/webp" />
      <img
        src="/assets/home/training.png"
        alt=""
        width="640"
        height="480"
        loading="eager"
      />
    </picture>
  </header>

  <ul class="facts" aria-label="Course facts">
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

  <section class="two-col">
    <div>
      <h2>{copy.practiceTitle}</h2>
      {#each copy.practice as paragraph}<p>{paragraph}</p>{/each}
    </div>
    <div>
      <h2>{copy.whyTitle}</h2>
      <ul class="checks">
        {#each copy.why as item}<li><Check aria-hidden="true" />{item}</li>{/each}
      </ul>
    </div>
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
      <a class="button light" href={datesHref}
        ><Calendar aria-hidden="true" />{copy.ctaDates}</a
      >
      <a class="button whatsapp" href={whatsAppHref}
        ><WhatsApp aria-hidden="true" />{copy.ctaWhatsApp}</a
      >
      <a class="button outline" href={telHref}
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
  .hero-image img {
    width: 100%;
    height: auto;
    border-radius: 8px;
    object-fit: cover;
    aspect-ratio: 4 / 3;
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
  .whatsapp {
    background: #25d366;
    color: #0b3d1f;
  }
  .ghost {
    border-color: currentColor;
  }
  .light {
    background: white;
    color: var(--global-color-primary, #b90016);
  }
  .outline {
    border-color: white;
    color: white;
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
    grid-template-columns: repeat(4, 1fr);
    border: 1px solid #d8d8d8;
    border-radius: 8px;
  }
  .facts li {
    padding: 1.25rem 1.5rem;
    display: flex;
    flex-direction: column;
  }
  .facts li + li {
    border-left: 1px solid #d8d8d8;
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
    background: var(--global-color-primary, #b90016);
    color: white;
    padding: 2.5rem;
    border-radius: 8px;
    margin-bottom: 0;
  }
  .closing h2 {
    color: white;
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
    .facts li:nth-child(3) {
      border-left: none;
    }
    .facts li:nth-child(n + 3) {
      border-top: 1px solid #d8d8d8;
    }
    .content-list {
      columns: 1;
    }
    .closing,
    .groups {
      padding: 1.5rem;
    }
    .button {
      flex: 1 1 100%;
      justify-content: center;
    }
  }
</style>
