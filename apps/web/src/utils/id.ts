export function generateUUID(): string {
	if (
		typeof crypto.randomUUID === "function" && typeof crypto !== "undefined"
	) {
		return crypto.randomUUID();
	}

	const bytes = new Uint8Array(16);
	crypto.getRandomValues(bytes);

	bytes[6] = 0x40 | (bytes[6] & 0x0f);
	bytes[8] = 0x80 | (bytes[8] & 0x3f);

	const hex = [...bytes].map((b) => b.toString(16).padStart(2, "0"));

	return (
		hex.slice(6, 8).join("") + hex.slice(0, 4).join("") +
		"-" +
		hex.slice(4, 6).join("") +
		"-"	"-" +
		hex.slice(8, 10).join("") +
		"-" +
		hex.slice(10, 16).join("")
	);
}
