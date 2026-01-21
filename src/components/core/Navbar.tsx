"use client"
import apiCall from "@/lib/axiosinstance";
import useAuthStore from "@/store/authStore";
import Link from "next/link";
import * as React from "react";
import { Button } from "../ui/button";

interface INavbarProps {}

const Navbar: React.FunctionComponent<INavbarProps> = (props) => {
  const { email, onLogOut } = useAuthStore()

  React.useEffect(() => {
    if (email) return

    const auth = localStorage.getItem("token_key")
    if (!auth) return
  
    const refreshToken = async () => {
      try {
        const res = await apiCall.get("/api/accounts/refresh", {
          headers: {
            Authorization: `Bearer ${auth}`,
          }
        })
        const { token, user } = res.data.data
        localStorage.setItem("token_key", token)
  
        useAuthStore.setState({
          name: user.name,
          email: user.email,
        })
      } catch (error) {
        localStorage.removeItem("token_key")
        onLogOut()
      }
    }
  
    refreshToken()
  }, []);  
  
  return (
    <nav className="bg-red-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-xl font-extrabold">
            <span>DashAPP</span>
          </Link>
          {/* Navigation */}
          <div className="flex items-center gap-4">
            <Link href="/blogs">
              <span>Blogs</span>
            </Link>
            <Link href="/about">
              <span>About</span>
            </Link>
            <Link href="/contact">
              <span>Contact</span>
            </Link>
          </div>
          {/* Navigate Auth */}
          {
            email ? (
              <div className="flex items-center gap-4">
                <p>{email}</p>
                <button onClick={
                  () => {
                    localStorage.removeItem("token_key")
                    onLogOut()
                  }
                }>Sign Out</button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link href="/signin">
                  <Button>Signin</Button>
                </Link>
                <Link href="/signup">
                  <Button>Signup</Button>
                </Link>
              </div>
            )
          }
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
