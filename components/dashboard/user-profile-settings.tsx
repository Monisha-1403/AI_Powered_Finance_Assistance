"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Mail, Lock, Palette, Edit2 } from "lucide-react"
import { useTheme } from "@/hooks/use-theme"

export function UserProfileSettings() {
  const { isDark, toggleTheme } = useTheme()
  const [showEditProfile, setShowEditProfile] = useState(false)
  const [showChangePassword, setShowChangePassword] = useState(false)
  const [userName, setUserName] = useState("Alex Johnson")
  const [userEmail, setUserEmail] = useState("alex.johnson@email.com")
  const [profileData, setProfileData] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@email.com",
    phone: "+91 98765 43210",
    joinDate: "January 2024",
  })

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold mb-8">Settings & Profile</h1>

      {/* Profile Card */}
      <Card className="p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-600 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{profileData.name}</h2>
              <p className="text-muted-foreground">{profileData.email}</p>
              <p className="text-xs text-muted-foreground mt-1">Member since {profileData.joinDate}</p>
            </div>
          </div>
          <Button onClick={() => setShowEditProfile(true)} className="bg-blue-600 hover:bg-blue-700 gap-2">
            <Edit2 className="w-4 h-4" />
            Edit Profile
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-8 border-t border-border">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Mail className="w-5 h-5 text-blue-600" />
              <p className="text-sm font-medium text-muted-foreground">Email Address</p>
            </div>
            <p className="text-lg font-semibold">{profileData.email}</p>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <User className="w-5 h-5 text-blue-600" />
              <p className="text-sm font-medium text-muted-foreground">Phone Number</p>
            </div>
            <p className="text-lg font-semibold">{profileData.phone}</p>
          </div>
        </div>
      </Card>

      {/* Theme Settings */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Palette className="w-6 h-6 text-blue-600" />
            <div>
              <h3 className="text-lg font-semibold">Theme Preference</h3>
              <p className="text-sm text-muted-foreground">Currently using {isDark ? "Dark" : "Light"} mode</p>
            </div>
          </div>
          <Button onClick={toggleTheme} className="bg-blue-600 hover:bg-blue-700">
            Switch to {isDark ? "Light" : "Dark"} Mode
          </Button>
        </div>
      </Card>

      {/* Security Settings */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Lock className="w-6 h-6 text-blue-600" />
            <div>
              <h3 className="text-lg font-semibold">Password & Security</h3>
              <p className="text-sm text-muted-foreground">Last changed 3 months ago</p>
            </div>
          </div>
          <Button onClick={() => setShowChangePassword(true)} className="bg-blue-600 hover:bg-blue-700">
            Change Password
          </Button>
        </div>
      </Card>

      {/* Account Information */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Account Information</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-border">
            <span className="text-muted-foreground">Account Status</span>
            <span className="font-semibold text-green-600">Active</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-border">
            <span className="text-muted-foreground">Member Since</span>
            <span className="font-semibold">{profileData.joinDate}</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-border">
            <span className="text-muted-foreground">Subscription Plan</span>
            <span className="font-semibold">Premium</span>
          </div>
          <div className="flex justify-between items-center py-3">
            <span className="text-muted-foreground">Two-Factor Authentication</span>
            <span className="font-semibold text-green-600">Enabled</span>
          </div>
        </div>
      </Card>

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md p-8 relative">
            <button
              onClick={() => setShowEditProfile(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <input
                  type="text"
                  defaultValue={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  defaultValue={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Phone Number</label>
                <input
                  type="tel"
                  defaultValue={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={() => {
                    setUserName(profileData.name)
                    setUserEmail(profileData.email)
                    setShowEditProfile(false)
                  }}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Save Changes
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setShowEditProfile(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Change Password Modal */}
      {showChangePassword && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md p-8 relative">
            <button
              onClick={() => setShowChangePassword(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6">Change Password</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Current Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter current password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">New Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter new password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Confirm Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Confirm new password"
                />
              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                <p className="text-sm text-foreground">
                  Password must be at least 8 characters with uppercase, lowercase, and numbers.
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={() => setShowChangePassword(false)}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Update Password
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => setShowChangePassword(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
