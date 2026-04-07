import { createLazyFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { SettingsSidebar } from "@/components/settings/settings-sidebar";
import { ProfileForm } from "@/components/settings/profile-form";
import { AccountForm } from "@/components/settings/account-form";
import { PrivacyForm } from "@/components/settings/privacy-form";

function NotificationsForm() {
    return (
        <div className="p-4 text-muted-foreground text-sm">
            Pengaturan notifikasi belum tersedia.
        </div>
    );
}

function SettingsPage() {
    const [activeTab, setActiveTab] = useState("profile");

    const renderContent = () => {
        switch (activeTab) {
            case "profile":
                return <ProfileForm />;
            case "account":
                return <AccountForm />;
            case "privacy":
                return <PrivacyForm />;
            case "notifications":
                return <NotificationsForm />;
            default:
                return <ProfileForm />;
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <div className="max-w-4xl mx-auto px-4 py-6">
                <div className="flex gap-6">
                    <div className="w-64 shrink-0 hidden md:block">
                        <SettingsSidebar
                            activeTab={activeTab}
                            onTabChange={setActiveTab}
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        {renderContent()}
                    </div>
                </div>
            </div>
        </div>
    );
}

export const Route = createLazyFileRoute("/settings")({
    component: SettingsPage,
});
