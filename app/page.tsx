"use client";

import { useEffect, useState } from "react";

type Item = {
  id: number;
  x: number;
  y: number;
  type: "money" | "ghost";
};

export default function Home() {
  const [started, setStarted] = useState(false);
  const [playerX, setPlayerX] = useState(160);
  const [items, setItems] = useState<Item[]>([]);
  const [score, setScore] = useState(0);
  const [life, setLife] = useState(3);
  const [gameOver, setGameOver] = useState(false);

  const moveLeft = () => {
    setPlayerX((prev) => Math.max(prev - 35, 0));
  };

  const moveRight = () => {
    setPlayerX((prev) => Math.min(prev + 35, 320));
  };

  const restartGame = () => {
    setPlayerX(160);
    setItems([]);
    setScore(0);
    setLife(3);
    setGameOver(false);
    setStarted(true);
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";

    return () => {
      document.body.style.overflow = "auto";
      document.body.style.touchAction = "auto";
    };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!started || gameOver) return;

      if (e.key === "ArrowLeft" || e.key === "a") {
        moveLeft();
      }

      if (e.key === "ArrowRight" || e.key === "d") {
        moveRight();
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, [started, gameOver]);

  useEffect(() => {
    if (!started || gameOver) return;

    const spawn = setInterval(() => {
      const isMoney = Math.random() > 0.45;

      setItems((prev) => [
        ...prev,
        {
          id: Date.now() + Math.random(),
          x: Math.random() * 320,
          y: 0,
          type: isMoney ? "money" : "ghost",
        },
      ]);
    }, 850);

    return () => clearInterval(spawn);
  }, [started, gameOver]);

  useEffect(() => {
    if (!started || gameOver) return;

    const timer = setInterval(() => {
      setItems((prev) =>
        prev
          .map((item) => ({
            ...item,
            y: item.y + 12,
          }))
          .filter((item) => {
            const hitPlayer =
              item.y > 500 &&
              item.x > playerX - 40 &&
              item.x < playerX + 55;

            if (hitPlayer) {
              if (item.type === "money") {
                setScore((s) => s + 10);
              } else {
                setLife((l) => {
                  const nextLife = Math.max(l - 1, 0);

                  if (nextLife <= 0) {
                    setGameOver(true);
                  }

                  return nextLife;
                });
              }

              return false;
            }

            return item.y < 620;
          })
      );
    }, 70);

    return () => clearInterval(timer);
  }, [playerX, started, gameOver]);

  if (!started) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center overflow-hidden p-6">
        <div className="relative max-w-md w-full text-center rounded-3xl border border-red-700 bg-gradient-to-b from-zinc-950 to-black p-8 shadow-2xl shadow-red-900/40">
          <div className="absolute inset-0 animate-pulse rounded-3xl bg-red-900/10" />

          <div className="relative z-10">
            <div className="text-6xl mb-4">🏮👹🧧</div>

            <h1 className="text-4xl font-black text-red-500 mb-3">
              百鬼夜行
            </h1>

            <h2 className="text-2xl font-bold mb-5">
              紅包生存戰
            </h2>

            <p className="text-zinc-300 mb-6 leading-7">
              妖怪出沒的夜晚，財運從天而降。<br />
              接住紅包，躲開百鬼，活到最後！
            </p>

            <div className="text-left bg-zinc-900/80 rounded-2xl p-5 mb-6 border border-zinc-700">
              <p>🧧 接紅包：+10 分</p>
              <p>👹 撞到鬼：扣 1 滴血</p>
              <p>❤️ 血量歸零：遊戲結束</p>
              <p>🎮 電腦：← → 或 A / D</p>
              <p>📱 手機：按下方左右鍵</p>
            </div>

            <button
              onClick={restartGame}
              className="w-full rounded-2xl bg-red-600 py-4 text-xl font-bold hover:bg-red-500 active:scale-95 transition"
            >
              開始遊戲
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center overflow-hidden p-4 select-none">
      <h1 className="text-3xl md:text-4xl font-black mb-3 text-red-500">
        🏮 百鬼夜行：紅包生存戰 👹
      </h1>

      <div className="mb-3 flex gap-5 text-lg">
        <p>🧧 分數：{score}</p>
        <p>❤️ 生命：{life}</p>
      </div>

      <div className="relative w-[390px] max-w-full h-[580px] bg-gradient-to-b from-zinc-950 via-zinc-900 to-black border-4 border-red-800 overflow-hidden rounded-3xl shadow-2xl shadow-red-900/40">
        <div className="absolute left-8 top-6 text-5xl opacity-80">🌕</div>
        <div className="absolute right-6 top-10 text-4xl animate-pulse">🏮</div>
        <div className="absolute left-4 bottom-8 text-5xl opacity-70">⛩️</div>

        {items.map((item) => (
          <div
            key={item.id}
            className="absolute text-4xl"
            style={{
              left: item.x,
              top: item.y,
            }}
          >
            {item.type === "money" ? "🧧" : "👹"}
          </div>
        ))}

        <div
          className="absolute bottom-4 text-5xl transition-all"
          style={{
            left: playerX,
          }}
        >
          🧙‍♀️
        </div>

        {gameOver && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center p-6">
            <div className="text-center bg-zinc-950 border border-red-700 rounded-3xl p-7 w-full">
              <h2 className="text-3xl text-red-400 font-black mb-3">
                遊戲結束
              </h2>

              <p className="mb-5 text-xl">
                最終分數：{score}
              </p>

              <button
                onClick={restartGame}
                className="w-full bg-red-600 px-6 py-3 rounded-2xl text-white text-lg font-bold hover:bg-red-500 active:scale-95 transition"
              >
                再戰一場
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex gap-8 md:hidden">
        <button
          onTouchStart={moveLeft}
          onClick={moveLeft}
          className="w-28 h-16 rounded-2xl bg-zinc-800 border border-red-700 text-3xl active:scale-95"
        >
          ◀
        </button>

        <button
          onTouchStart={moveRight}
          onClick={moveRight}
          className="w-28 h-16 rounded-2xl bg-zinc-800 border border-red-700 text-3xl active:scale-95"
        >
          ▶
        </button>
      </div>
    </main>
  );
}