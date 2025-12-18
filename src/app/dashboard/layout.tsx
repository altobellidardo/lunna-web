// import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { AppSidebar } from '../../components/dashboard/appSidebar'
import { getSession } from '@/lib/auth-actions'
import { redirect } from 'next/navigation'

export default async function DashboardLayout ({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getSession()
  if (!session.data) redirect('/')

  return (
  // <SidebarProvider>
  //   <AppSidebar user={{
  //     ...session.data.user,
  //     image: session.data.user.image || undefined
  //   }}
  //   />
    <main className='w-full'>
      <div className='flex items-center p-4 border-b'>
        <AppSidebar />
        {/* <SidebarTrigger /> */}
        <span className='ml-4 text-sm font-medium'>Dashboard</span>
      </div>
      <div className='p-4'>
        {children}
      </div>
    </main>
  // </SidebarProvider>
  )
}
