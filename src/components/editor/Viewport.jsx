import { useEffect, useState } from "react";
import { Button, ButtonGroup } from "react-bootstrap";
import {
  BsPlay,
  BsPause,
  BsStop,
  BsSkipBackward,
  BsSkipForward,
} from "react-icons/bs";
import { useEditorStore } from "../../store/useEditorStore";

export default function Viewport() {
  const {
    scenes,
    currentScene,
    isPlaying,
    isPaused,
    settings,
    play,
    pause,
    stop,
    setCurrentScene,
  } = useEditorStore();

  const [displayedText, setDisplayedText] = useState("");
  const [charIndex, setCharIndex] = useState(0);

  const scene = scenes[currentScene];

  // افکت تایپ‌نویس
  useEffect(() => {
    if (!scene || !settings.typewriter) {
      setDisplayedText(scene?.content || "");
      return;
    }

    setCharIndex(0);
    setDisplayedText("");

    const interval = setInterval(() => {
      setCharIndex((prev) => {
        if (prev >= scene.content.length) {
          clearInterval(interval);
          return prev;
        }
        setDisplayedText(scene.content.substring(0, prev + 1));
        return prev + 1;
      });
    }, 50 / settings.speed);

    return () => clearInterval(interval);
  }, [scene, settings.typewriter, settings.speed]);

  // پخش خودکار
  useEffect(() => {
    if (!isPlaying || isPaused || !scene) return;

    const timer = setTimeout(() => {
      if (currentScene < scenes.length - 1) {
        setCurrentScene(currentScene + 1);
      } else {
        stop();
      }
    }, (settings.duration * 1000) / settings.speed);

    return () => clearTimeout(timer);
  }, [
    isPlaying,
    isPaused,
    currentScene,
    scenes.length,
    settings.duration,
    settings.speed,
  ]);

  const handlePlay = () => {
    if (scenes.length === 0) {
      alert("هیچ صحنه‌ای وجود ندارد!");
      return;
    }
    play();
  };

  const handlePrevScene = () => {
    if (currentScene > 0) {
      setCurrentScene(currentScene - 1);
    }
  };

  const handleNextScene = () => {
    if (currentScene < scenes.length - 1) {
      setCurrentScene(currentScene + 1);
    }
  };

  return (
    <div className="h-100 d-flex flex-column">
      {/* هدر */}
      <div className="rounded-bottom bg-dark text-white p-3 border-secondary">
        <div className="d-flex justify-content-between align-items-center">
          <h6 className="mb-0">🎬 پیش‌نمایش</h6>
          <small className="text-muted">
            صحنه {currentScene + 1} از {scenes.length}
          </small>
        </div>
      </div>

      {/* Viewport اصلی */}
      <div
        className="flex-grow-1 position-relative d-flex align-items-center justify-content-center overflow-hidden"
        style={{
          background: "black",
          minHeight: "400px",
          boxShadow: settings.vignette
            ? "inset 0 0 100px rgba(0,0,0,0.8)"
            : "none",
          borderRadius: "0", // حذف border-radius از viewport اصلی چون داخل container هست
        }}
      >
        {/* نوارهای سینمایی */}
        <div
          className="position-absolute top-0 start-0 end-0 bg-black"
          style={{ height: "8%", zIndex: 10 }}
        />
        <div
          className="position-absolute bottom-0 start-0 end-0 bg-black"
          style={{ height: "8%", zIndex: 10 }}
        />

        {/* متن صحنه */}
        {scene ? (
          <div
            className="text-white text-center px-5"
            style={{
              fontSize: `${settings.fontSize}px`,
              fontWeight: "bold",
              textShadow:
                "0 4px 20px rgba(0,0,0,0.9), 0 0 40px rgba(255,255,255,0.5)",
              maxWidth: "90%",
              zIndex: 5,
              animation: isPlaying ? "fadeIn 0.8s ease-in" : "none",
            }}
          >
            {scene.title && (
              <div
                className="text-warning mb-4 text-uppercase"
                style={{
                  fontSize: `${settings.fontSize * 0.4}px`,
                  letterSpacing: "3px",
                }}
              >
                {scene.title}
              </div>
            )}
            <div>{displayedText}</div>
          </div>
        ) : (
          <div className="text-white text-center">
            <div className="display-1 mb-3">🎬</div>
            <p className="lead">پیش‌نمایش ویدیو اینجا نمایش داده می‌شود</p>
            <small className="text-muted">ابتدا صحنه‌ها را اضافه کنید</small>
          </div>
        )}

        {/* Progress Bar */}
        {scenes.length > 0 && (
          <div
            className="position-absolute bottom-0 start-0 end-0 p-3"
            style={{ zIndex: 15 }}
          >
            <div
              className="bg-white bg-opacity-10 rounded"
              style={{ height: "4px" }}
            >
              <div
                className="bg-primary rounded h-100 transition-all"
                style={{
                  width: `${((currentScene + 1) / scenes.length) * 100}%`,
                  transition: "width 0.3s ease",
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* دکمه‌های کنترل */}
      <div className="bg-dark p-3 rounded-top border-secondary">
        <div className="d-flex justify-content-center align-items-center gap-3">
          <ButtonGroup>
            <Button
              variant="outline-light"
              size="sm"
              onClick={handlePrevScene}
              disabled={currentScene === 0 || scenes.length === 0}
            >
              <BsSkipBackward />
            </Button>

            {!isPlaying || isPaused ? (
              <Button
                variant="success"
                size="sm"
                onClick={handlePlay}
                disabled={scenes.length === 0}
              >
                <BsPlay size={20} />
              </Button>
            ) : (
              <Button variant="warning" size="sm" onClick={pause}>
                <BsPause size={20} />
              </Button>
            )}

            <Button
              variant="outline-light"
              size="sm"
              onClick={stop}
              disabled={!isPlaying && !isPaused}
            >
              <BsStop />
            </Button>

            <Button
              variant="outline-light"
              size="sm"
              onClick={handleNextScene}
              disabled={
                currentScene >= scenes.length - 1 || scenes.length === 0
              }
            >
              <BsSkipForward />
            </Button>
          </ButtonGroup>

          <small className="text-white">
            ⏱️ {settings.duration}s × {settings.speed}x
          </small>
        </div>
      </div>
    </div>
  );
}
