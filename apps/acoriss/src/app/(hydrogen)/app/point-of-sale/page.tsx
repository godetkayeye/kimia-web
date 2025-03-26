import PosStats from "@/components/atoms/pos-states";
import {CartProvider} from "@/store/quick-cart/cart.context";
import {routes} from "@core/config/routes.ts";
import {POS_CART_KEY} from "@/config/constants.ts";
import PageHeader from "@/components/atoms/page-header.tsx";
import POSDrawer from "@/components/core/pos-drawer";
import POSPageView from "@/components/layouts";

const pageHeader = {
  title: 'Point de vente',
  breadcrumb: [
    {
      href: routes.project.dashboard,
      name: 'Accueil',
    },
    {
      name: 'Point de vente',
    },
  ],
};

export default function PointOfSalePage() {

  return (
    <CartProvider cartKey={POS_CART_KEY}>
      <div>
        <PageHeader
          title={pageHeader.title}
          breadcrumb={pageHeader.breadcrumb}
          className="[&_h2]:font-lexend [&_h2]:font-bold"
        >
          <PosStats/>
        </PageHeader>
        <POSPageView/>
        <POSDrawer className="xl:hidden"/>
      </div>
    </CartProvider>
  );
}
