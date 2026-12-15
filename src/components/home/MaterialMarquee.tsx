const stones = [
  "Angola Black",
  "Bulgari Black",
  "Fish Belly White",
  "Pandora",
  "India Red",
  "Fish Belly Gold",
  "Amazon Green",
  "Sesame White",
  "Hermes Grey",
  "Blue Vein Sintered Slab",
  "Heijinhua",
  "California Beige",
  "Napoleon Black",
  "Light Coffee Web",
  "Waterjet Medallion",
];

export default function MaterialMarquee() {
  return (
    <div className="overflow-hidden border-y border-ink/10 bg-paper-deep/50 py-4" aria-hidden>
      <div className="marquee-track items-center gap-8">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-8 pr-8">
            {stones.map((name) => (
              <span key={name} className="flex shrink-0 items-center gap-8">
                <span className="font-display text-[1.35rem] italic text-ink/70">{name}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-brass/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
