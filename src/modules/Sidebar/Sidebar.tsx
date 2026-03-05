import { Button } from "@/components/ui/button";
import CloseIcon from "@/assets/icons/close.svg?react";
import Ai2Icon from "@/assets/icons/ai-2.svg?react";
import { RichTextarea } from "./components/RichTextarea";
import bgDefault from "@/assets/img/bg-default.png";
import bg2 from "@/assets/img/bg-2.png";
import bg3 from "@/assets/img/bg-3.png";
import { useCallback, useState } from "react";
import type { BgCardConfig } from "./Sidebar.types";
import { BgCard } from "./components/BgCard";

const BG_IMAGES = [bgDefault, bg2, bg3];

const DEFAULT_BACKGROUND: BgCardConfig = {
  id: crypto.randomUUID(),
  img: bgDefault,
  isDefault: true,
  loadingEndDateTime: Date.now() - 1000,
};

export const Sidebar = ({ onClose }: { onClose?: () => void }) => {
  const [ideas, setIdeas] = useState<string[]>([""]);
  const [currentIdeaIndex, setCurrentIdeaIndex] = useState(0);
  const [backgrounds, setBackgrounds] = useState<BgCardConfig[]>([
    DEFAULT_BACKGROUND,
  ]);

  const handleGenerate = useCallback(() => {
    setIdeas([...ideas, ""]);
    setCurrentIdeaIndex(ideas.length);
    setBackgrounds((prev) => [
      {
        id: crypto.randomUUID(),
        img: BG_IMAGES[prev.length % BG_IMAGES.length],
        isDefault: false,
        loadingEndDateTime: Date.now() + 30_000,
      },
      ...prev,
    ]);
  }, [ideas]);

  const handleGoToPreviousIdea = useCallback(() => {
    setCurrentIdeaIndex(currentIdeaIndex - 1);
  }, [currentIdeaIndex]);

  const handleGoToNextIdea = useCallback(() => {
    setCurrentIdeaIndex(currentIdeaIndex + 1);
  }, [currentIdeaIndex]);

  return (
    <>
      <div className="fixed inset-0 bg-black/70" onClick={onClose} />
      <div className="fixed top-0 right-0 h-full w-[400px] bg-white">
        <div className="flex items-center justify-between px-5 pt-[33px]">
          <h1 className="text-[22px] font-bold leading-[1.2] text-black">
            Change background
          </h1>
          <Button variant="ghost" size="icon-xs" onClick={onClose}>
            <CloseIcon className="size-6" />
          </Button>
        </div>
        <div className="flex flex-col gap-6 px-5 mt-[24px]">
          <div className="flex flex-col gap-3">
            <label className="text-[14px] font-semibold leading-[1.2] text-black">
              Background idea
            </label>
            <RichTextarea
              onGenerate={handleGenerate}
              onGoToPreviousIdea={handleGoToPreviousIdea}
              onGoToNextIdea={handleGoToNextIdea}
              value={ideas[currentIdeaIndex]}
              isPreviousIdeaDisabled={currentIdeaIndex === 0}
              isNextIdeaDisabled={currentIdeaIndex === ideas.length - 1}
              onChange={(value) =>
                setIdeas(
                  ideas.map((idea, i) =>
                    i === currentIdeaIndex ? value : idea
                  )
                )
              }
            />
          </div>
          <div className="flex flex-col gap-10">
            <Button variant="primary" onClick={handleGenerate}>
              <Ai2Icon className="size-4" />
              Generate BG for 1 credit
            </Button>
            <div className="flex flex-col gap-[10px]">
              <p className="text-[14px] font-semibold leading-[1.2] text-black">
                Your backgrounds
              </p>
              <div className="flex flex-wrap gap-3">
                {backgrounds.map((background) => (
                  <BgCard key={background.id} {...background} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
