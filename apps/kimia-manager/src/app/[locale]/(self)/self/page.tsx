import {metaObject} from '@/config/site.config';
import SelfPage from "@/app/shared/self";

export const metadata = {
  ...metaObject('Self page'),
};


export default function Self() {

  return <SelfPage />;
}