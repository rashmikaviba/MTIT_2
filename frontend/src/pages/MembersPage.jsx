import React, { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import memberService from '../services/memberService';
import ModalForm from '../components/ModalForm';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';

/**
 * Members management page with table, search, and CRUD operations.
 */
const MembersPage = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [membershipFilter, setMembershipFilter] = useState('');

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const res = await memberService.getMembers();
      setMembers(res.data || []);
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || 'Failed to load members';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const openAddModal = () => {
    setSelectedMember(null);
    setModalOpen(true);
  };

  const openEditModal = (member) => {
    setSelectedMember(member);
    setModalOpen(true);
  };

  const openDeleteConfirm = (member) => {
    setSelectedMember(member);
    setConfirmOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedMember(null);
  };

  const closeConfirm = () => {
    setConfirmOpen(false);
    setSelectedMember(null);
  };

  const handleSaveMember = async (values) => {
    const payload = {
      ...values,
      joinDate: values.joinDate,
      expiryDate: values.expiryDate,
      isActive: Boolean(values.isActive),
    };

    try {
      setProcessing(true);
      if (selectedMember) {
        const res = await memberService.updateMember(selectedMember._id, payload);
        if (res.success) {
          toast.success(res.message || 'Member updated');
        }
      } else {
        const res = await memberService.createMember(payload);
        if (res.success) {
          toast.success(res.message || 'Member created');
        }
      }
      await fetchMembers();
      closeModal();
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || 'Failed to save member';
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  const handleDeleteMember = async () => {
    if (!selectedMember) return;
    try {
      setProcessing(true);
      const res = await memberService.deleteMember(selectedMember._id);
      if (res.success) {
        toast.success(res.message || 'Member deleted');
      }
      await fetchMembers();
      closeConfirm();
    } catch (error) {
      const message =
        error.response?.data?.message || error.message || 'Failed to delete member';
      toast.error(message);
    } finally {
      setProcessing(false);
    }
  };

  const filteredMembers = useMemo(() => {
    return members.filter((m) => {
      const matchesName =
        !searchTerm ||
        m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = !membershipFilter || m.membershipType === membershipFilter;
      return matchesName && matchesType;
    });
  }, [members, searchTerm, membershipFilter]);

  const memberFields = [
    {
      name: 'name',
      label: 'Name',
      type: 'text',
      validation: { required: 'Name is required' },
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      validation: {
        required: 'Email is required',
        pattern: {
          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: 'Please enter a valid email address',
        },
      },
    },
    {
      name: 'phone',
      label: 'Phone',
      type: 'text',
      validation: { required: 'Phone is required' },
    },
    {
      name: 'membershipType',
      label: 'Membership Type',
      type: 'select',
      options: [
        { label: 'Basic', value: 'basic' },
        { label: 'Premium', value: 'premium' },
        { label: 'VIP', value: 'vip' },
      ],
      validation: { required: 'Membership type is required' },
    },
    {
      name: 'joinDate',
      label: 'Join Date',
      type: 'date',
      validation: { required: 'Join date is required' },
    },
    {
      name: 'expiryDate',
      label: 'Expiry Date',
      type: 'date',
      validation: { required: 'Expiry date is required' },
    },
    {
      name: 'isActive',
      label: 'Active Member',
      type: 'checkbox',
    },
  ];

  const defaultValues = selectedMember
    ? {
        name: selectedMember.name,
        email: selectedMember.email,
        phone: selectedMember.phone,
        membershipType: selectedMember.membershipType,
        joinDate: selectedMember.joinDate?.slice(0, 10),
        expiryDate: selectedMember.expiryDate?.slice(0, 10),
        isActive: selectedMember.isActive,
      }
    : {
        name: '',
        email: '',
        phone: '',
        membershipType: '',
        joinDate: '',
        expiryDate: '',
        isActive: true,
      };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 space-y-3 sm:space-y-0">
        <h1 className="text-2xl font-bold text-gray-800">Members</h1>
        <button
          onClick={openAddModal}
          className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-md hover:bg-indigo-700"
        >
          Add Member
        </button>
      </div>

      <div className="bg-white rounded-lg shadow p-4 mb-4">
        <div className="flex flex-col md:flex-row md:items-center md:space-x-4 space-y-3 md:space-y-0">
          <input
            type="text"
            placeholder="Search by name or email"
            className="w-full md:w-1/2 border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            className="w-full md:w-48 border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={membershipFilter}
            onChange={(e) => setMembershipFilter(e.target.value)}
          >
            <option value="">All Memberships</option>
            <option value="basic">Basic</option>
            <option value="premium">Premium</option>
            <option value="vip">VIP</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left font-medium text-gray-500">Name</th>
                <th className="px-4 py-2 text-left font-medium text-gray-500">Email</th>
                <th className="px-4 py-2 text-left font-medium text-gray-500">Membership</th>
                <th className="px-4 py-2 text-left font-medium text-gray-500">Status</th>
                <th className="px-4 py-2 text-right font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredMembers.length === 0 && (
                <tr>
                  <td className="px-4 py-4 text-center text-gray-500" colSpan={5}>
                    No members found.
                  </td>
                </tr>
              )}
              {filteredMembers.map((member) => (
                <tr key={member._id}>
                  <td className="px-4 py-2 whitespace-nowrap">{member.name}</td>
                  <td className="px-4 py-2 whitespace-nowrap">{member.email}</td>
                  <td className="px-4 py-2 whitespace-nowrap capitalize">
                    {member.membershipType}
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        member.isActive
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {member.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap text-right space-x-2">
                    <button
                      onClick={() => openEditModal(member)}
                      className="px-2 py-1 text-xs rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => openDeleteConfirm(member)}
                      className="px-2 py-1 text-xs rounded-md bg-red-500 text-white hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <ModalForm
        isOpen={modalOpen}
        title={selectedMember ? 'Edit Member' : 'Add Member'}
        fields={memberFields}
        defaultValues={defaultValues}
        submitLabel={selectedMember ? 'Update' : 'Create'}
        onClose={closeModal}
        onSubmit={handleSaveMember}
        isSubmitting={processing}
      />

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Member"
        message={
          selectedMember
            ? `Are you sure you want to delete ${selectedMember.name}?`
            : 'Are you sure you want to delete this member?'
        }
        onConfirm={handleDeleteMember}
        onCancel={closeConfirm}
        isProcessing={processing}
      />
    </div>
  );
};

export default MembersPage;

