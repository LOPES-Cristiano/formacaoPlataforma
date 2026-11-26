function urlExternaSegura(rawUrl) {
  try {
    const u = new URL(rawUrl);
    if (u.protocol !== "https:") return false;
    const h = u.hostname.toLowerCase();
    if (
      h === "localhost" ||
      h === "127.0.0.1" ||
      h === "169.254.169.254" ||
      h.startsWith("10.") ||
      h.startsWith("192.168.")
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

const urls = [
  "https://api.github.com/users",
  "http://169.254.169.254/latest/meta-data/",
  "https://localhost/admin",
  "http://127.0.0.1:8080",
  "file:///etc/passwd",
];

for (const u of urls) {
  console.log(`${u} -> ${urlExternaSegura(u) ? "PERMITIDO" : "BLOQUEADO"}`);
}
