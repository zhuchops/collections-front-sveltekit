<script lang="ts">
  import { page } from '$app/state';
  import Card from '$lib/Card.svelte';
  import { onMount } from 'svelte';

  type CardData = {
    id: number;
    title: string;
    description: string;
  };

  type Collection = {
    id: number;
    title: string;
    description: string;
  };

  let id = $derived(Number(page.params.id));

  let collection = $state<Collection>();
  let cards = $state<CardData[]>([]);

  let loading = $state(true);
  let error = $state('');

  let adding = $state(false);
  let addingLoading = $state(false);
  let inlineError = $state('');
  let titleAdding = $state('');
  let descriptionAdding = $state('');

  async function loadCollection() {
    const res = await fetch(`http://localhost:8080/api/users/me/collections/${id}`, {
      credentials: 'include'
    });

    if (!res.ok) {
      error = 'Failed to load collection';
      return;
    }

    collection = await res.json();
  }

  async function loadCards() {
    const res = await fetch(`http://localhost:8080/api/users/me/collections/${id}/cards`, {
      credentials: 'include'
    });

    if (!res.ok) {
      if (res.status === 404) {
        cards = [];
        return;
      }
      error = 'Failed to load cards';
      return;
    }

    cards = await res.json();
  }

  onMount(async () => {
    loading = true;
    try {
      loadCollection();
      loadCards();
    } catch {
      error = 'Something went wrong';
    } finally {
      loading = false;
    }
  });

  async function deleteCard(cardId: number) {
    await fetch(`http://localhost:8080/api/users/me/collections/${id}/cards/${cardId}`, {
      method: 'DELETE',
      credentials: 'include'
    });

    cards = cards.filter((card) => card.id === cardId);
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async function updateCard(cardId: number, title: string, description: string) {}

  async function startAdding() {
    adding = true;
    inlineError = '';
    titleAdding = '';
    descriptionAdding = '';
  }

  async function onAdd() {
    addingLoading = true;
    try {
      const res = await fetch(`http://localhost:8080/api/users/me/collections/${id}/cards`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: titleAdding,
          description: descriptionAdding
        })
      });

      if (!res.ok) {
        inlineError = 'Failed to add card';
      }

      const data = await res.json();

      adding = false;
      cards.push({ title: data.title, description: data.description, id: data.id });
    } catch {
      inlineError = 'Something went wrong';
    } finally {
      addingLoading = false;
    }
  }

  async function cancelAdding() {
    adding = false;
    inlineError = '';
  }
</script>

{#if error}
  <h1>{error}</h1>
{:else if loading}
  <h1>Loading...</h1>
{:else}
  {#if collection}
    <h1>{collection.title}</h1>
    <p>{collection.description}</p>
    {#if !adding}
      <button onclick={startAdding}>[Add]</button>
    {:else}
      <form
        onsubmit={(e) => {
          e.preventDefault();
          onAdd();
        }}
      >
        <label
          >Title
          <input bind:value={titleAdding} required />
        </label>
        <label
          >Description
          <input bind:value={descriptionAdding} required />
        </label>
        <button disabled={addingLoading}>[Submit]</button>
        <button type="button" disabled={addingLoading} onclick={cancelAdding}>[Cancel]</button>
      </form>
    {/if}
    {#if inlineError}
      <p>{inlineError}</p>
    {/if}
    {#each cards as card (card.id)}
      <Card
        colId={collection.id}
        id={card.id}
        title={card.title}
        description={card.description}
        onDelete={() => {
          deleteCard(card.id);
        }}
        onUpdate={(title, description) => {
          updateCard(card.id, title, description);
        }}
      />
    {/each}
  {:else}
    <h1>Collection not found</h1>
  {/if}
{/if}
