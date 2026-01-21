"use client";
import * as React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { useRouter } from "next/navigation";
import apiCall from "@/lib/axiosinstance";
import useAuthStore from "@/store/authStore";

interface ISignInPageProps {

}

const SignInPage: React.FunctionComponent<ISignInPageProps> = (props) => {
  const router = useRouter();
  const { onLogin } = useAuthStore()
  const emailRef = React.useRef<HTMLInputElement>(null);
  const passwordRef = React.useRef<HTMLInputElement>(null);

  // Function to submit
  const onBtSignin = async () => {
    try {
      if (emailRef.current?.value && passwordRef.current?.value) {
        const res = await apiCall.post(
          "/api/accounts/login",
          {
            email: emailRef.current.value,
            password: passwordRef.current.value,
          }
        );
        const data = res.data.data
        alert(`Welcome ${data.user.name}`);
        localStorage.setItem('token_key', data.token)
        onLogin({
          email: data.user.email,
          name: data.user.name,
        })
        router.push("/");
      } else {
        alert("Fill in all form");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="w-96 bg-white p-6 shadow rounded-2xl m-auto">
      <h2 className="text-xl font-bold mb-4">Sign Up</h2>
      <form className="space-y-4">
        <Input type="email" placeholder="Input Email" ref={emailRef} />
        <Input type="password" placeholder="Input Password" ref={passwordRef} />
        <Button type="button" className="w-full" onClick={onBtSignin}>
          Sign In
        </Button>
      </form>
    </div>
  );
};

export default SignInPage;
