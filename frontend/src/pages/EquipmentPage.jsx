import React, { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import equipmentService from '../services/equipmentService';
import ModalForm from '../components/ModalForm';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';

/**
 * Equipment management page with table and CRUD operations.
 */
const EquipmentPage = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [processing, setProcessing] = useState(false);

  const fetchEquipment = async () => {
    try {
      setLoading(true);
      const res = await equipmentService.getEquipment();
      setEquipment(res.data || []);
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || 'Failed to load equipment';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  const openAddModal = () => {
    setSelectedItem(null);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setSelectedItem(item);
    setModalOpen(true);
  };

  const openDeleteConfirm = (item) => {
    setSelectedItem(item);
    setConfirmOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedItem(null);
  };

  const closeConfirm = () => {
    setConfirmOpen(false);
    setSelectedItem(null);
  };

  const handleSaveEquipment = async (values) => {
    const payload = {
      ...values,
      purchaseDate: values.purchaseDate,
      maintenanceDue: values.maintenanceDue,
    };

    try {
      setProcessing(true);
      if (selectedItem) {
        const res = await equipmentService.updateEquipment(selectedItem._id, payload);
        if (res.success) {
          toast.success(res.message || 'Equipment updated');
        }
      } else {
        const res = await equipmentService.createEquipment(payload);
        if (res.success) {
          toast.success(res.message || 'Equipment created');
        }
      }
      await fetchEquipment();
      closeModal();
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || 'Failed to save equipment';
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  const handleDeleteEquipment = async () => {
    if (!selectedItem) return;
    try {
      setProcessing(true);
      const res = await equipmentService.deleteEquipment(selectedItem._id);
      if (res.success) {
        toast.success(res.message || 'Equipment deleted');
      }
      await fetchEquipment();
      closeConfirm();
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || 'Failed to delete equipment';
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  const now = useMemo(() => new Date(), []);

  const isDueSoon = (maintenanceDate) => {
    const due = new Date(maintenanceDate);
    const diffDays = (due - now) / (1000 * 60 * 60 * 24);
    return diffDays <= 7;
  };

  const equipmentFields = [
    {
      name: 'name',
      label: 'Name',
      type: 'text',
      validation: { required: 'Name is required' },
    },
    {
      name: 'category',
      label: 'Category',
      type: 'text',
      validation: { required: 'Category is required' },
    },
    {
      name: 'condition',
      label: 'Condition',
      type: 'select',
      options: [
        { label: 'Good', value: 'good' },
        { label: 'Fair', value: 'fair' },
        { label: 'Poor', value: 'poor' },
      ],
      validation: { required: 'Condition is required' },
    },
    {
      name: 'purchaseDate',
      label: 'Purchase Date',
      type: 'date',
      validation: { required: 'Purchase date is required' },
    },
    {
      name: 'maintenanceDue',
      label: 'Maintenance Due Date',
      type: 'date',
      validation: { required: 'Maintenance due date is required' },
    },
  ];

  const defaultValues = selectedItem
    ? {
        name: selectedItem.name,
        category: selectedItem.category,
        condition: selectedItem.condition,
        purchaseDate: selectedItem.purchaseDate?.slice(0, 10),
        maintenanceDue: selectedItem.maintenanceDue?.slice(0, 10),
      }
    : {
        name: '',
        category: '',
        condition: '',
        purchaseDate: '',
        maintenanceDue: '',
      };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 space-y-3 sm:space-y-0">
        <h1 className="text-2xl font-bold text-gray-800">Equipment</h1>
        <button
          onClick={openAddModal}
          className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-md hover:bg-indigo-700"
        >
          Add Equipment
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left font-medium text-gray-500">Name</th>
                <th className="px-4 py-2 text-left font-medium text-gray-500">Category</th>
                <th className="px-4 py-2 text-left font-medium text-gray-500">Condition</th>
                <th className="px-4 py-2 text-left font-medium text-gray-500">
                  Maintenance Due
                </th>
                <th className="px-4 py-2 text-right font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {equipment.length === 0 && (
                <tr>
                  <td className="px-4 py-4 text-center text-gray-500" colSpan={5}>
                    No equipment found.
                  </td>
                </tr>
              )}
              {equipment.map((item) => {
                const dueSoon = isDueSoon(item.maintenanceDue);
                return (
                  <tr key={item._id} className={dueSoon ? 'bg-red-50' : ''}>
                    <td className="px-4 py-2 whitespace-nowrap">{item.name}</td>
                    <td className="px-4 py-2 whitespace-nowrap">{item.category}</td>
                    <td className="px-4 py-2 whitespace-nowrap capitalize">{item.condition}</td>
                    <td className="px-4 py-2 whitespace-nowrap">
                      {item.maintenanceDue && item.maintenanceDue.slice(0, 10)}
                    </td>
                    <td className="px-4 py-2 whitespace-nowrap text-right space-x-2">
                      <button
                        onClick={() => openEditModal(item)}
                        className="px-2 py-1 text-xs rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => openDeleteConfirm(item)}
                        className="px-2 py-1 text-xs rounded-md bg-red-500 text-white hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <ModalForm
        isOpen={modalOpen}
        title={selectedItem ? 'Edit Equipment' : 'Add Equipment'}
        fields={equipmentFields}
        defaultValues={defaultValues}
        submitLabel={selectedItem ? 'Update' : 'Create'}
        onClose={closeModal}
        onSubmit={handleSaveEquipment}
        isSubmitting={processing}
      />

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Equipment"
        message={
          selectedItem
            ? `Are you sure you want to delete ${selectedItem.name}?`
            : 'Are you sure you want to delete this equipment?'
        }
        onConfirm={handleDeleteEquipment}
        onCancel={closeConfirm}
        isProcessing={processing}
      />
    </div>
  );
};

export default EquipmentPage;

