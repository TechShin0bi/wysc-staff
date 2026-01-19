"use client";

import LoadingScreen from "@/components/common/LoadingScreen";
import AuthFeature from "@/components/layout/AuthFeature";
import Feature from "@/components/layout/Feature";
import { useHttpClient } from "@/hook/useHttpClient";
import routes from "@/routes";
import { me, refresh_token_url } from "@/service/endpoints";
import { useAuthActions, useAuthStore } from "@/store/authStore";
import { checkAuthWithCookie } from "@/utils/autth";
import { authTokenExpiration } from "@/utils/const ";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ReactNode, useCallback, useEffect, useState } from "react";

export default function AuthGate({ children }: { children: ReactNode }) {
  const { isAuthenticated, user } = useAuthStore();
  const http = useHttpClient();
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const { login } = useAuthActions();

  const verifyAuth = useCallback(async () => {
  const refreshToken = async () => {
    try {
      await http.post(refresh_token_url);
      return true;
    } catch {
      return false;
    }
  };

  const auth = await checkAuthWithCookie(authTokenExpiration, refreshToken);
  console.log(auth);
  
  if (!auth) {
    const redirectUrl = searchParams.get("callbackUrl") || routes.login;
    router.replace(redirectUrl);
  }
  if (!user) {
    try {
      const data = await http.get(me);
      login(data);
      console.log("User data:", data);
    } catch (error) {
      console.log("Error fetching user data:", error);
    }
  }
  setLoading(false);
}, [http, searchParams, router, routes.login, user, login, me, authTokenExpiration]);

useEffect(() => {
  verifyAuth();
}, [verifyAuth]);

  if (loading) return <LoadingScreen message="Loading user data..." />;

  return user ? (
    <Feature>{children}</Feature>
  ) : (
    <AuthFeature>{children}</AuthFeature>
  );
}
