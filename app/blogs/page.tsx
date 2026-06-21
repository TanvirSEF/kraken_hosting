import { redirect } from "next/navigation";
import { headers } from "next/headers";

/**
 * /blogs has no listing page. Redirect to the page the user came from (if same origin)
 * or to /domain as the default.
 */
export default async function BlogsIndexPage() {
    const headersList = await headers();
    const referer = headersList.get("referer");

    if (referer) {
        try {
            const url = new URL(referer);
            const pathname = url.pathname;
            // Only redirect back if it's our site and not already /blogs
            if (pathname && pathname !== "/blogs" && !pathname.startsWith("/blogs/")) {
                redirect(referer);
            }
        } catch {
            // Invalid referer URL, fall through to default
        }
    }

    redirect("/domain");
}
