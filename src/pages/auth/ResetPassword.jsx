import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Lock, ArrowRight } from "lucide-react";
import { resetPasswordSchema } from "../../utils/validators";
import { authService } from "../../services/authService";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import toast from "react-hot-toast";

export default function ResetPassword() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data) => {
    try {
      await authService.resetPassword("mock_token", data.password);
      toast.success("Password reset successfully! Please log in.");
      navigate("/auth/login");
    } catch (err) {
      toast.error(err.message || "Failed to reset password");
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-xl font-bold text-white tracking-tight">Reset Password</h2>
        <p className="text-xs text-slate-400">
          Set a secure new password for your account
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="New Password"
          type="password"
          leftIcon={Lock}
          placeholder="At least 6 characters"
          error={errors.password?.message}
          {...register("password")}
        />

        <Input
          label="Confirm New Password"
          type="password"
          leftIcon={Lock}
          placeholder="Repeat password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <Button
          type="submit"
          variant="primary"
          icon={ArrowRight}
          size="md"
          loading={isSubmitting}
          className="w-full mt-2"
        >
          Update Password
        </Button>
      </form>

      <div className="text-center text-xs text-slate-400 pt-3 border-t border-slate-800">
        <Link to="/auth/login" className="text-purple-400 font-semibold hover:underline">
          Return to Sign In
        </Link>
      </div>
    </div>
  );
}
