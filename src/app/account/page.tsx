
'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import OrdersTab from "@/components/account/orders-tab";
import DownloadsTab from "@/components/account/downloads-tab";
import ProfileTab from "@/components/account/profile-tab";
import { ListOrdered, Download, UserCircle } from "lucide-react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export default function AccountPage() {
  return (
    <>
      <Header />
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="mb-8">
          <h1 className="font-headline text-4xl font-bold tracking-tight">My Account</h1>
          <p className="mt-2 text-lg text-muted-foreground">Manage your orders, downloads, and personal information.</p>
        </div>
        <Tabs defaultValue="orders" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-lg">
              <TabsTrigger value="orders">
                  <ListOrdered className="mr-2 h-4 w-4"/> Orders
              </TabsTrigger>
              <TabsTrigger value="downloads">
                  <Download className="mr-2 h-4 w-4"/> Downloads
              </TabsTrigger>
              <TabsTrigger value="profile">
                  <UserCircle className="mr-2 h-4 w-4"/> Profile
              </TabsTrigger>
          </TabsList>
          <TabsContent value="orders">
              <OrdersTab />
          </TabsContent>
          <TabsContent value="downloads">
              <DownloadsTab />
          </TabsContent>
          <TabsContent value="profile">
              <ProfileTab />
          </TabsContent>
          </Tabs>
      </div>
      <Footer />
    </>
  )
}
