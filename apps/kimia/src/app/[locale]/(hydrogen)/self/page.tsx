import {metaObject} from '@/config/site.config.tsx';
import SelfPage from "@shared//self";

export const metadata = {
  ...metaObject('Self page'),
};


export default function Self() {

  return <SelfPage />;
}