import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { questions, type Style } from "@/data/questions";

type Props = {
  index: number;
  selected?: Style;
  onSelect: (style: Style) => void;
};

export function QuestionCard({ index, selected, onSelect }: Props) {
  const question = questions[index];

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-300 motion-reduce:animate-none">
      <h2 className="text-2xl font-extrabold">{question.text}</h2>
      <RadioGroup
        aria-label={question.text}
        value={selected ?? ""}
        onValueChange={(value) => onSelect(value as Style)}
        className="mt-6 gap-3"
      >
        {question.options.map((option) => (
          <Label
            key={option.style}
            className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 text-base leading-snug transition ${
              selected === option.style
                ? "border-violet-600 bg-violet-50"
                : "border-slate-200 bg-white hover:border-violet-300"
            }`}
          >
            <RadioGroupItem value={option.style} />
            {option.label}
          </Label>
        ))}
      </RadioGroup>
    </div>
  );
}
