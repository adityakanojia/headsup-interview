import type { DataInterface } from "@/types/DataInterface";

type CardComponentProps = {
  card: DataInterface;
};

const CardComponent = ({ card }: CardComponentProps) => {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-slate-900">{card.name}</h2>
        <p className="text-sm text-slate-600">{card.title}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {card.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
};

export default CardComponent;
