<script lang="ts">
  import { goto } from '$app/navigation';
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  import { onMount } from 'svelte';

  let colId = Number(page.params.colId);
  let cardId = Number(page.params.cardId);

  let title = $state('');
  let description = $state('');

  let cardLoading = $state(true);
  let cardLoadingError = $state('');

  async function loadCard() {
    const res = await fetch(
      `http://localhost:8080/api/users/me/collections/${colId}/cards/${cardId}`,
      {
        credentials: 'include'
      }
    );
    if (!res.ok) {
      cardLoadingError = 'Cannot load card';
      return;
    }
    const data = await res.json();

    title = data.title;
    description = data.description;
  }

  onMount(async () => {
    cardLoading = true;
    try {
      await loadCard();
    } catch {
      cardLoadingError = 'Something went wrong';
    } finally {
      cardLoading = false;
    }
  });

  let editing = $state(false);
  let editingTitle = $state('');
  let editingDescription = $state('');
  let submitting = $state(false);
  let inlineError = $state('');

  function startEditing() {
    editing = true;
    editingTitle = title;
    editingDescription = description;
  }

  function cancelEditing() {
    editing = false;
  }

  async function submit() {
    submitting = true;
    try {
      const res = await fetch(
        `http://localhost:8080/api/users/me/collections/${colId}/cards/${cardId}`,
        {
          method: 'PATCH',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title: editingTitle, description: editingDescription })
        }
      );

      if (!res.ok) {
        inlineError = 'Failed to submit';
        return;
      }

      const data = await res.json();
      title = data.title;
      description = data.description;
    } catch {
      inlineError = 'Something went wrong';
    } finally {
      submitting = false;
      editing = false;
    }
  }

  let deleting = $state(false);

  async function onDelete() {
    deleting = true;
    try {
      const res = await fetch(
        `http://localhost:8080/api/users/me/collections/${colId}/cards/${cardId}`,
        {
          method: 'DELETE',
          credentials: 'include'
        }
      );

      if (!res.ok) {
        inlineError = 'Failed to delete card';
        return;
      }
      goto(resolve('/collections/[colId]', { colId: String(colId) }));
    } catch {
      inlineError = 'Something went wrong';
    } finally {
      deleting = false;
    }
  }
</script>

{#if cardLoading}
  <h1>Loading...</h1>
{:else if cardLoadingError}
  <h1>{cardLoadingError}</h1>
{:else}
  <h1>{title}</h1>
  <p>{description}</p>
  {#if editing}
    <form onsubmit={submit}>
      <label
        >Title
        <input bind:value={editingTitle} required />
      </label>
      <label
        >Description
        <input bind:value={editingDescription} required />
      </label>
      <button type="submit" disabled={submitting}>[Submit]</button>
      <button type="button" onclick={cancelEditing} disabled={submitting}>[Cancel]</button>
      {#if inlineError}
        <p>{inlineError}</p>
      {/if}
    </form>
  {:else}
    <button onclick={startEditing}>[Edit]</button>
    <button onclick={onDelete}>[Delete]</button>
  {/if}
{/if}
