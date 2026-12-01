import { redirect } from "next/navigation";

// Stran je samo še forex terminal. Stari stavni del: veja `arhiv-stave` na GitHubu.
export default function Home() {
  redirect("/forex");
}
