import {useSelector, useDispatch} from 'react-redux'
import {jwtDecode} from "jwt-decode"
import {useRouter} from "next/navigation";
import {siteConfig} from "@/config/site.config";
import {onSignInSuccess, onSignOutSuccess} from "@/store/auth/sessionSlice";
import {setUser, userLoggedOut} from "@/store/auth/userSlice";
import {establishmentLoggedOut} from "@/store/establishment/establishmentSlice";
import {User} from "@/types";
import { RootState } from '@/store';

function useAuth() {
  const dispatch = useDispatch()

  const router = useRouter()

  const signOut = async () => {
    dispatch(onSignOutSuccess())
    dispatch(userLoggedOut())
    dispatch(establishmentLoggedOut())
    router.push(siteConfig.unAuthenticatedEntryPath)
  }

  let user: User = useSelector((state: RootState) => state.auth.user)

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
