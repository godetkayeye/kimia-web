import {Flex, Tooltip} from "rizzui";
import cn from "@core/utils/class-names";
import ModalButton from "@shared//modal-button.tsx";
import ReportPage from "@shared//report/view/details.tsx";
import EyeIcon from "@core/components/icons/eye.tsx";

export default function TableRowActionGroup({report, className}: {
    report?: any;
    className?: string;
}) {
    return (
        <Flex
            align="center"
            justify="end"
            gap="3"
            className={cn("pe-3", className)}
        >
            <Tooltip
                size="sm"
                content="Voir"
                placement="top"
                color="invert"
            >
                <ModalButton
                    icon={<EyeIcon className="size-4"/>}
                    view={<ReportPage report={report} />}
                    customSize="600px"
                    variant="outline"
                    size="sm"
                    className="mt-0 w-full @lg:w-auto"
                />
            </Tooltip>
        </Flex>
    );
}
