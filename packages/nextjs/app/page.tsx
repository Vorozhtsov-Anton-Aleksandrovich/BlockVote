import Link from "next/link";

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto p-10">
      <p className="text-primary font-bold">BLOCKVOTE / WEB3</p>
      <h1 className="text-5xl font-bold my-6">Голос каждого имеет значение</h1>
      <p className="text-lg">
        Прозрачное голосование о внедрении блокчейн-технологий в образование. Один адрес — один голос.
      </p>
      <div className="flex gap-4 mt-8">
        <Link className="btn btn-primary" href="/vote">
          Голосовать
        </Link>
        <Link className="btn btn-outline" href="/results">
          Результаты
        </Link>
      </div>
    </main>
  );
}
