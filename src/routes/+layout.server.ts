export const load = async ({ cookies, fetch }) => {
	const session = cookies.get('session');

	if (!session) {
		return {
			user: null
		};
	}

	const response = await fetch('http://localhost:8080/api/users/me', {
		headers: {
			cookie: `session=${session}`
		}
	});

	if (response.status === 401) {
		return {
			user: null
		};
	}

	if (!response.ok) {
		throw new Error('Failed to fetch current user');
	}

	const user = await response.json();
	return {
		user
	};
};
