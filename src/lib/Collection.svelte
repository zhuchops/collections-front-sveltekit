<script lang="ts">
    import { resolve } from '$app/paths';

    type Props = {
        id: number,
        title: string,
        description: string,
        onDelete: () => void,
        onUpdate: (title: string, description: string) => void
    }
    
    let { id, title, description, onDelete, onUpdate }: Props = $props()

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
        editing = false;
    }
</script>

<div>
    {#if editing}
        <p>Editing...</p> 
        <label>
            Title
            <input bind:value={editTitle} />
        </label>

        <label>
            Description
            <input bind:value={editDescription} />
        </label>
        <button onclick={save}>[Submit]</button>
        <button onclick={() => {editing=false}}>[Cancel]</button>
    {:else}
        <a href={resolve(`/collections/${id}`)}>
            <h2>{title}</h2>
        </a>
        <p>{description}</p>
        <button onclick={startEditing}>
            [Edit]
        </button>
        <button onclick={onDelete}>
            [Delete]
        </button>
    {/if}
</div>