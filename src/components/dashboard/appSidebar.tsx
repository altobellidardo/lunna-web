// import { Calendar, Home, Inbox, Settings } from 'lucide-react'
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarGroup,
//   SidebarGroupContent,
//   SidebarGroupLabel,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   SidebarFooter,
//   SidebarHeader
// } from '@/components/ui/sidebar'
// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { SignOut } from '@/components/auth/signOut'

// Menu items.
// const items = [
//   {
//     title: 'Inicio',
//     url: '/dashboard',
//     icon: Home,
//   },
//   {
//     title: 'Eventos',
//     url: '/dashboard/events',
//     icon: Calendar,
//   },
//   {
//     title: 'Entradas',
//     url: '/dashboard/tickets',
//     icon: Inbox,
//   },
//   {
//     title: 'Configuración',
//     url: '/dashboard/settings',
//     icon: Settings,
//   },
// ]

export function AppSidebar ({ user }: { user?: { name: string; image?: string; email: string } }) {
  return (
    <SignOut />
  )
  // return (
  //   <Sidebar collapsible='icon'>
  //     <SidebarHeader className='p-4 border-b'>
  //       <h2 className='text-xl font-bold px-2 truncate'>Lunna</h2>
  //     </SidebarHeader>
  //     <SidebarContent>
  //       <SidebarGroup>
  //         <SidebarGroupLabel>Aplicación</SidebarGroupLabel>
  //         <SidebarGroupContent>
  //           <SidebarMenu>
  //             {items.map((item) => (
  //               <SidebarMenuItem key={item.title}>
  //                 <SidebarMenuButton asChild tooltip={item.title}>
  //                   <a href={item.url}>
  //                     <item.icon />
  //                     <span>{item.title}</span>
  //                   </a>
  //                 </SidebarMenuButton>
  //               </SidebarMenuItem>
  //             ))}
  //           </SidebarMenu>
  //         </SidebarGroupContent>
  //       </SidebarGroup>
  //     </SidebarContent>
  //     <SidebarFooter className='border-t p-4'>
  //       <div className='flex items-center gap-4 px-2 w-full overflow-hidden'>
  //         <Avatar className='h-8 w-8'>
  //           <AvatarImage src={user?.image} />
  //           <AvatarFallback>{user?.name?.substring(0, 2).toUpperCase() || 'CN'}</AvatarFallback>
  //         </Avatar>
  //         <div className='flex flex-col truncate'>
  //           <span className='text-sm font-medium truncate'>{user?.name}</span>
  //           <span className='text-xs text-muted-foreground truncate'>{user?.email}</span>
  //         </div>
  //       </div>
  //       <div className='mt-2 text-center'>
  //         {/* SignOut trigger tailored for sidebar or just placed here */}
  //         {/* The SignOut component likely returns a button, we might need to style it or just let it be. */}
  //         <SignOut />
  //       </div>
  //     </SidebarFooter>
  //   </Sidebar>
  // )
}
