
'use client';

import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function AdminDashboardPage() {
  return (
    <>
      <Header />
      <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="flex items-center justify-between mb-8">
            <div>
                <h1 className="font-headline text-4xl font-bold tracking-tight">Admin Dashboard</h1>
                <p className="mt-2 text-lg text-muted-foreground">Manage your store's products, orders, and users.</p>
            </div>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Product
            </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle>Total Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold">$12,450.00</p>
                    <p className="text-sm text-muted-foreground">+5% from last month</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Total Orders</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold">452</p>
                    <p className="text-sm text-muted-foreground">20 new orders this week</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>New Users</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-3xl font-bold">89</p>
                    <p className="text-sm text-muted-foreground">+15% from last month</p>
                </CardContent>
            </Card>
        </div>
      </div>
      <Footer />
    </>
  );
}
