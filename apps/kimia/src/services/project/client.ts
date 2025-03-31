import {organizationCookiesKey} from "@/config/constants"
import {Project} from "@/types"
import {getCookie} from "cookies-next"

const e = getCookie(organizationCookiesKey)
const project = e ? JSON.parse(e) as Project : undefined

export default project
