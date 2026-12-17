import { profile } from "@/content/profile";
import { Container } from "./SectionHeader";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-serif text-[1.1rem]">{profile.name}</p>
        <p className="label">
          Electrical Engineering · {profile.universityShort} · {profile.location}
        </p>
        <p className="label">© {new Date().getFullYear()}</p>
      </Container>
    </footer>
  );
}
