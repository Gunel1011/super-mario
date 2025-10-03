import { useEffect, useRef, useState } from "react";

import boru from "../assets/img/boruXs.png";
import mario from "../assets/img/mario-ezgif.com-webp-to-gif-converter.gif";
import marioStop from "../assets/img/mario-stop.gif";
import { useAppDispatch, useAppSelector } from "../redux/hook";
import GameOver from "./GameOver";
import { gameOver } from "../redux/reducSlice";
import GameHeder from "./GameHeder";
import Footer from "./Footer";
import blog from "../assets/img/k.png";
import coin from "../assets/img/coin-removebg-preview.png";
import castle from "../assets/img/SMBCastle.png";
import { scroeTotal } from "../redux/reducSlice";
import Winner from "./Winner";
import enemiesImg from "../assets/img/enmy-removebg-preview.png";
import enemie from "../assets/img/images-removebg-preview.png";
import drako from "../assets/img/drako.png";
import gameSongFile from "../assets/audi/level2Song.mp3";

const Level2 = () => {
  const isGameover = useAppSelector((state) => state.counter.isGameOver);

  interface obs {
    id: string;
    bottom: number;
    left: number;
    src: string;
    width: number;
    height: number;
  }
  interface cns {
    id: string;
    bottom: number;
    left: number;
    src: string;
    width: number;
    height: number;
  }

  const [obstacle] = useState<obs[]>([
    { id: "boruS", bottom: 60, left: 1560, src: boru, width: 80, height: 60 },
    { id: "boruM", bottom: 60, left: 1960, src: boru, width: 80, height: 100 },
    { id: "boruL", bottom: 60, left: 2360, src: boru, width: 100, height: 140 },
    { id: "blog1", bottom: 80, left: 1000, src: blog, width: 50, height: 50 },
    { id: "blog2", bottom: 200, left: 1100, src: blog, width: 50, height: 50 },
    { id: "blog3", bottom: 200, left: 1145, src: blog, width: 50, height: 50 },
    { id: "blog4", bottom: 200, left: 1180, src: blog, width: 50, height: 50 },
    { id: "blog5", bottom: 280, left: 1270, src: blog, width: 50, height: 50 },
    { id: "blog6", bottom: 280, left: 1315, src: blog, width: 50, height: 50 },
    { id: "blog7", bottom: 280, left: 1290, src: blog, width: 50, height: 50 },
    { id: "blog8", bottom: 60, left: 2810, src: blog, width: 50, height: 50 },
    { id: "blog9", bottom: 60, left: 2850, src: blog, width: 50, height: 50 },
    { id: "blog10", bottom: 100, left: 2890, src: blog, width: 50, height: 50 },
    { id: "blog11", bottom: 100, left: 2850, src: blog, width: 50, height: 50 },
    { id: "blog12", bottom: 60, left: 2890, src: blog, width: 50, height: 50 },
    { id: "blog13", bottom: 145, left: 2890, src: blog, width: 50, height: 50 },
    { id: "blog15", bottom: 220, left: 2130, src: blog, width: 50, height: 50 },
    { id: "blog15", bottom: 220, left: 2090, src: blog, width: 50, height: 50 },
    { id: "blog15", bottom: 220, left: 2050, src: blog, width: 50, height: 50 },
  ]);

  const [coins] = useState<cns[]>([
    { id: "coin", bottom: 270, left: 1150, src: coin, width: 30, height: 30 },
    { id: "coin1", bottom: 150, left: 1010, src: coin, width: 30, height: 30 },
    { id: "coin2", bottom: 330, left: 1310, src: coin, width: 30, height: 30 },
    { id: "coin2", bottom: 330, left: 1310, src: coin, width: 30, height: 30 },
    { id: "coin3", bottom: 280, left: 2150, src: coin, width: 30, height: 30 },
    { id: "coin4", bottom: 280, left: 2100, src: coin, width: 30, height: 30 },
    { id: "coin5", bottom: 280, left: 2050, src: coin, width: 30, height: 30 },
  ]);

  const dispacht = useAppDispatch();
  const [pos, setPos] = useState(30);
  const [posbg, setPosbg] = useState(0);
  const [jump, setJump] = useState(60);
  const [isJumping, setIsJumping] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [xPos, setXPos] = useState(0);
  const [isWinner, setIsWinner] = useState(false);

  const marioRef = useRef<HTMLImageElement>(null);
  const boruRefs = useRef<(HTMLImageElement | null)[]>([]);
  const coinRefs = useRef<(HTMLImageElement | null)[]>([]);
  const castleRef = useRef<HTMLImageElement>(null);
  const enmyRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    if (marioRef.current) {
      const rect = marioRef.current.getBoundingClientRect();
      setXPos(rect.left);
    }
  }, [pos]);

  const getRequiredJumpHeight = (): number => {
    if (!marioRef.current) return 200;

    const marioRect = marioRef.current.getBoundingClientRect();

    for (let i = 0; i < boruRefs.current.length; i++) {
      const boru = boruRefs.current[i];
      if (!boru) continue;

      const boruRect = boru.getBoundingClientRect();

      if (Math.abs(marioRect.left - boruRect.left) < 20) {
        return obstacle[i].height + 100;
      }
    }

    return 200;
  };

  // Düşmənlər
  interface enm {
    id: string;
    bottom: number;
    left: number;
    width: number;
    height: number;
    src: string;
    range: number;
    speed: number;
  }

  const [enemies] = useState<enm[]>([
    {
      id: "goomba1",
      bottom: 60,
      left: 900,
      width: 48,
      height: 48,
      src: enemiesImg,
      range: 360,
      speed: 2,
    },
    {
      id: "goomba2",
      bottom: 60,
      left: 2180,
      width: 48,
      height: 48,
      src: enemie,
      range: 130,
      speed: 2,
    },
    {
      id: "goomba2",
      bottom: 60,
      left: 3480,
      width: 88,
      height: 88,
      src: drako,
      range: 200,
      speed: 4,
    },
  ]);

  const [enemyOffsets, setEnemyOffsets] = useState<number[]>(() =>
    enemies.map(() => 0)
  );
  const enemyDirectionsRef = useRef<number[]>(enemies.map(() => 1)); // 1: sağa, -1: sola
  const prevJumpRef = useRef<number>(60);
  const [enemyAlive, setEnemyAlive] = useState<boolean[]>(() =>
    enemies.map(() => true)
  );

  // toqousma ani qala / winner
  useEffect(() => {
    if (!marioRef.current || !castleRef.current) return;

    const checkWinner = () => {
      const marioRect = marioRef.current!.getBoundingClientRect();
      const castleRect = castleRef.current!.getBoundingClientRect();

      if (
        marioRect.right > castleRect.left &&
        marioRect.left < castleRect.right &&
        marioRect.bottom > castleRect.top &&
        marioRect.top < castleRect.bottom
      ) {
        setIsWinner(true);
      }
    };

    checkWinner();

    // Mario hərəkət etdikcə yenidən yoxla
    const interval = setInterval(checkWinner, 50);
    return () => clearInterval(interval);
  }, [pos, jump]);

  // ses effekti
  const gameSong = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    gameSong.current = new Audio(gameSongFile);

    if (gameSong.current) {
      gameSong.current.loop = true;
      gameSong.current.volume = 0.5;
      gameSong.current.autoplay;

      gameSong.current.play().catch((err: any) => {
        console.log("Autoplay blocked, user interaction required:", err);
      });
    }

    return () => {
      gameSong.current?.pause();
      gameSong.current = null;
    };
  }, []);

  // toqqusma anı blog ucun
  const chekcColloction = (): boolean => {
    if (!marioRef.current) return false;
    const marioRect = marioRef.current.getBoundingClientRect();

    return boruRefs.current.some((boru) => {
      if (!boru) return false;
      const boruRect = boru.getBoundingClientRect();
      return !(
        marioRect.right <= boruRect.left ||
        marioRect.left >= boruRect.right ||
        marioRect.bottom <= boruRect.top ||
        marioRect.top >= boruRect.bottom
      );
    });
  };

  // toqqusma anı coin ucun
  const handleCoinCollision = () => {
    if (!marioRef.current) return;

    const marioRect = marioRef.current.getBoundingClientRect();

    coinRefs.current.forEach((coin) => {
      if (!coin) return;
      const coinRect = coin.getBoundingClientRect();

      const isColliding = !(
        marioRect.right <= coinRect.left ||
        marioRect.left >= coinRect.right ||
        marioRect.bottom <= coinRect.top ||
        marioRect.top >= coinRect.bottom
      );

      if (isColliding) {
        coin.style.display = "none";
        dispacht(scroeTotal(1));
      }
    });
  };
  useEffect(() => {
    handleCoinCollision();
  }, [pos, jump]);

  // Vertikal istiqaməti izləmək üçün əvvəlki jump dəyərini saxla
  useEffect(() => {
    prevJumpRef.current = jump;
  }, [jump]);

  // Düşmən patrul hərəkəti
  useEffect(() => {
    const interval = setInterval(() => {
      setEnemyOffsets((prev) => {
        return prev.map((offset, i) => {
          if (!enemyAlive[i]) return offset; // ölü düşmən hərəkət etmir
          const dir = enemyDirectionsRef.current[i];
          const next = offset + dir * enemies[i].speed;
          if (Math.abs(next) >= enemies[i].range) {
            enemyDirectionsRef.current[i] = -dir;
            return offset; // istiqamət dəyiş, növbəti dövrdə hərəkət et
          }
          return next;
        });
      });
    }, 40);
    return () => clearInterval(interval);
  }, [enemies, enemyAlive]);

  // Mario düşmənə toxunanda: üstündən düşərsə düşmən yox olsun, yanlardan/altından toxunarsa Game Over
  useEffect(() => {
    if (!marioRef.current) return;
    const marioRect = marioRef.current.getBoundingClientRect();
    const wasDescending = prevJumpRef.current > jump; // enişdədir?
    const TOP_TOLERANCE = 24; // üstdən zərbə üçün daha geniş tolerantlıq
    const H_HIT_MARGIN = 6; // üfüqi örtüşmə üçün kənar payı
    for (let i = 0; i < enmyRefs.current.length; i++) {
      const en = enmyRefs.current[i];
      if (!en) continue;
      if ((en.style.display || "") === "none") continue;
      const enRect = en.getBoundingClientRect();
      const colliding = !(
        marioRect.right <= enRect.left ||
        marioRect.left >= enRect.right ||
        marioRect.bottom <= enRect.top ||
        marioRect.top >= enRect.bottom
      );
      if (colliding) {
        const horizontalSolidOverlap =
          marioRect.right - H_HIT_MARGIN > enRect.left &&
          marioRect.left + H_HIT_MARGIN < enRect.right;
        const hitFromTop =
          wasDescending &&
          horizontalSolidOverlap &&
          marioRect.top < enRect.top &&
          marioRect.bottom <= enRect.top + TOP_TOLERANCE;

        if (hitFromTop) {
          // düşməni gizlət (React state)
          setEnemyAlive((prev) =>
            prev.map((alive, idx) => (idx === i ? false : alive))
          );
          // kiçik geri sıçrayış
          setJump((prev) => prev + 22);
          break;
        } else {
          // Game Over
          for (let k = 0; k < 401; k++) {
            dispacht(gameOver());
          }
          break;
        }
      }
    }
  }, [pos, jump]);

  const getLandingHeight = (velocityY: number): number | null => {
    if (!marioRef.current) return null;
    if (velocityY >= 0) return null;

    const marioRect = marioRef.current.getBoundingClientRect();

    const H_MARGIN = 8;
    const V_TOLERANCE = 20;

    let bestLanding: number | null = null;

    for (let i = 0; i < boruRefs.current.length; i++) {
      const boru = boruRefs.current[i];
      if (!boru) continue;
      const boruRect = boru.getBoundingClientRect();

      const horizontallyOverlapping =
        marioRect.right > boruRect.left - H_MARGIN &&
        marioRect.left < boruRect.right + H_MARGIN;

      const closeAboveTop = marioRect.bottom >= boruRect.top - V_TOLERANCE;

      if (horizontallyOverlapping && closeAboveTop) {
        const landing = obstacle[i].bottom + obstacle[i].height;
        if (bestLanding === null || landing > bestLanding) {
          bestLanding = landing;
        }
      }
    }

    return bestLanding;
  };

  const getSupportHeight = (): number | null => {
    if (!marioRef.current) return null;
    const marioRect = marioRef.current.getBoundingClientRect();

    const H_MARGIN = 8;
    const V_TOLERANCE = 20;

    let bestSupport: number | null = null;

    for (let i = 0; i < boruRefs.current.length; i++) {
      const boru = boruRefs.current[i];
      if (!boru) continue;
      const boruRect = boru.getBoundingClientRect();

      const horizontallyOverlapping =
        marioRect.right > boruRect.left - H_MARGIN &&
        marioRect.left < boruRect.right + H_MARGIN;

      const onTopRange =
        marioRect.bottom >= boruRect.top - V_TOLERANCE &&
        marioRect.bottom <= boruRect.top + V_TOLERANCE;

      if (horizontallyOverlapping && onTopRange) {
        const support = obstacle[i].bottom + obstacle[i].height;
        if (bestSupport === null || support > bestSupport) {
          bestSupport = support;
        }
      }
    }

    return bestSupport;
  };

  // mario hereketleri
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isGameover) return;

      if (e.key === "ArrowRight" && !chekcColloction()) {
        setPos((prev) => prev + 10);
        setIsMoving(true);
        if (xPos > 300) {
          setPosbg((prev) => prev - 10);
        }
      }
      if (e.key === "ArrowLeft" && !chekcColloction()) {
        setPos((prev) => (prev > 0 ? prev - 5 : 0));
        setIsMoving(false);
      }

      if (e.key === "ArrowUp" && !isJumping) {
        setIsJumping(true);

        let velocity = 20;
        let gravity = -1;
        const requiredHeight = getRequiredJumpHeight();

        const jumpInterval = window.setInterval(() => {
          setJump((prev) => {
            const next = prev + velocity;
            const landing = getLandingHeight(velocity);
            velocity += gravity;

            if (landing !== null && next <= landing) {
              clearInterval(jumpInterval);
              setIsJumping(false);
              return landing;
            }
            if (chekcColloction() && next <= requiredHeight) {
              clearInterval(jumpInterval);
              setIsJumping(false);
              return requiredHeight;
            }
            if (next <= 60) {
              clearInterval(jumpInterval);
              setIsJumping(false);
              return 60;
            }
            return next;
          });
        }, 30);
      }
    };

    const handleKeyUp = () => {
      setIsMoving(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [isJumping, isGameover, xPos]);

  useEffect(() => {
    if (isGameover) return;
    if (isJumping) return;

    const gravityInterval = setInterval(() => {
      const support = getSupportHeight();
      if (support !== null) {
        setJump((prev) => (prev !== support ? support : prev));
        return;
      }

      setJump((prev) => {
        if (prev > 60) {
          const next = prev - 6;
          const landing = getLandingHeight(-1);
          if (landing !== null && next <= landing) {
            return landing;
          }
          return next < 60 ? 60 : next;
        }
        return prev;
      });
    }, 30);

    return () => clearInterval(gravityInterval);
  }, [isJumping, isGameover, pos, xPos]);

  // gameOver
  useEffect(() => {
    const interval = setInterval(() => {
      dispacht(gameOver());
    }, 1000);
    return () => clearInterval(interval);
  }, [dispacht]);

  return (
    <div className="level1">
      <GameHeder />
      {isWinner && <Winner />}
      {isGameover ? <GameOver /> : ""}
      <div className="img level2" style={{ left: `${posbg}px` }}>
        <div className="img-mario">
          <img
            ref={marioRef}
            style={{
              left: `${pos}px`,
              bottom: `${jump}px`,
            }}
            src={isMoving ? mario : marioStop}
            alt="mario"
          />
        </div>
        <div className="boru-img">
          {obstacle.map((obs, index) => (
            <img
              key={obs.id}
              ref={(el) => {
                boruRefs.current[index] = el;
              }}
              className="boru"
              style={{
                left: obs.left,
                bottom: obs.bottom,
                width: obs.width,
                height: obs.height,
              }}
              src={obs.src}
              alt={obs.id}
            />
          ))}
        </div>
        <div className="coin-img">
          {coins.map((cns, index) => (
            <img
              key={cns.id + index}
              ref={(el) => {
                coinRefs.current[index] = el;
              }}
              className="coin"
              style={{
                position: "absolute",
                left: cns.left,
                bottom: cns.bottom,
                width: cns.width,
                height: cns.height,
              }}
              src={cns.src}
              alt={cns.id}
            />
          ))}
        </div>
        <div className="enmy-img">
          {enemies.map((enm, index) =>
            enemyAlive[index] ? (
              <img
                key={enm.id}
                ref={(el) => {
                  enmyRefs.current[index] = el;
                }}
                className="enmy"
                style={{
                  position: "absolute",
                  left: enm.left + enemyOffsets[index],
                  bottom: enm.bottom,
                  width: enm.width,
                  height: enm.height,
                }}
                src={enm.src}
                alt={enm.id}
              />
            ) : null
          )}
        </div>
        <div className="img-cas">
          <img
            ref={castleRef}
            className="castle"
            style={{
              position: "absolute",
              left: 4500,
              bottom: 60,
              width: 300,
              height: 300,
            }}
            src={castle}
            alt="castle"
          />
        </div>

        <div className="quastion"></div>
      </div>
      <Footer />
    </div>
  );
};

export default Level2;
