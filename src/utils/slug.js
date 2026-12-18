// Turns a title into a URL path segment, e.g. "UPayments: UStore" -> "upayments-ustore".
// Characters such as ":" must not reach the router: React Router reads ":name" as a
// URL parameter, which made several "Company: Project" pages open the same page.
export const slugify = (text) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
