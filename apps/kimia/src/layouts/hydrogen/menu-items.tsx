import { routes } from "@/config/routes";
import {
  PiHouse,
  PiCreditCardDuotone,
} from "react-icons/pi";

// Note: do not add href in the label object, it is rendering as label
export const menuItems = [
  // label start
  {
    name: "layout.sidebar-menu-home",
  },
  // label end
  {
    name: "layout.sidebar-menu-dashboard",
    href: routes.dashboard,
    icon: <PiHouse />,
  },
  {
    name: 'pos.title',
    href: routes.pos.index,
    icon: <PiCreditCardDuotone />,
  },
];
