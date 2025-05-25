import {routes} from '@core/config/routes';
import PageHeader from '@/app/shared/page-header';
import {POS_CART_KEY} from '@/config/constants';
import {metaObject} from '@/config/site.config';
import POSPageView from '@/app/shared/point-of-sale';
import POSDrawer from '@/app/shared/point-of-sale/pos-drawer';
import PosStats from "@shared/point-of-sale/pos-states";
import {CartProvider} from "@/store/quick-cart/cart.context";

export const metadata = {
  ...metaObject('Point of Sale'),
};

const pageHeader = {
  title: 'pos.title',
  breadcrumb: [
    {
      href: routes.organization.dashboard,
      name: 'common.text-home',
    },
    {
      name: 'pos.title',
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
          <PosStats />
        </PageHeader>
        <POSPageView/>
        <POSDrawer className="xl:hidden"/>
      </div>
    </CartProvider>
  );
}
