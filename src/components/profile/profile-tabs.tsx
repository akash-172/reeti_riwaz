"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProfileDetails } from "@/components/profile/profile-details";
import { OrderHistory } from "@/components/profile/order-history";
import { Card } from "@/components/ui/card";

export function ProfileTabs() {
  return (
    <Card className="p-6">
      <Tabs defaultValue="details" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 max-w-[400px]">
          <TabsTrigger value="details">Profile Details</TabsTrigger>
          <TabsTrigger value="orders">Order History</TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="space-y-6">
          <ProfileDetails />
        </TabsContent>

        <TabsContent value="orders" className="space-y-6">
          <OrderHistory />
        </TabsContent>
      </Tabs>
    </Card>
  );
}
