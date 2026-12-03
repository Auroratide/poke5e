export function fakeKey(length = 12) {
	return crypto.randomUUID().replaceAll("-", "").slice(0, length)
}
