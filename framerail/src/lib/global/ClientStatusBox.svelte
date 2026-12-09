<script lang="ts">
  import { page } from "$app/state"
  import { goto, invalidateAll } from "$app/navigation"
  import { resolve } from "$app/paths"
  import { deserialize } from "$app/forms"
  import { errorPopupState, pageLayoutState } from "$lib/stores.svelte"
  import { Layout, ToastType } from "$lib/types"
  import Sprite from "$lib/component/Sprite.svelte"
  import { toast } from "$lib/component/scripts/toasts"
  import DefaultAvatar from "$assets/default-avatar.png"

  let showDropdown = $state(false)
  let sessionData = $derived(page.data?.user_session)
  let i18n = $derived(page.data?.internationalization ?? page.error?.internationalization)

  async function tryLogout() {
    const res = await fetch(`/-/logout?/logout`, {
      method: "POST",
      body: new FormData()
    }).then((res) => res.text())

    const result = deserialize<
      { success: boolean },
      { message: string; code: string; data: Record<string, unknown> }
    >(res)

    if (result.type === "success" && result.data?.success) {
      toast(ToastType.Success, i18n!["logout.toast"]!)
      await invalidateAll()
    } else if (result.type === "failure") {
      errorPopupState.current = {
        state: true,
        message: result.data?.message ?? null,
        data: result.data?.data
      }
    }
  }

  function clickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement
    if (
      showDropdown &&
      !target.matches(
        ".action-button.user, .action-button.user *, #account-options, #account-options *"
      )
    ) {
      showDropdown = false
    }
  }
  const escKeydown = (event: KeyboardEvent) => {
    if (showDropdown && event.code.toLowerCase() === "escape") showDropdown = false
  }
  $effect(() => {
    window.addEventListener("keydown", escKeydown)
    window.addEventListener("click", clickOutside)
    return () => {
      window.removeEventListener("keydown", escKeydown)
      window.removeEventListener("click", clickOutside)
    }
  })
</script>

{#if pageLayoutState.current === Layout.WIKIDOT}
  {#if sessionData}
    <span class="printuser"
      ><a href={resolve(`/-/user/${sessionData.user.slug}`, {})}
        >{#if sessionData.user.avatar_s3_hash}<img
            class="small"
            alt={sessionData.user.name}
            src={`https://${page.data?.site_file_domain}/-/avatar/${sessionData.user.user_id}`}
          />{:else}<img
            class="small"
            alt={sessionData.user.name}
            src={DefaultAvatar}
          />{/if}{sessionData.user.name}</a
      ></span
    >
    |
    <a id="my-account" href={resolve("/-/user", {})}>{i18n?.["my-account"]}</a>
    <!-- svelte-ignore a11y_invalid_attribute -->
    <a
      id="account-topbutton"
      href="javascript:;"
      onclick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        showDropdown = true
      }}>▼</a
    >
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      id="account-options"
      style:display={showDropdown ? "block" : null}
      onmouseleave={() => {
        showDropdown = false
      }}
    >
      <ul>
        <li>
          <!-- svelte-ignore a11y_invalid_attribute -->
          <a href="javascript:;">{i18n?.dashboard}</a>
        </li>
        <li>
          <a href={resolve("/-/user", {})}>{i18n?.profile}</a>
        </li>
        <li>
          <!-- svelte-ignore a11y_invalid_attribute -->
          <a href="javascript:;">{i18n?.notifications}</a>
        </li>
        <li>
          <!-- svelte-ignore a11y_invalid_attribute -->
          <a href="javascript:;">{i18n?.messages}</a>
        </li>
        <li>
          <!-- svelte-ignore a11y_invalid_attribute -->
          <a href="javascript:;">{i18n?.help}</a>
        </li>
        <li>
          <!-- svelte-ignore a11y_invalid_attribute -->
          <a href={resolve("/-/settings", {})}>{i18n?.settings}</a>
        </li>
        <li>
          <!-- svelte-ignore a11y_invalid_attribute -->
          <a href="javascript:;" onclick={tryLogout}>{i18n?.logout}</a>
        </li>
      </ul>
    </div>
  {:else}
    <a
      class="login-status-create-account btn"
      href={resolve("/-/register?redirect=[[redirect]]", {
        redirect:
          page.url.pathname?.length > 1
            ? page.url.pathname?.substring(1)
            : (page.params.slug ?? page.data.page?.slug)
      })}>{i18n?.["create-account"]}</a
    >
    <span>{i18n?.or}</span>
    <a
      class="login-status-sign-in btn btn-primary"
      href={resolve("/-/login?redirect=[[redirect]]", {
        redirect:
          page.url.pathname?.length > 1
            ? page.url.pathname?.substring(1)
            : (page.params.slug ?? page.data.page?.slug)
      })}>{i18n?.login}</a
    >
  {/if}
{:else if pageLayoutState.current === Layout.WIKIJUMP}
  {#if sessionData}
    <div class="card separated">
      <button class="action-button clickable notification"><Sprite i="wj-bell" /></button>
      <button
        class="action-button clickable user"
        onclick={() => {
          showDropdown = true
        }}
        ><div class="user-avatar-container">
          <div class="user-avatar">
            {#if sessionData.user.avatar_s3_hash}
              <img
                alt={sessionData.user.name}
                src={`https://${page.data?.site_file_domain}/-/avatar/${sessionData.user.user_id}`}
              />
            {:else}
              <img class="small" alt={sessionData.user.name} src={DefaultAvatar} />
            {/if}
          </div>
        </div>
        {sessionData.user.name}<Sprite i="wj-downarrow" /></button
      >
    </div>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      id="account-options"
      class="dropdown card"
      class:hidden={!showDropdown}
      onmouseleave={() => {
        showDropdown = false
      }}
    >
      <!-- <Sprite i="wj-downarrow" /> -->
      <div class="arrow-up"></div>
      <ul>
        <li class="user">
          <div class="user-avatar-container">
            <div class="user-avatar">
              {#if sessionData.user.avatar_s3_hash}
                <img
                  alt={sessionData.user.name}
                  src={`https://${page.data?.site_file_domain}/-/avatar/${sessionData.user.user_id}`}
                />
              {:else}
                <img class="small" alt={sessionData.user.name} src={DefaultAvatar} />
              {/if}
            </div>
          </div>
          {sessionData.user.name}
        </li>
        <hr />
        <li>
          <!-- svelte-ignore a11y_invalid_attribute -->
          <a href="javascript:;">{i18n?.dashboard}</a>
        </li>
        <li>
          <a href={resolve("/-/user", {})}>{i18n?.profile}</a>
        </li>
        <li>
          <!-- svelte-ignore a11y_invalid_attribute -->
          <a href="javascript:;">{i18n?.notifications}</a>
        </li>
        <li>
          <!-- svelte-ignore a11y_invalid_attribute -->
          <a href="javascript:;">{i18n?.messages}</a>
        </li>
        <hr />
        <li>
          <!-- svelte-ignore a11y_invalid_attribute -->
          <a href="javascript:;">{i18n?.help}</a>
        </li>
        <li>
          <!-- svelte-ignore a11y_invalid_attribute -->
          <a href={resolve("/-/settings", {})}>{i18n?.settings}</a>
        </li>
        <hr />
        <li>
          <!-- svelte-ignore a11y_invalid_attribute -->
          <a href="javascript:;" onclick={tryLogout}>{i18n?.logout}</a>
        </li>
      </ul>
    </div>
  {:else}
    <div class="card separated">
      <button
        class="action-button clickable login"
        onclick={() => {
          goto(
            resolve("/-/login?redirect=[[redirect]]", {
              redirect:
                page.url.pathname?.length > 1
                  ? page.url.pathname?.substring(1)
                  : (page.params.slug ?? page.data.page?.slug)
            }),
            {}
          )
        }}><Sprite i="wj-login" />{i18n?.login}</button
      >
      <button
        class="action-button clickable create-account"
        onclick={() => {
          goto(
            resolve("/-/register?redirect=[[redirect]]", {
              redirect:
                page.url.pathname?.length > 1
                  ? page.url.pathname?.substring(1)
                  : (page.params.slug ?? page.data.page?.slug)
            }),
            {}
          )
        }}><Sprite i="wj-person-add" />{i18n?.["create-account"]}</button
      >
    </div>
  {/if}
{/if}

<!-- svelte-ignore css_unused_selector -->
<style global lang="scss">
  .client-status {
    .card {
      box-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);
      color: var(--dark-theme-text);
    }

    .action-button {
      display: inline-flex;
      flex-direction: row;
      gap: 0.5em;
      align-items: center;
      justify-content: center;
      padding: 0.7em;
      font-family: var(--font-display);
      font-size: var(--size-action-button-font);
      font-weight: 550;
      color: var(--dark-theme-text);
      background-color: unset;
      border: 0;

      &:hover {
        background-color: var(--col-dark-background-dim);
      }
      &:first-child {
        border-radius: var(--size-border-radius) 0 0 var(--size-border-radius);
      }
      &:last-child {
        border-radius: 0 var(--size-border-radius) var(--size-border-radius) 0;
      }

      &.user > svg {
        width: calc(var(--size-svg) / 2);
        height: calc(var(--size-svg) / 2);
      }

      svg {
        display: flex;
        align-items: center;
        justify-content: center;
        width: var(--size-svg);
        height: var(--size-svg);
      }
    }
  }

  #account-topbutton {
    user-select: none;
  }

  .user-avatar-container {
    display: flex;
    align-items: center;
    justify-content: center;

    .user-avatar {
      display: flex;
      align-items: center;
      justify-content: center;
      width: calc(var(--size-svg) - 2px);
      height: calc(var(--size-svg) - 2px);
      background-color: var(--black);
      border: 1px solid var(--black);
      border-radius: 0 1px 1px 0;

      img {
        width: auto;
        max-width: 100%;
        height: auto;
        max-height: 100%;
      }
    }
  }

  .dropdown {
    position: absolute;
    top: calc(100% + 1em);
    right: -1px;
    min-width: 100%;

    > svg {
      position: absolute;
      top: 0;
      right: 0.7em;
      width: calc(var(--size-svg) / 2);
      height: auto;
      color: var(--col-dark-background);
      transform: translateY(-75%) scaleY(-1);
    }

    > .arrow-up {
      position: absolute;
      top: 0;
      right: 0.55em;

      width: 0;
      height: 0;
      border-right: calc(var(--size-svg) / 3) solid transparent;
      border-bottom: calc(var(--size-svg) / 3) solid var(--col-dark-background);
      border-left: calc(var(--size-svg) / 3) solid transparent;
      transform: translateY(-100%);
    }

    ul {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      justify-content: stretch;
      width: 100%;
      height: 100%;
      padding-left: unset;
      margin: 0;
      list-style-type: none;

      li {
        &:first-child {
          padding: 0.7em 0.7em 0.25em;
          border-radius: var(--size-border-radius) var(--size-border-radius) 0 0;
        }

        &:last-child {
          border-radius: 0 0 var(--size-border-radius) var(--size-border-radius);
          a {
            padding: 0.25em 0.7em 0.7em;
          }
        }

        &:hover {
          background-color: var(--col-dark-background-dim);
        }

        a {
          display: block;
          width: 100%;
          height: 100%;
          padding: 0.25em 0.7em;
          font-family: var(--font-display);
          font-size: var(--size-body-font);
          font-weight: bold;
          color: var(--dark-theme-text);
          text-decoration: none;
        }
      }

      hr {
        width: calc(100% - 1.4em);
        margin-top: 0.25em;
        margin-bottom: 0.25em;
      }
    }

    .user {
      display: flex;
      gap: 0.5em;
    }
  }
</style>
