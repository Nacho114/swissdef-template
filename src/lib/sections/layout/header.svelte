<script lang="ts">
  import { localize } from "$lib/nav";
  import { _ } from "svelte-i18n";
  import Container from "$lib/components/container.svelte";
  import MobileHeader from "./header_mobile.svelte";
  import LOGO from "$lib/svg/logo.svelte";
  import Locale from "./locale.svelte";
  import Cart from "virtual:icons/lucide/shopping-cart"; // Clean, minimal cart
  import { cart } from "../../../store";

  // Reactive variable to check if cart has items
  $: hasItems = Object.keys($cart).length > 0;
</script>

<Container>
  <!-- Grouped content for large screens -->
  <div class="large-screen">
    <nav>
      <ul>
        <li>
          <a href={$localize("/")}>{$_("section_general_home")}</a>
          <a href={$localize("/training")}>{$_("section_general_training")}</a>
          <a href={$localize("/training/driving-licence")}
            >{$_("section_general_driving_licence")}</a
          >
          <a href={$localize("/maintenance")}
            >{$_("section_general_maintenance")}</a
          >
          <a href={$localize("/products")}>{$_("section_general_products")}</a>
          <a href={$localize("/contact")}>{$_("section_general_contact")}</a>
        </li>
      </ul>
    </nav>

    <div class="logo">
      <a href={$localize("/")}>
        <LOGO />
      </a>
    </div>

    <div class="end-section">
      <div class="cart-icon">
        <a href={$localize("/cart")} class="cart-link">
          <Cart />
          {#if hasItems}
            <span class="cart-notification"></span>
          {/if}
        </a>
      </div>
      <Locale />
    </div>
  </div>

  <!-- Content for mobile screens -->
  <div class="mobile-header">
    <MobileHeader />
  </div>
</Container>

<style>
  /* Navigation styling */

  a {
    text-decoration: none; /* Remove underline */
    color: inherit; /* Use the default text color */
    font-size: var(--text-sm);
  }

  .large-screen {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    column-gap: 24px;
    justify-content: space-between;
    align-items: center;
  }

  ul {
    padding-inline-start: 0;
  }

  li {
    display: flex;
    gap: 20px;
  }
  li a {
    white-space: nowrap;
  }
  @media (max-width: 1200px) {
    li {
      gap: 14px;
    }
  }

  nav {
    margin-top: 10px;
  }

  nav a:hover {
    text-decoration: underline;
    text-decoration-color: var(--global-color-primary);
  }

  .cart-link {
    position: relative;
    display: inline-block;
  }

  .cart-notification {
    position: absolute;
    top: -6px;
    right: -6px;
    width: 12px;
    height: 12px;
    background-color: var(--global-color-primary);
    border-radius: 50%;
    border: 2px solid white;
  }

  .cart-icon {
    color: #000; /* or whatever color matches your design */
    display: flex;
    align-items: center; /* Vertical alignment */
    width: 30px; /* Or your preferred width */
    height: 30px; /* Or your preferred height */
  }

  /* Logo styling */

  .logo {
    display: flex;
    justify-content: center;
  }

  /* Locale menu styling */

  .end-section {
    display: flex;
    gap: 1rem;
    justify-content: end;
    margin-top: 10px;
  }

  .mobile-header {
    display: none; /* Hide mobile header on large screens */
  }

  @media screen and (max-width: 1000px) {
    /* Hide large screen content */
    .large-screen {
      display: none;
    }

    /* Show mobile header */
    .mobile-header {
      display: block;
    }
  }
</style>
