import { TableData } from "@/data/interface";
import { rolesPermissionsData } from "@/data/json/rolesPermissions";
import ActionButtons from "./ActionButtons";
import DataTable from "@/components/common/dataTable";
import { useTranslations } from "next-intl";

interface RolesTableProps {
  onEdit: (role: TableData) => void;
  onDelete: (role: TableData) => void;
}

const RolesTable = ({ onEdit, onDelete }: RolesTableProps) => {
  const data = rolesPermissionsData;
  const t = useTranslations()
  
  const columns = [
    {
      title: t("RolesPermissions.modals.Common.roleName"),
      dataIndex: "roleName",
      sorter: (a: TableData, b: TableData) =>
        a.roleName.localeCompare(b.roleName),
    },
    {
      title: t("Common.createdOn"),
      dataIndex: "createdOn",
      sorter: (a: TableData, b: TableData) =>
        new Date(a.createdOn).getTime() - new Date(b.createdOn).getTime(),
    },
    {
      title: t("Common.actions"),
      dataIndex: "action",
      render: (_: any, record: TableData) => (
        <ActionButtons 
          onEdit={() => onEdit(record)}
          onDelete={() => onDelete(record)}
        />
      ),
    },
  ];

  return <DataTable columns={columns} dataSource={data} Selection={true} />;
};

export default RolesTable;
