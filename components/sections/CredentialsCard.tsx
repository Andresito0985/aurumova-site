interface CredentialsCardProps {
  name: string;
  credential: string;
  role: string;
  details: readonly string[];
  focus: string;
  scopeNote: string;
}

export default function CredentialsCard({
  name,
  credential,
  role,
  details,
  focus,
  scopeNote,
}: CredentialsCardProps) {
  return (
    <article className="rounded-lg border border-[#E6E0D5] bg-white p-5">
      <p className="text-xs font-semibold uppercase text-[#7A5A12]">{credential}</p>
      <h3 className="mt-2 text-xl font-semibold leading-tight text-[#171717]">{name}</h3>
      <p className="mt-3 text-sm font-semibold leading-relaxed text-[#171717]">{role}</p>
      <p className="mt-3 text-sm leading-relaxed text-[#68645D]">{focus}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {details.map((detail) => (
          <span
            key={detail}
            className="rounded-full border border-[#E6E0D5] bg-[#F7F5F0] px-3 py-1 text-xs font-medium text-[#171717]"
          >
            {detail}
          </span>
        ))}
      </div>
      <p className="mt-5 border-t border-[#E6E0D5] pt-4 text-xs leading-relaxed text-[#68645D]">
        {scopeNote}
      </p>
    </article>
  );
}
