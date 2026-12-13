import { ConsultationCard } from "./ConsultationCard";
import { CONSULTATIONS } from "./consultations";

interface Props {
  selected: string;
  onSelect: (id: string) => void;
}

export function ConsultationSelector({
  selected,
  onSelect,
}: Props) {
  return (
    <section className="space-y-8">
      <div className="text-center">
        <p className="font-semibold uppercase tracking-[0.3em] text-yellow-500">
          STEP 1
        </p>

        <h2 className="mt-3 text-1xl font-bold">
          Choose Your Consultation
        </h2>

        <p className="mt-4 text-slate-600">
          Select the consultation that best matches your
          requirements.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {CONSULTATIONS.map((consultation) => (
          <ConsultationCard
            key={consultation.id}
            title={consultation.title}
            description={consultation.description}
            duration={consultation.duration}
            price={consultation.price}
            popular={consultation.popular}
            selected={selected === consultation.id}
            onClick={() => onSelect(consultation.id)}
          />
        ))}
      </div>
    </section>
  );
}
