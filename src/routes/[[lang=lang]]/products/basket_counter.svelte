<script lang="ts">
  import { localize } from "$lib/nav";
  import Button from "$lib/components/button.svelte";
  import { addToCart, cart } from "../../../store";
  import { cartKey, deviceLanguageLabel } from "$lib/cart";
  import { createEventDispatcher, onMount } from "svelte";
  import { _ } from "svelte-i18n";

  export let id: string;
  export let title: string;
  export let red = false;
  export let count = 1;
  export let min = 1;
  export let max = 1000;
  // Defibrillators: the language picked on the product page (required).
  export let needsLanguage = false;
  export let deviceLanguage: string | undefined = undefined;

  const dispatch = createEventDispatcher<{ missinglanguage: void }>();

  $: key = cartKey(id, needsLanguage ? deviceLanguage : undefined);
  $: if ($cart[key] !== undefined) count = $cart[key];
  $: addedTitle =
    needsLanguage && deviceLanguage
      ? `${title} (${deviceLanguageLabel(deviceLanguage)})`
      : title;

  let showPopup = false;

  const handleAddToCart = (event: MouseEvent) => {
    event.stopPropagation();
    if (needsLanguage && !deviceLanguage) {
      dispatch("missinglanguage");
      return;
    }
    addToCart(key, count);
    showPopup = true;
  };

  const handleClosePopup = () => {
    showPopup = false;
  };

  const increment = () => {
    if (count < max) {
      count += 1;
    }
  };

  const decrement = () => {
    if (count > min) {
      count -= 1;
    }
  };

  const handleClosePopupGlobal = (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    if (!target.closest(".popup") && showPopup) {
      showPopup = false;
    }
  };

  onMount(() => {
    document.addEventListener("click", handleClosePopupGlobal);
    return () => {
      document.removeEventListener("click", handleClosePopupGlobal);
    };
  });
</script>

<div class="container">
  <div class="quantity-controls">
    <button
      class="control-btn"
      on:click={decrement}
      disabled={count <= min}
      aria-label="Decrease count"
    >
      -
    </button>

    <span class="counter-display">{count}</span>

    <button
      class="control-btn"
      on:click={increment}
      disabled={count >= max}
      aria-label="Increase count"
    >
      +
    </button>
  </div>

  <Button id="add-to-basket-btn" isBlackColor={!red} on:click={handleAddToCart}>
    {$_("section_product_add_to_cart")}
  </Button>
</div>

{#if showPopup}
  <div class="popup" role="status" aria-live="polite">
    <span class="popup-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
        <path
          d="M5 12.5l4.5 4.5L19 7.5"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </span>
    <span class="popup-text">
      <strong>{addedTitle}</strong>
      {$_("section_product_added_to_basket")}
    </span>
    <a href={$localize("/cart")} class="popup-checkout"
      >{$_("section_product_go_to_checkout")}</a
    >
    {#if needsLanguage}
      <p class="popup-maintenance">
        {$_("section_product_maintenance_note")}
        <a href={$localize("/maintenance")}
          >{$_("section_product_maintenance_link")} →</a
        >
      </p>
    {/if}
    <button class="popup-close" on:click={handleClosePopup} aria-label="Close">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none">
        <path
          d="M6 6l12 12M18 6L6 18"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
    </button>
  </div>
{/if}

<style>
  .container {
    display: flex;
    gap: 1rem;
    flex-direction: row;
    align-items: center;
  }

  .quantity-controls {
    display: flex;
    align-items: center;
    border: 2px solid black;
    border-radius: var(--border-radius-pill);
    padding: 10px 8px; /* Adjusted to match appointment-btn height */
    background-color: white;
    height: 45px; /* Match the total height of appointment-btn */
    box-sizing: border-box;
  }

  .control-btn {
    background: none;
    border: none;
    font-size: var(--text-md);
    font-weight: 500;
    cursor: pointer;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: black;
    transition: opacity 0.2s;
    padding: 0;
  }

  .control-btn:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  .counter-display {
    margin: 0 8px;
    font-size: var(--text-base);
    min-width: 24px;
    text-align: center;
    font-weight: 500;
    color: black;
  }

  /* "Added to basket" notice: a light card that matches the site, shown
     near the top so it never overlaps the floating checkout button. */
  .popup {
    flex-wrap: wrap;
    position: fixed;
    top: 96px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
    display: flex;
    align-items: center;
    gap: 14px;
    width: min(560px, calc(100% - 32px));
    box-sizing: border-box;
    padding: 14px 14px 14px 18px;
    background-color: #ffffff;
    color: #1a1a1a;
    border: 1px solid #e6e6e6;
    border-left: 4px solid var(--global-color-primary);
    border-radius: var(--border-radius-lg);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
    animation: popup-in 0.2s ease-out;
  }

  @keyframes popup-in {
    from {
      opacity: 0;
      transform: translate(-50%, -8px);
    }
    to {
      opacity: 1;
      transform: translate(-50%, 0);
    }
  }

  .popup-icon {
    flex: none;
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background-color: #e8f5ec;
    color: #1f8a3d;
  }

  .popup-text {
    flex: 1;
    font-size: var(--text-base);
    line-height: 1.35;
  }

  .popup-text strong {
    font-weight: 600;
  }

  .popup-checkout {
    flex: none;
    padding: 10px 20px;
    background-color: var(--global-color-primary);
    color: #ffffff;
    border-radius: var(--border-radius-pill);
    font-size: var(--text-base);
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    transition: background-color 0.3s;
  }

  .popup-checkout:hover {
    background-color: var(--global-color-primary-dark);
  }

  /* Defibrillators only: maintenance reminder on its own row. */
  .popup-maintenance {
    order: 4;
    flex: 1 1 100%;
    margin: 0;
    padding-top: 12px;
    border-top: 1px solid #eee;
    color: var(--color-text-muted);
    font-size: var(--text-sm);
    line-height: 1.45;
  }

  .popup-maintenance a {
    color: var(--global-color-primary);
    font-weight: 500;
    white-space: nowrap;
  }

  .popup-maintenance a:focus-visible {
    outline: 3px solid var(--global-color-primary);
    outline-offset: 2px;
  }

  .popup-close {
    flex: none;
    display: grid;
    place-items: center;
    width: 36px;
    height: 36px;
    padding: 0;
    background: none;
    border: none;
    border-radius: 50%;
    color: var(--global-color-gray);
    cursor: pointer;
    transition: background-color 0.2s;
  }

  .popup-close:hover {
    background-color: var(--global-color-gray-light-bg);
  }

  .popup-checkout:focus-visible,
  .popup-close:focus-visible {
    outline: 3px solid var(--global-color-primary);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    .popup {
      animation: none;
    }
  }

  @media (max-width: 600px) {
    .container {
      flex-direction: column;
      width: 100%;
      gap: 1rem;
    }

    .quantity-controls {
      width: 100%;
      justify-content: space-between;
      padding: 12px 16px;
      height: 52px;
    }

    .control-btn {
      font-size: var(--text-lg);
      width: 40px;
      height: 40px;
    }

    .counter-display {
      font-size: var(--text-md);
      margin: 0 24px;
    }

    .popup {
      top: 80px;
      flex-wrap: wrap;
      gap: 12px;
      padding: 16px;
    }

    .popup-text {
      flex: 1 1 0;
      min-width: 0;
    }

    .popup-checkout {
      order: 3;
      flex: 1 1 100%;
      text-align: center;
      padding: 12px 20px;
    }
  }
  @media (max-width: 380px) {
    .quantity-controls {
      padding: 8px 4px;
      height: 45px;
    }

    .control-btn {
      font-size: var(--text-md);
      width: 32px;
      height: 32px;
    }

    .counter-display {
      margin: 0 4px;
      font-size: var(--text-base);
      min-width: 20px;
    }
  }
</style>
