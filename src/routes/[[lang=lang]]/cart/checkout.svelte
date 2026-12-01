<script lang="ts">
  import { cart } from "../../../store"; // Import the cart store
  import { _ } from "svelte-i18n";
  import { localize } from "$lib/nav";

  let pending = false;
  let failed = false;

  async function handleCheckout() {
    if (pending) return;
    pending = true;
    failed = false;
    try {
      const response = await fetch($localize("/cart/checkout"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify($cart),
      });
      if (!response.ok) throw new Error("Checkout request failed");
      const { url } = await response.json();
      if (typeof url !== "string" || new URL(url).protocol !== "https:") {
        throw new Error("Invalid checkout URL");
      }
      window.location.assign(url);
    } catch {
      failed = true;
      pending = false;
    }
  }
</script>

<button
  id="checkout-btn"
  class="checkout-btn"
  disabled={pending}
  aria-busy={pending}
  on:click={handleCheckout}
>
  <slot />
</button>
{#if failed}<p role="alert" class="checkout-error">
    {$_("checkout_retry_error")}
  </p>{/if}

<style>
  .checkout-error {
    color: var(--global-color-primary-dark);
    margin-bottom: 0;
  }

  /* Matches the site's primary CTA (Button component, landing "Request a course"). */
  .checkout-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 48px;
    margin-top: 24px;
    padding: 14px 24px;
    background-color: var(--global-color-primary);
    color: #ffffff;
    border: none;
    border-radius: var(--border-radius-pill);
    font-family: inherit;
    font-size: var(--text-base);
    font-weight: 500;
    line-height: 1.2;
    text-align: center;
    cursor: pointer;
    transition: background-color 0.3s;
  }

  .checkout-btn:hover {
    background-color: var(--global-color-primary-dark);
  }

  .checkout-btn:focus {
    outline: none;
  }

  .checkout-btn:focus-visible {
    outline: 3px solid var(--global-color-primary);
    outline-offset: 4px;
  }

  .checkout-btn:disabled {
    opacity: 0.6;
    cursor: wait;
  }

  .checkout-btn:disabled:hover {
    background-color: var(--global-color-primary);
  }
</style>
