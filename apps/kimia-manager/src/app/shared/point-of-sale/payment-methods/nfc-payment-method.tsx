// TODO: Implement nfc feature
import errorAnimation from "@public/img/animations/error.gif"
import { useTranslations } from "next-intl";
import Image from "next/image";

export default function NfcPaymentMethod() {
  const t = useTranslations("");
  return (
    <div className="w-full flex flex-col mt-5 items-center justify-center">
      <Image
        src={errorAnimation}
        alt="Error animation"
        width={200}
        height={200}
      />
      <p>
        {t("common.feature-not-supported-yet")}
      </p>
    </div>
  )
}
