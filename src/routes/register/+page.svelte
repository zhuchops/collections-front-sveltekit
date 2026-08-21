<script lang="ts">
	let email = $state('');
	let username = $state('');
	let password = $state('');
	let passwordAgain = $state('');

	let loading = $state(false);
	let error = $state('');

	export async function register() {
		error = '';
		loading = true;
		if (password !== passwordAgain) {
			error = 'Password doesnt match';
			loading = false;
			return;
		}

		try {
			const res = await fetch(`http://localhost:8080/api/auth/register`, {
				method: 'POST',
				credentials: 'include',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					email,
					username,
					password
				})
			});

			if (!res.ok) {
				const data = await res.json();
				error = data.message ?? 'Registration failed';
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

<h1>Register</h1>
<form
	onsubmit={(e) => {
		e.preventDefault();
		register();
	}}
>
	<label
		>Email
		<input type="email" bind:value={email} required />
	</label>
	<label
		>Username
		<input type="text" bind:value={username} required />
	</label>
	<label
		>Password
		<input type="password" bind:value={password} required />
	</label>
	<label
		>Password again
		<input type="password" bind:value={passwordAgain} required />
	</label>
	<button type="submit" disabled={loading}>{loading ? 'Signing up...' : 'Register'}</button>
</form>

{#if error}
	<p>{error}</p>
{/if}
