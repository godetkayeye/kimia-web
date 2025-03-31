import {getCookie} from "cookies-next";
import {organizationCookiesKey} from "@/config/constants";
import {Organization} from "@/types";


const organization = getCookie(organizationCookiesKey)
const currentOrganization = organization ? JSON.parse(organization) as Organization : undefined

export default currentOrganization
