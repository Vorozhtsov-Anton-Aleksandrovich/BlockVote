"use client";
import Link from "next/link";
import { useScaffoldReadContract } from "~~/hooks/scaffold-eth";

export default function Results() {
  const { data, error, isLoading } = useScaffoldReadContract({ contractName: "BlockVote", functionName: "getResults" });
  const yes = data?.[0] ?? 0n,
    no = data?.[1] ?? 0n,
    total = yes + no;
  return (
    <main className="max-w-3xl mx-auto p-8">
      <Link href="/" className="link">
        BlockVote / Главная
      </Link>
      <h1 className="text-4xl font-bold my-6">Результаты голосования</h1>
      {isLoading ? (
        <p>Загрузка…</p>
      ) : error || !data ? (
        <p>Данные недоступны. Проверьте сеть и контракт.</p>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["За", yes],
              ["Против", no],
            ].map(([label, count]) => {
              const n = count as bigint;
              const pct = total === 0n ? 0 : Number((n * 100n) / total);
              return (
                <div key={String(label)} className="card bg-base-200 p-6">
                  <h2>{String(label)}</h2>
                  <p className="text-4xl font-bold">{pct}%</p>
                  <progress className="progress progress-primary" value={pct} max={100} />
                  <p>{n.toString()} голосов</p>
                </div>
              );
            })}
          </div>
          <p className="my-6">Всего: {total.toString()}</p>
        </>
      )}
      <Link className="btn btn-primary" href="/vote">
        К голосованию
      </Link>
    </main>
  );
}
