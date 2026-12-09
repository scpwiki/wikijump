<script lang="ts">
  let { header, topBar, sideBar, clientStatus, content, footer, license } = $props()
</script>

<div id="skrollr-body">
  <!-- svelte-ignore a11y_consider_explicit_label -->
  <a name="page-top"></a>
  <div id="container-wrap-wrap">
    <div id="container-wrap">
      <div id="container">
        <div id="header">
          {@render header?.()}
          <div id="top-bar">
            {@render topBar?.()}
          </div>
          <div id="login-status">
            {@render clientStatus?.()}
          </div>
          <div id="header-extra-div-1"><span></span></div>
          <div id="header-extra-div-2"><span></span></div>
          <div id="header-extra-div-3"><span></span></div>
        </div>
        <div id="content-wrap">
          <div id="side-bar">
            {@render sideBar?.()}
          </div>
          <div id="main-content">
            <div id="action-area-top"></div>
            {@render content?.()}
          </div>
        </div>
        <div id="footer">
          {@render footer?.()}
        </div>
        <div id="license-area" class="license-area">
          {@render license?.()}
        </div>
        <div id="extrac-div-1"><span></span></div>
        <div id="extrac-div-2"><span></span></div>
        <div id="extrac-div-3"><span></span></div>
      </div>
      <div id="extra-div-1"><span></span></div>
      <div id="extra-div-2"><span></span></div>
      <div id="extra-div-3"><span></span></div>
      <div id="extra-div-4"><span></span></div>
      <div id="extra-div-5"><span></span></div>
      <div id="extra-div-6"><span></span></div>
    </div>
  </div>
</div>

<!-- Ignoring the styling as being a theme it will inevitably style other elements in the entire layout -->
<!-- svelte-ignore css_unused_selector -->
<style global lang="scss">
  $tablet-max-width: 767px;

  :root {
    /* Fallback colors */
    --light-theme-text: #111;
    --light-theme-background: #fff;
    --light-theme-border: #0006;
    --light-theme-mild-text: #f0f0f0;
    --light-theme-accent: #0066cc;

    --dark-theme-text: #b6c2cf;
    --dark-theme-background: #222;
    --dark-theme-border: #b6c2cf;
    --dark-theme-mild-text: #bbb;
    --dark-theme-accent: #44aaff;

    --error: #b42d0a;
    --col-accent-1: #19a9ff;
    --col-accent-2: #0068b5;

    --text: var(--light-theme-text);
    --background: var(--light-theme-background);
    --border: var(--light-theme-border);
    --mild-text: var(--light-theme--mil-text);
    --accent: var(--light-theme-accent);
  }

  .clickable {
    cursor: pointer;
    user-select: none;

    &:disabled {
      cursor: auto;
    }
  }

  .hidden {
    display: none;
  }

  @media (prefers-color-scheme: light) {
    :root {
      /* Fallback colors */
      --text: var(--light-theme-text);
      --background: var(--light-theme-background);
      --border: var(--light-theme-border);
      --mild-text: var(--light-theme--mil-text);
      --accent: var(--light-theme-accent);
    }
  }

  @media (prefers-color-scheme: dark) {
    :root {
      /* Fallback colors */
      --text: var(--dark-theme-text);
      --background: var(--dark-theme-background);
      --border: var(--dark-theme-border);
      --mild-text: var(--light-dark--mil-text);
      --accent: var(--dark-theme-accent);
    }
  }

  @media (max-width: $tablet-max-width) {
    .header {
      height: initial;
    }
  }
</style>
