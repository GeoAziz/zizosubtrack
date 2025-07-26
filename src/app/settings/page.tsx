import AppLayout from "@/components/app-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto space-y-8">
        <header>
          <h1 className="text-4xl font-bold font-headline">Settings</h1>
          <p className="text-muted-foreground">Configure your Zizo_SubTrack experience.</p>
        </header>

        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Manage your personal information.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" defaultValue="Agent Z" className="input-glow" />
             </div>
             <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="agent@zizo.io" disabled />
             </div>
             <Button className="btn-glow">Save Changes</Button>
          </CardContent>
        </Card>

        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Preferences</CardTitle>
            <CardDescription>Customize the app's appearance and notifications.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <Label htmlFor="theme-toggle" className="mb-2">Theme</Label>
                    <p className="text-sm text-muted-foreground">Current: Deep Space (Dark)</p>
                </div>
                <Switch id="theme-toggle" aria-label="Toggle theme" checked disabled />
            </div>
            <div className="space-y-2">
                <Label htmlFor="timezone">Timezone</Label>
                <Select defaultValue="nairobi">
                    <SelectTrigger id="timezone" className="w-[280px] input-glow">
                        <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="nairobi">Africa/Nairobi (GMT+3)</SelectItem>
                        <SelectItem value="london">Europe/London (GMT+1)</SelectItem>
                        <SelectItem value="new-york">America/New_York (GMT-4)</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="flex items-center justify-between">
                <div>
                    <Label htmlFor="email-notifications" className="mb-2">Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive alerts for upcoming payments.</p>
                </div>
                <Switch id="email-notifications" checked />
            </div>
            <Button className="btn-glow">Update Preferences</Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
