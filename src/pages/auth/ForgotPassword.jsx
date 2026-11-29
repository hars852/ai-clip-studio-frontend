import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, ArrowLeft, Send } from "lucide-react";
import { forgotPasswordSchema } from "../../utils/validators";
import { authService } from "../../services/authService";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import toast from "react-hot-toast";

export default function ForgotPassword() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data) => {
    try {
      await authService.forgotPassword(data.email);
      toast.success("Password reset instructions sent to your email!");
    } catch (err) {
      toast.error(err.message || "Failed to submit request");
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-xl font-bold text-white tracking-tight">Forgot Password</h2>
        <p className="text-xs text-slate-400">
          Enter your registered email and we'll send a recovery link
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Account Email"
          type="email"
          leftIcon={Mail}
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email")}
        />

        <Button
          type="submit"
          variant="primary"
          icon={Send}
          size="md"
          loading={isSubmitting}
          className="w-full mt-2"
        >
          Send Reset Link
        </Button>
      </form>

      <div className="text-center text-xs text-slate-400 pt-3 border-t border-slate-800">
        <Link to="/auth/login" className="inline-flex items-center gap-1.5 text-purple-400 font-semibold hover:underline">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
        </Link>
      </div>
    </div>
  );
}
