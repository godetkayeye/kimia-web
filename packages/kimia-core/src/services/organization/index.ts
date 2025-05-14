import {getCookie} from "cookies-next";
import {organizationCookiesKey} from "@core/config/constants";
import {Organization} from "@core/types/organization";


const organization = getCookie(organizationCookiesKey)
const currentOrganization = organization ? JSON.parse(organization) as Organization : undefined

export default currentOrganization
