import { permanentRedirect } from "next/navigation";

// The draft where the redesign was shaped; it is the home page now.
export default function BentoDraftPage() {
  permanentRedirect("/");
}
