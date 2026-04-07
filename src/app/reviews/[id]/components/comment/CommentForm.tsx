import { useState, useRef } from "react";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/common/Buttons/Button";
import { createComment } from "@/api/comments";
import { useTooltipStore } from "@/store/tooltipStore";
import type { Comment } from "@/types/reviews";
import getImagePath from "@/constants/images.ts";
import { useAuthStore } from "@/store/authStore";
import { useNavigate } from "react-router-dom";

interface CommentFormProps {
  reviewId: string;
  onCommentSubmit: (newComment: Comment) => void;
  onCommentCountChange?: (count: number) => void;
  reviewCommentCount?: number;
}

export default function CommentForm({
  reviewId,
  onCommentSubmit,
  onCommentCountChange,
  reviewCommentCount
}: CommentFormProps) {
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  const [hasContent, setHasContent] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const showTooltip = useTooltipStore(state => state.showTooltip);
  const userId = useAuthStore(state => state.user?.id);
  const navigate = useNavigate();

  const MAX_COMMENT_LENGTH = 500;

  if (!userId) {
    return (
      <div className="rounded-[24px] border border-gray-200 bg-gray-50 px-5 py-6">
        <p className="text-body2 font-semibold text-gray-800">
          댓글 작성은 로그인 후 이용할 수 있어요.
        </p>
        <p className="mt-2 text-body3 font-medium text-gray-500">
          리뷰와 댓글 목록은 지금 바로 볼 수 있고, 로그인하면 바로 참여할 수 있습니다.
        </p>
        <Button
          type="button"
          variant="primary"
          className="mt-4"
          onClick={() => navigate("/login")}
        >
          로그인하러 가기
        </Button>
      </div>
    );
  }

  const handleSubmitComment = async () => {
    const content = textareaRef.current?.value?.trim();
    if (
      !content ||
      !reviewId ||
      isSubmittingComment ||
      content.length > MAX_COMMENT_LENGTH
    )
      return;

    try {
      setIsSubmittingComment(true);

      const newComment = await createComment({
        reviewId,
        content
      });

      onCommentSubmit(newComment);

      if (reviewCommentCount !== undefined) {
        const newCommentCount = reviewCommentCount + 1;
        onCommentCountChange?.(newCommentCount);
      }

      if (textareaRef.current) {
        textareaRef.current.value = "";
      }
      setHasContent(false);

      showTooltip("댓글이 등록되었습니다.");
    } catch (error: unknown) {
      console.error("댓글 작성 실패:", error);

      const isAxiosError =
        error && typeof error === "object" && "response" in error;
      const status = isAxiosError
        ? (error as { response?: { status?: number } }).response?.status
        : null;

      if (status === 400) {
        showTooltip(
          "입력값이 올바르지 않습니다. 다시 확인해주세요.",
          getImagePath("/icon/ic_exclamation-circle.svg")
        );
      } else if (status === 500) {
        showTooltip(
          "서버 응답이 없습니다. 네트워크 상태를 확인해주세요.",
          getImagePath("/icon/ic_exclamation-circle.svg")
        );
      } else {
        showTooltip(
          "댓글 작성에 실패했습니다. 다시 시도해주세요.",
          getImagePath("/icon/ic_exclamation-circle.svg")
        );
      }
    } finally {
      setIsSubmittingComment(false);
    }
  };

  return (
    <div>
      <Textarea
        ref={textareaRef}
        placeholder="댓글을 입력해주세요..."
        className="h-[120px]"
        maxLength={MAX_COMMENT_LENGTH}
        onChange={value => {
          setHasContent(value.trim().length > 0);
        }}
      />
      <div className="flex justify-end mt-[15px]">
        <Button
          variant="primary"
          onClick={handleSubmitComment}
          disabled={!hasContent || isSubmittingComment}
        >
          {isSubmittingComment ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-50 mx-auto" />
          ) : (
            "등록"
          )}
        </Button>
      </div>
    </div>
  );
}
