<script lang="ts">
	import { resolve } from '$app/paths';

	type Props = {
        colId: number;
		id: number;
		title: string;
		description: string;
		onDelete: () => void;
		onUpdate: (title: string, description: string) => void;
	};

	let { colId, id, title, description, onDelete, onUpdate }: Props = $props();

	let editing = $state(false);
	let editTitle = $state('');
	let editDescription = $state('');
    
    function startEditing() {
        editing = true;
        editTitle = title;
        editDescription = description;
    }
    
    function save() {
        if (!editTitle.trim()) {
            return;
        }
        onUpdate(editTitle, editDescription);
        cancel();
    }

    function cancel() {
        editing = false;
        editTitle = '';
        editDescription = '';
    }
</script>

<div>
	{#if editing}
        <h2>Editing...</h2>
        <label>Title
            <input bind:value={editTitle} />
        </label>
        <label>Description
            <input bind:value={editDescription} />
        </label>
        <button onclick={save}> [Confirm] </button>
        <button onclick={cancel}> [Cancel] </button>
    {:else}
        <a href={resolve(`/collections/${colId}/cards/${id}`)}>
            <h2>{title}</h2>
        </a>
        <p>{description}</p>
        <button onclick={startEditing}> [Edit] </button>
        <button onclick={onDelete}> [Delete] </button>
	{/if}
</div>
