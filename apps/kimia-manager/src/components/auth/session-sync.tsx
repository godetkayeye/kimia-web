"use client";

import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser, setLoading } from "@/store/user/userSlice";
import { User } from "@core/types/user";

export default function SessionSync() {
  const { data: session, status } = useSession();
  const dispatch = useDispatch();

  useEffect(() => {
    if (status === "loading") {
      dispatch(setLoading(true));
    } else {
      dispatch(setUser(session?.user as unknown as User | null));
    }
  }, [session, status, dispatch]);

  return null; // Ce composant ne rend rien
}