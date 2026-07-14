import { redirect } from "next/navigation"

// About content now lives at "/" (the site's main landing page); this route
// stays as a working alias for anything that still links to /about directly.
export default function AboutPage() {
  redirect("/")
}
