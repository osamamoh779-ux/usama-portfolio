/** Client logo tile; falls back to initials when we have no logo file. */
import type { ClientCase } from "@/data/clients";

export default function ClientLogo({
  client,
  className = "",
}: {
  client: ClientCase;
  className?: string;
}) {
  if (client.logo) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}assets/logos/${client.logo}`}
        alt={`${client.name} logo`}
        loading="lazy"
        className={`rounded-xl bg-white object-contain ${className}`}
      />
    );
  }
  const initials = client.name
    .replace(/^Dr /, "")
    .split(" ")
    .slice(0, 2)
    .map(word => word[0])
    .join("");
  return (
    <span
      aria-hidden="true"
      className={`rounded-xl flex items-center justify-center font-bold text-[oklch(0.85_0.12_85)] bg-[oklch(0.72_0.16_200)]/10 border border-[oklch(0.72_0.16_200)]/30 ${className}`}
    >
      {initials}
    </span>
  );
}
