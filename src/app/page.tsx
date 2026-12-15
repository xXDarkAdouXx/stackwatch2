import Link from "next/link";

export default function Home() {
  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-semibold">Votre veille commence par votre code</h1>
      <p className="max-w-2xl text-foreground/70">
        Collez un package.json ou un requirements.txt pour savoir quelles dépendances mettre à jour,
        choisissez une stack pour votre prochain projet, ou explorez le catalogue des technos.
      </p>
      <Link
        href="/analyse"
        className="inline-block rounded-md bg-foreground px-4 py-2 text-background"
      >
        Analyser mes dépendances
      </Link>
    </section>
  );
}
