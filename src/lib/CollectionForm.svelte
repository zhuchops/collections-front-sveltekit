<script lang="ts">
	type Props = {
		onCreate: (title: string, description: string) => void;
	};

	let { onCreate }: Props = $props();

	let title = $state('');
	let description = $state('');
</script>

<label>
	Title
	<input bind:value={title} />
</label>

<label>
	Description
	<input bind:value={description} />
</label>

<button
	onclick={() => {
		if (!title.trim()) {
			return;
		}
		onCreate(title, description);
		title = '';
		description = '';
	}}
>
	Add
</button>
