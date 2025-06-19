import { Link } from 'react-scroll';
import cn from '@core/utils/class-names';
import SimpleBar from '@core/ui/simplebar';
import { useTranslations } from 'next-intl';

export const formParts = {
  generalInfo: 'generalInfo',
  addressInfo: 'addressInfo',
  deliverySettings: 'deliverySettings',
  geolocation: 'geolocation',
};

export default function FormNav({ className }: { className?: string }) {
  const t = useTranslations('zone');
  
  const menuItems = [
    {
      label: t('sections.generalInfo'),
      value: formParts.generalInfo,
    },
    {
      label: t('sections.addressInfo'),
      value: formParts.addressInfo,
    },
    {
      label: t('sections.deliverySettings'),
      value: formParts.deliverySettings,
    },
    {
      label: t('sections.geolocation'),
      value: formParts.geolocation,
    },
  ];

  return (
    <div
      className={cn(
        'sticky top-[68px] z-20 border-b border-gray-300 bg-white py-0 font-medium text-gray-500 @2xl:top-[72px] dark:bg-gray-50 2xl:top-20',
        className
      )}
    >
      <SimpleBar>
        <div className="inline-grid grid-flow-col gap-5 md:gap-7 lg:gap-10">
          {menuItems.map((tab, idx) => (
            <Link
              key={tab.value}
              to={tab.value}
              spy={true}
              hashSpy={true}
              smooth={true}
              offset={idx === 0 ? -250 : -150}
              duration={500}
              className="relative cursor-pointer whitespace-nowrap py-4 hover:text-gray-1000"
              activeClass="active before:absolute before:bottom-0 before:left-0 before:z-[1] before:h-0.5 before:w-full before:bg-gray-1000 font-semibold text-gray-1000"
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </SimpleBar>
    </div>
  );
}