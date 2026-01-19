import { useTranslations } from "next-intl";

const AddRoleModal = () => {
  const t = useTranslations();

  return (
    <div className="modal fade" id="add_role">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h4 className="modal-title">{t('RolesPermissions.addRoleButton')}</h4>
            <button
              type="button"
              className="btn-close custom-btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            >
              <i className="ti ti-x" />
            </button>
          </div>
          <form>
            <div className="modal-body">
              <div className="row">
                <div className="col-md-12">
                  <div className="mb-0">
                    <label className="form-label">{t('RolesPermissions.modals.Common.roleName')}</label>
                    <input type="text" className="form-control" />
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-light me-2"
                data-bs-dismiss="modal"
              >
                {t('Common.cancel')}
              </button>
              <button type="submit" className="btn btn-primary">
                {t('RolesPermissions.modals.addRole.save')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddRoleModal;
