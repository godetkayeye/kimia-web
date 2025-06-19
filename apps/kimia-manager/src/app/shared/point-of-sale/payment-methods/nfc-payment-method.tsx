// TODO: Implement nfc feature
import errorAnimation from "@public/img/animations/error.gif"
import {useTranslations} from "next-intl";
import Image from "next/image";
import {useGetNFCReadersQuery} from "@core/services/nfcQuery";

export default function NfcPaymentMethod() {
    const t = useTranslations("");
    const {
        data: readers = [],
        isLoading: readersLoading,
        refetch: refetchReaders
    } = useGetNFCReadersQuery();

    return (
        <div className="w-full flex flex-col mt-5 items-center justify-center">
            {readersLoading ? (
                <div className="flex items-center justify-center">
                    <div className="loader"/>
                </div>
            ) : (
                readers.length === 0 && (
                    <div className="flex flex-col items-center justify-center">
                        <p>
                            {t("common.no-nfc-reader-found")}
                        </p>
                        <button
                            onClick={() => refetchReaders()}
                        >
                            {t("common.refresh")}
                        </button>
                    </div>
                )
            )}
            {readers.length == 0 && (
                <>
                    <Image
                        src={errorAnimation}
                        alt="Error animation"
                        width={200}
                        height={200}
                    />
                    <p>
                        {t("common.feature-not-supported-yet")}
                    </p>
                </>
            )}
        </div>
    )
}
