"use client";
import { useState } from "react";
import Link from "next/link";
import { useAccount } from "wagmi";
import { useScaffoldReadContract, useScaffoldWriteContract } from "~~/hooks/scaffold-eth";

export default function Vote() {
  const { address, isConnected } = useAccount();
  const { data: voted } = useScaffoldReadContract({
    contractName: "BlockVote",
    functionName: "hasVoted",
    args: [address],
  });
  const { writeContractAsync } = useScaffoldWriteContract({ contractName: "BlockVote" });
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function cast(support: boolean) {
    setBusy(true);
    setStatus("Ожидание подтверждения транзакции…");
    try {
      await writeContractAsync(
        { functionName: "vote", args: [support] },
        { onBlockConfirmation: () => setStatus("Голос успешно записан в блокчейн") },
      );
    } catch (e) {
      setStatus("Ошибка: " + (e instanceof Error ? e.message : String(e)));
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="max-w-3xl mx-auto p-8">
      <Link href="/" className="link">
        BlockVote / Главная
      </Link>
      <h1 className="text-4xl font-bold my-6">Поддерживаете ли вы внедрение блокчейн-технологий в образование?</h1>
      <p className="mb-6">
        {!isConnected
          ? "Подключите MetaMask через кнопку кошелька в верхнем меню."
          : voted
            ? "Этот адрес уже проголосовал."
            : "Выберите один вариант."}
      </p>
      <div className="flex gap-4">
        <button
          className="btn btn-success"
          disabled={!isConnected || voted !== false || busy}
          onClick={() => cast(true)}
        >
          За
        </button>
        <button
          className="btn btn-error"
          disabled={!isConnected || voted !== false || busy}
          onClick={() => cast(false)}
        >
          Против
        </button>
      </div>
      <p role="status" className="break-words my-6">
        {status}
      </p>
      <Link className="btn btn-outline" href="/results">
        Результаты
      </Link>
    </main>
  );
}
