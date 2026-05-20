"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [playerX, setPlayerX] = useState(160);
  const [items, setItems] = useState<any[]>([]);
  const [score, setScore] = useState(0);
  const [life, setLife] = useState(3);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setPlayerX((prev) => Math.max(prev - 25, 0));
      }

      if (e.key === "ArrowRight") {
        setPlayerX((prev) => Math.min(prev + 25, 320));
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    if (gameOver) return;

    const spawn = setInterval(() => {
      const isGood = Math.random() > 0.5;

      setItems((prev) => [
        ...prev,
        {
          id: Math.random(),
          x: Math.random() * 320,
          y: 0,
          type: isGood ? "scroll" : "ghost",
        },
      ]);
    }, 1000);

    return () => clearInterval(spawn);
  }, [gameOver]);

  useEffect(() => {
    if (gameOver) return;

    const timer = setInterval(() => {
      setItems((prev) =>
        prev
          .map((item) => ({
            ...item,
            y: item.y + 10,
          }))
          .filter((item) => {
            if (
              item.y > 500 &&
              item.x > playerX - 40 &&
              item.x < playerX + 40
            ) {
              if (item.type === "scroll") {
                setScore((s) => s + 10);
              } else {
                setLife((l) => {
                  const newLife = l - 1;

                  if (newLife <= 0) {
                    setGameOver(true);
                  }

                  return newLife;
                });
              }

              return false;
            }

            return item.y < 600;
          })
      );
    }, 80);

    return () => clearInterval(timer);
  }, [playerX, gameOver]);

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center overflow-hidden">

      <h1 className="text-4xl font-bold mb-4 text-red-500">
        🏮 百鬼夜行：符咒生存戰 👺
      </h1>

      <div className="mb-4 flex gap-6 text-xl">
        <p>分數：{score}</p>
        <p>生命：{life}</p>
      </div>

      <div className="relative w-[400px] h-[600px] bg-zinc-900 border-4 border-red-700 overflow-hidden rounded-xl">

        {items.map((item) => (
          <div
            key={item.id}
            className="absolute text-4xl"
            style={{
              left: item.x,
              top: item.y,
            }}
          >
            {item.type === "scroll" ? "🧧" : "👹"}
          </div>
        ))}

        <div
          className="absolute bottom-4 text-5xl transition-all"
          style={{
            left: playerX,
          }}
        >
          🧙
        </div>
      </div>

      {gameOver && (
        <div className="mt-6 text-center">
          <h2 className="text-3xl text-red-400 mb-2">
            遊戲結束
          </h2>

          <p className="mb-4 text-xl">
            最終分數：{score}
          </p>

          <button
            onClick={() => {
              setScore(0);
              setLife(3);
              setItems([]);
              setGameOver(false);
            }}
            className="bg-red-600 px-6 py-3 rounded-xl text-white text-lg hover:bg-red-500"
          >
            重新開始
          </button>
        </div>
      )}
    </main>
  );
}