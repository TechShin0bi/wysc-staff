import Link from "next/link";
import routes from "@/routes";
import { useTranslations } from "next-intl";

interface ActionButtonsProps {
    onEdit: () => void;
    onDelete: () => void;
}

const ActionButtons = ({ onEdit, onDelete }: ActionButtonsProps) => {
const t = useTranslations('RolesPermissions');
    return (
        <div className="d-flex align-items-center">
            <button
                onClick={onEdit}
                className="btn btn-outline-light bg-white btn-icon d-flex align-items-center justify-content-center rounded-circle p-0 me-2 border-0"
                data-bs-toggle="modal"
                data-bs-target="#edit_role"
            >
                <i className="ti ti-edit-circle text-primary" />
            </button>
            <Link
                href={routes.permissions}
                className="btn btn-outline-light bg-white btn-icon d-flex align-items-center justify-content-center rounded-circle p-0 me-2"
            >
                <i className="ti ti-shield text-skyblue" />
            </Link>
            <button
                onClick={onDelete}
                className="btn btn-outline-light bg-white btn-icon d-flex align-items-center justify-content-center rounded-circle p-0 me-3 border-0"
                data-bs-toggle="modal"
                data-bs-target="#delete-modal"
            >
                <i className="ti ti-trash-x text-danger" />
            </button>
        </div>
    );
}

export default ActionButtons;
