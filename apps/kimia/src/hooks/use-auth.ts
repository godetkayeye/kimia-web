import { useDispatch} from 'react-redux'
import {jwtDecode} from "jwt-decode"
import {useRouter} from "next/navigation";
import {siteConfig} from "@/config/site.config";
import {onSignInSuccess, onSignOutSuccess} from "@/store/auth/sessionSlice";
import {setUser, userLoggedOut} from "@/store/auth/userSlice";
import {establishmentLoggedOut} from "@/store/establishment/establishmentSlice";
import {useSession} from "next-auth/react";

function useAuth() {
  const dispatch = useDispatch()
  const { data: session } = useSession()
  const user = session?.user

  const router = useRouter()

  const signOut = async () => {
    dispatch(onSignOutSuccess())
    dispatch(userLoggedOut())
    dispatch(establishmentLoggedOut())
    router.push(siteConfig.unAuthenticatedEntryPath)
  }

  const signIn = (token: string) => {
    dispatch(setUser(jwtDecode(token)));
    dispatch(onSignInSuccess(token));
  }


  return {
    user,
    signIn,
    signOut,
  }
}

export default useAuth
