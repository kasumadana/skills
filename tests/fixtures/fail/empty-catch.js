export async function loadUser() {
  try {
    const res = await fetch('/api/user');
    return await res.json();
  } catch (e) {}
}
