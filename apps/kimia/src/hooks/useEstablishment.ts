import {useSelector, useDispatch} from 'react-redux'
import {setEstablishment, initialState} from '@/store/establishment/establishmentSlice'
import {onEstablishmentSignOutSuccess} from '@/store/establishment/sessionSlice'
import {useRouter} from "next/navigation";
import {routes} from "@/config/routes.ts";
import { RootState } from '@/store';

function useEstablishment() {
  const dispatch = useDispatch();
  const router = useRouter();

  const {session: {token, signedIn}, establishment} =  useSelector((state: RootState) => state.establishment)

  const establishmentSignOut = async () => {
    dispatch(onEstablishmentSignOutSuccess())
    dispatch(setEstablishment(initialState))
    router.push(routes.self)
  }

  return {
    authenticated: token && signedIn,
    establishment,
    establishmentSignOut,
  }
}

export default useEstablishment
