<script lang="ts">
	import Collection from '$lib/Collection.svelte';
	import CollectionForm from '$lib/CollectionForm.svelte';

	function addCollection(title: string, description: string) {
		collections.push({
			id: Math.max(...collections.map((c) => c.id), 0) + 1,
			title: title,
			description: description
		});
	}

	function updateCollection(id: number, title: string, description: string) {
		collections = collections.map((c) => {
			if (c.id === id) {
				return {
					...c,
					title,
					description
				};
			}
			return c;
		});
	}

	const title = 'My collection';
	const description = 'A place to keep all my stuff';

	type CollectionData = {
		id: number;
		title: string;
		description: string;
	};

	let collections = $state<CollectionData[]>([
		{
			id: 1,
			title: 'Movies',
			description: 'Movies i want to watch'
		},
		{
			id: 2,
			title: 'Games',
			description: 'Games i want to play'
		},
		{
			id: 3,
			title: 'Books',
			description: 'Books i want to read'
		}
	]);

	let count = $derived(collections.length);
</script>

<h1>{title}</h1>
<p>{description}</p>

<CollectionForm onCreate={addCollection} />

<p>Collection count: {count}</p>

{#each collections as c (c.id)}
	<Collection
		id={c.id}
		title={c.title}
		description={c.description}
		onDelete={() => (collections = collections.filter((c1) => c1.id !== c.id))}
		onUpdate={(title, description) => updateCollection(c.id, title, description)}
	/>
{/each}
