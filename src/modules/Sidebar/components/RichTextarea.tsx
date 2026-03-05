import { Button } from "@/components/ui/button";
import AiIcon from "@/assets/icons/ai.svg?react";
import ArrowLeftIcon from "@/assets/icons/arrow-left.svg?react";
import ArrowRightIcon from "@/assets/icons/arrow-right.svg?react";

interface RichTextareaProps {
  value: string;
  isPreviousIdeaDisabled: boolean;
  isNextIdeaDisabled: boolean;
  onChange: (value: string) => void;
  onGenerate: () => void;
  onGoToPreviousIdea: () => void;
  onGoToNextIdea: () => void;
}

export const RichTextarea = ({
  value,
  isPreviousIdeaDisabled,
  isNextIdeaDisabled,
  onChange,
  onGenerate,
  onGoToPreviousIdea,
  onGoToNextIdea,
}: RichTextareaProps) => {
  return (
    <div className="w-full rounded-xl border border-[#F2F4F6] bg-white flex flex-col h-[194px]">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 px-4 pt-4 outline-none resize-none text-[14px] font-medium leading-[1.4] text-black overflow-y-auto bg-transparent"
      />
      <div className="flex items-center justify-between px-[14px] pb-[6px] pt-5">
        <Button
          variant="ghost"
          size="xs"
          className="gap-1 rounded-[10px] py-[5px] pl-[0px] pr-3 h-auto cursor-pointer"
          onClick={onGenerate}
        >
          <AiIcon className="size-[18px]" />
          <span className="text-[12px] font-semibold leading-[1.2] text-black">
            Regenerate
          </span>
        </Button>
        <div className="flex items-center gap-[6px] pl-2">
          <Button
            variant="ghost"
            size="icon-lg"
            className="cursor-pointer"
            disabled={isPreviousIdeaDisabled}
            onClick={onGoToPreviousIdea}
          >
            <ArrowLeftIcon className="size-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            className="cursor-pointer"
            disabled={isNextIdeaDisabled}
            onClick={onGoToNextIdea}
          >
            <ArrowRightIcon className="size-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};
