import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormData } from "@/schemas/authSchema";
import { useAuthStore } from "@/store/authStore";
import { useTooltipStore } from "@/store/tooltipStore";
import Input from "@/components/ui/Input";
import {Link} from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Button from "@/components/common/Buttons/Button";
import getImagePath from "@/constants/images.ts";

const SOCIAL_LOGIN_OPTIONS = [
  {
    name: "Google",
    label: "Google로 계속하기",
    badge: "G",
    badgeClassName: "bg-white text-[#202124] border border-[#E5E7EB]"
  },
  {
    name: "Kakao",
    label: "Kakao로 계속하기",
    badge: "K",
    badgeClassName: "bg-[#FEE500] text-[#191919]"
  },
  {
    name: "Naver",
    label: "Naver로 계속하기",
    badge: "N",
    badgeClassName: "bg-[#03C75A] text-white"
  }
] as const;

export default function LoginPage() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const { login, isLoading, user, clearError } = useAuthStore();
  const { showTooltip } = useTooltipStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    watch
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange"
  });

  const emailValue = watch("email") || "";
  const passwordValue = watch("password") || "";

  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const handleSocialLogin = (providerName: string) => {
    showTooltip(
      `${providerName} 로그인은 아직 준비 중입니다.`,
      getImagePath("/icon/ic_exclamation-circle.svg")
    );
  };

  useEffect(() => {
    if (user?.id) {
      navigate("/");
    }
  }, [user?.id, navigate]);

  useEffect(() => {
    clearError();
  }, [clearError]);

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data.email, data.password);
    } catch (error) {
      console.error("로그인 실패:", error);

      if (error instanceof Error) {
        if (error.message.includes("이메일 또는 비밀번호가 불일치")) {
          showTooltip(
            "이메일 또는 비밀번호가 불일치합니다.",
            getImagePath("/icon/ic_exclamation-circle.svg")
          );
        } else if (error.message.includes("이메일 또는 비밀번호를 확인")) {
          showTooltip(
            "이메일 또는 비밀번호를 확인해주세요.",
            getImagePath("/icon/ic_exclamation-circle.svg")
          );
        } else if (error.message.includes("서버 오류")) {
          showTooltip(
            "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
            getImagePath("/icon/ic_exclamation-circle.svg")
          );
        } else {
          showTooltip(error.message, getImagePath("/icon/ic_exclamation-circle.svg"));
        }
      } else {
        showTooltip(
          "로그인에 실패했습니다.",
          getImagePath("/icon/ic_exclamation-circle.svg")
        );
      }
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(243,244,246,0.95),_rgba(255,255,255,1)_48%,_rgba(249,250,251,1)_100%)] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-[440px] rounded-[32px] border border-white bg-white/90 px-6 py-8 shadow-[0_20px_60px_rgba(17,24,39,0.12)] backdrop-blur-sm sm:px-8 sm:py-10">
        <div className="mb-[14px] text-center">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mx-auto block cursor-pointer"
            aria-label="홈으로 이동"
          >
            <img
              src={getImagePath("/logo/logo_symbol.png")}
              alt="로고"
              width={136}
              height={98}
              className="mx-auto"
            />
          </button>
        </div>

        <div className="mb-8 text-center">
          <h1 className="text-header1 font-bold text-[#181D27] mb-[10px]">
            다시 만나서 반갑습니다!
          </h1>
          <p className="text-body2 font-medium text-gray-500">
            덕후감에 로그인해주세요
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-5 mb-6"
        >
          <div>
            <Input
              type="email"
              label="이메일"
              placeholder="이메일을 입력해주세요"
              value={emailValue}
              onChange={e => {
                register("email").onChange(e);
              }}
              onBlur={e => {
                register("email").onBlur(e);
              }}
              name={register("email").name}
              ref={register("email").ref}
              error={errors.email?.message}
            />
          </div>

          <div>
            <Input
              type={isPasswordVisible ? "text" : "password"}
              label="비밀번호"
              placeholder="비밀번호를 입력해주세요"
              showPasswordToggle={true}
              onTogglePassword={togglePasswordVisibility}
              isPasswordVisible={isPasswordVisible}
              value={passwordValue}
              onChange={e => {
                register("password").onChange(e);
              }}
              onBlur={e => {
                register("password").onBlur(e);
              }}
              name={register("password").name}
              ref={register("password").ref}
              error={errors.password?.message}
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full mt-1 min-h-[54px] shadow-[0_12px_30px_rgba(17,24,39,0.18)]"
            disabled={!isValid || isSubmitting || isLoading}
          >
            {isSubmitting || isLoading ? "로그인 중..." : "로그인"}
          </Button>
        </form>

        <div className="mb-6">
          <div className="relative mb-4">
            <div className="border-t border-gray-200" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-body3 font-semibold text-gray-400">
              또는
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {SOCIAL_LOGIN_OPTIONS.map(option => (
              <button
                key={option.name}
                type="button"
                onClick={() => handleSocialLogin(option.name)}
                className="flex min-h-[56px] w-full items-center justify-between rounded-[20px] border border-gray-200 bg-[#FCFCFD] px-4 text-left transition-all duration-200 hover:-translate-y-[1px] hover:border-gray-300 hover:bg-white hover:shadow-[0_14px_28px_rgba(17,24,39,0.08)]"
              >
                <span className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-body2 font-bold ${option.badgeClassName}`}
                  >
                    {option.badge}
                  </span>
                  <span className="text-body2 font-semibold text-[#181D27]">
                    {option.label}
                  </span>
                </span>
                <span className="text-body3 font-medium text-gray-400">
                  준비 중
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-1">
          <span className="text-body3 font-medium text-gray-500">
            계정이 없으신가요?
          </span>
          <Link
            to="/signup"
            className="text-body3 font-semibold text-gray-700 underline decoration-solid"
          >
            회원가입
          </Link>
        </div>
      </div>
    </div>
  );
}
