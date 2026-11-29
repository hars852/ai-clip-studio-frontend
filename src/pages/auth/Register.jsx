import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { useAppSelector } from "../../hooks/useAppSelector";
import { selectAuth } from "../../redux/selectors";
import { registerUser } from "../../redux/slices/authSlice";
import { registerSchema } from "../../utils/validators";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import toast from "react-hot-toast";

export default function Register() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAppSelector(selectAuth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    try {
      await dispatch(registerUser(data)).unwrap();
      toast.success("Account created successfully!");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err || "Failed to create account");
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-xl font-bold text-white tracking-tight">Create Your Account</h2>
        <p className="text-xs text-slate-400">
          Get 60 free AI video processing minutes today
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Full Name"
          type="text"
          leftIcon={User}
          placeholder="Jane Doe"
          error={errors.name?.message}
          {...register("name")}
        />

        <Input
          label="Email Address"
          type="email"
          leftIcon={Mail}
          placeholder="jane@example.com"
          error={errors.email?.message}
          {...register("email")}
        />

        <Input
          label="Password"
          type="password"
          leftIcon={Lock}
          placeholder="At least 6 characters"
          error={errors.password?.message}
          {...register("password")}
        />

        <Input
          label="Confirm Password"
          type="password"
          leftIcon={Lock}
          placeholder="Repeat password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        {error && <p className="text-xs text-rose-400 text-center">{error}</p>}

        <Button
          type="submit"
          variant="primary"
          icon={ArrowRight}
          size="md"
          loading={loading}
          className="w-full mt-2"
        >
          Create Free Account
        </Button>
      </form>

      <div className="text-center text-xs text-slate-400 pt-3 border-t border-slate-800">
        Already have an account?{" "}
        <Link to="/auth/login" className="text-purple-400 font-semibold hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
}
