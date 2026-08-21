export type User = {
	username: string;
	email: string;
};

export async function getCurrentUser(): Promise<User | null> {
	const response = await fetch(`http://localhost:8080/api/users/me`, {
		credentials: 'include'
	});

	if (response.status === 401) {
		return null;
	}

	if (!response.ok) {
		throw new Error('Failed to get current user');
	}

	return response.json();
}
