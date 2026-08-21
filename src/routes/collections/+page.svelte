<script lang="ts">
  import { resolve } from '$app/paths';
  import { onMount } from 'svelte';

  type CollectionData = {
    id: number;
    title: string;
  };
  let adding = $state(false);
  let collections = $state<CollectionData[]>([]);

  let title = $state('');
  let description = $state('');

  let loading = $state(false);

  let error = $state('');

  async function loadCollections() {
    error = '';
    loading = true;

    try {
      const res = await fetch('http://localhost:8080/api/users/me/collections', {
        credentials: 'include'
      });

      const data = await res.json();

      if (!res.ok) {
        error = data.message ?? 'Failed to load collections';
      }

      collections = data;
    } catch {
      error = 'Something went wrong';
    } finally {
      loading = false;
    }
  }

  async function addCollection() {
    error = '';
    loading = true;

    try {
      const res = await fetch('http://localhost:8080/api/users/me/collections', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description })
      });

      const data = await res.json();

      if (!res.ok) {
        error = data.message ?? 'Failed to post collection';
        return;
      }
      collections = [...collections, data];
    } catch {
      error = 'Something went wrong';
    } finally {
      loading = false;
    }
  }
  onMount(loadCollections);

  function cancel() {
    title = '';
    description = '';
    adding = false;
  }
</script>

<h1>Collections</h1>
{#if adding}
  <form
    onsubmit={(event) => {
      event.preventDefault();
      addCollection();
    }}
  >
    <label>
      Title
      <input type="text" bind:value={title} required />
    </label>
    <label>
      Description
      <input type="text" bind:value={description} required />
    </label>
    {#if loading}
      <p>Loading...</p>
    {:else}
      <button type="submit" disabled={loading}>Submit</button>
      <button type="button" onclick={cancel} disabled={loading}>Cancel</button>
    {/if}
  </form>
{:else}
  <button
    onclick={() => {
      adding = true;
    }}>[Add]</button
  >
{/if}
{#if error}
  <p>{error}</p>
{/if}
{#each collections as collection (collection.id)}
  <a href={resolve('/collections/[id]', { id: String(collection.id) })}>
    <h2>{collection.title}</h2>
  </a>
{/each}
