'use client';
import { useState } from 'react';
import Link from 'next/link';
import { TableData } from '@/data/interface';
import routes from '@/routes';
import PredefinedDateRanges from '@/components/common/DatePicker';
import TooltipOption from '@/components/common/TooltipOption';
import {
  Breadcrumb,
  AddRoleModal,
  EditRoleModal,
  RolesTable,
  SortDropdown,
} from './components/roles';

const RolesPermissions = () => {
  const [editingRole, setEditingRole] = useState<TableData | null>(null);
  const [deletingRole, setDeletingRole] = useState<TableData | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleEditRole = (role: TableData) => {
    setEditingRole(role);
    setShowEditModal(true);
  };

  const handleDeleteRole = (role: TableData) => {
    setDeletingRole(role);
    setShowDeleteModal(true);
  };

  const handleSaveEdit = (newRoleName: string) => {
    if (editingRole) {
      // TODO: Implement save logic here
      console.log(`Saving role ${editingRole.id} with new name: ${newRoleName}`);
      setShowEditModal(false);
      setEditingRole(null);
    }
  };

  const handleConfirmDelete = () => {
    if (deletingRole) {
      // TODO: Implement delete logic here
      console.log(`Deleting role: ${deletingRole.roleName}`);
      setShowDeleteModal(false);
      setDeletingRole(null);
    }
  };

  return (
    <div className="page-wrapper">
      <div className="content">
        {/* Page Header */}
        <div className="d-md-flex d-block align-items-center justify-content-between mb-3">
          <div className="my-auto mb-2">
            <h3 className="page-title mb-1">Roles &amp; Permissions</h3>
            <nav>
              <Breadcrumb />
            </nav>
          </div>
          <div className="d-flex my-xl-auto right-content align-items-center flex-wrap">
            <TooltipOption />
            <div className="mb-2">
              <Link
                href="#"
                className="btn btn-primary d-flex align-items-center"
                data-bs-toggle="modal"
                data-bs-target="#add_role"
              >
                <i className="ti ti-square-rounded-plus me-2" />
                Add Role
              </Link>
            </div>
          </div>
        </div>
        {/* /Page Header */}

        {/* Roles List */}
        <div className="card">
          <div className="card-header d-flex align-items-center justify-content-between flex-wrap pb-0">
            <h4 className="mb-3">Roles &amp; Permissions List</h4>
            <div className="d-flex align-items-center flex-wrap">
              <div className="input-icon-start mb-3 me-2 position-relative">
                <PredefinedDateRanges />
              </div>
              <SortDropdown />
            </div>
          </div>
          <div className="card-body p-0 py-3">
            <RolesTable 
              onEdit={handleEditRole} 
              onDelete={handleDeleteRole} 
            />
          </div>
        </div>
        {/* /Roles List */}
      </div>

      {/* Modals */}
      <AddRoleModal />
      
      {showEditModal && editingRole && (
        <EditRoleModal 
          roleName={editingRole.roleName}
          onSave={handleSaveEdit}
          onClose={() => setShowEditModal(false)}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && deletingRole && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h4 className="modal-title">Delete Role</h4>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                  aria-label="Close"
                />
              </div>
              <div className="modal-body">
                <div className="text-center">
                  <div className="mb-4">
                    <i className="ti ti-trash text-danger display-5" />
                  </div>
                  <h5>Are you sure you want to delete this role?</h5>
                  <p>This action cannot be undone.</p>
                </div>
              </div>
              <div className="modal-footer justify-content-center">
                <button 
                  className="btn btn-light" 
                  onClick={() => setShowDeleteModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-danger"
                  onClick={handleConfirmDelete}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RolesPermissions;
