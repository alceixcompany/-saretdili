'use client'
import AdminAuth from '@/components/AdminAuth'
import AdminLayoutContent from '@/components/AdminLayoutContent'

const AdminLayoutWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <AdminAuth>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </AdminAuth>
  );
};

export default AdminLayoutWrapper;
