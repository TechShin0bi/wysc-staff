import { useTranslations } from 'next-intl';
import { Button } from 'react-bootstrap';

interface EditRoleModalProps {
  roleName: string;
  onSave: (newRoleName: string) => void;
  onClose: () => void;
}

const EditRoleModal = ({ roleName, onSave, onClose }: EditRoleModalProps) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const newRoleName = formData.get('roleName') as string;
    onSave(newRoleName);
  };
  const t = useTranslations()

  return (
    <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h4 className="modal-title">{t('RolesPermissions.modals.editRole.title')}</h4>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Close"
            />
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label htmlFor="roleName" className="form-label">{t('RolesPermissions.modals.Common.roleName')}</label>
                <input
                  type="text"
                  className="form-control"
                  id="roleName"
                  name="roleName"
                  defaultValue={roleName}
                  required
                />
              </div>
            </div>
            <div className="modal-footer">
              <Button variant="secondary" onClick={onClose}>
                {t("Common.cancel")}
              </Button>
              <Button variant="primary" type="submit">
                {t('RolesPermissions.modals.editRole.save')}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditRoleModal;
