const statusStyles = {
  Pending: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
  'Under Review': 'bg-[#DBEAFE] text-[#1E40AF] border-[#BFDBFE]',
  Approved: 'bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]',
  Hired: 'bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]',
  Resolved: 'bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]',
  Active: 'bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]',
  Shortlisted: 'bg-[#DBEAFE] text-[#1E40AF] border-[#BFDBFE]',
  Interviewed: 'bg-[#E0E7FF] text-[#3730A3] border-[#C7D2FE]',
  'In Progress': 'bg-[#DBEAFE] text-[#1E40AF] border-[#BFDBFE]',
  New: 'bg-[#F3F4F6] text-[#1F2937] border-[#E5E7EB]',
  Inactive: 'bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]',
  Closed: 'bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]',
  Rejected: 'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]',
};

export default function StatusBadge({ status }) {
  const style = statusStyles[status] || 'bg-[#F5F7FA] text-[#252B33] border-[#E1E5EA]';
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border ${style}`}
    >
      {status}
    </span>
  );
}
