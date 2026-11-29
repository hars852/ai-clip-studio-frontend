import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { selectAuth } from "../../redux/selectors";
import { loginUser } from "../../redux/slices/authSlice";
import { loginSchema } from "../../utils/validators";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import toast from "react-hot-toast";

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error } = useAppSelector(selectAuth);

  const from = location.state?.from?.pathname || "/dashboard";

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "alex@creatorlabs.ai",
      password: "password123",
    },
  });

  const onSubmit = async (data) => {
    try {
      await dispatch(loginUser(data)).unwrap();
      toast.success("Welcome back!");
      navigate(from, { replace: true });
    } catch (err) {
      toast.error(err || "Failed to sign in");
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-xl font-bold text-white tracking-tight">Sign In to Studio</h2>
        <p className="text-xs text-slate-400">
          Enter your credentials to access your video projects
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          leftIcon={Mail}
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email")}
        />

        <div>
          <div className="flex items-center justify-between mb-1">
            <span />
            <Link
              to="/auth/forgot-password"
              className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            label="Password"
            type="password"
            leftIcon={Lock}
            placeholder="••••••••"
            error={errors.password?.message}
            {...register("password")}
          />
        </div>

        {error && <p className="text-xs text-rose-400 text-center">{error}</p>}

        <Button
          type="submit"
          variant="primary"
          icon={ArrowRight}
          size="md"
          loading={loading}
          className="w-full mt-2"
        >
          Sign In
        </Button>
      </form>

      <div className="text-center text-xs text-slate-400 pt-3 border-t border-slate-800">
        Don't have an account?{" "}
        <Link to="/auth/register" className="text-purple-400 font-semibold hover:underline">
          Create account
        </Link>
      </div>
    </div>
  );
}
