// which pages each role may open (the server enforces this too)
export function allowedPages(role) {
  if (role === "admin") return ["admin", "donor", "ngo", "volunteer", "dashboard"];
  return [role, "dashboard"];
}
