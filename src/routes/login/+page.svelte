<script lang="ts">
	let email = $state('');
	let password = $state('');
	let error = $state('');
	let loading = $state(false);

	async function login() {
		error = '';
		loading = true;

		try {
			const response = await fetch(`http://localhost:8080/api/auth/login`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				credentials: 'include',
				body: JSON.stringify({
					email,
					password
				})
			});

			if (!response.ok) {
				const data = await response.json();
				error = data.message ?? 'Login failed';
				return;
			}
			window.location.href = '/collections';
		} catch {
			error = 'Something went wrong';
		} finally {
			loading = false;
		}
	}
</script>

<h1>Login</h1>

<form
	onsubmit={(event) => {
		event.preventDefault();
		login();
	}}
>
	<label>
		Email
		<input type="email" bind:value={email} required />
	</label>
	<label>
		Password
		<input type="password" bind:value={password} required />
	</label>
	<button type="submit" disabled={loading}>
		{loading ? 'Logging in...' : 'Login'}
	</button>
</form>

{#if error}
	<p>{error}</p>
{/if}
