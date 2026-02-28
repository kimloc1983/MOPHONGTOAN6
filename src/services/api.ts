import { User } from './types';

export const login = async (username: string, name: string, avatar: string, role: string = 'student'): Promise<User> => {
  const res = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, name, avatar, role }),
  });
  return res.json();
};

export const getUsers = async (): Promise<User[]> => {
  const res = await fetch('/api/users');
  return res.json();
};

export const deleteUser = async (id: number) => {
  await fetch(`/api/users/${id}`, { method: 'DELETE' });
};

export const updateUser = async (id: number, data: Partial<User>) => {
  await fetch(`/api/users/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
};
