import { User, Settings, Shield, HelpCircle, LogOut, Award, Target, Zap } from "lucide-react";

export default function Profile() {
  return (
    <div className="px-6 py-4 flex flex-col h-full overflow-y-auto no-scrollbar pb-10">
      <header className="mb-8">
        <h1 className="text-2xl font-display font-bold text-foreground">Profile</h1>
      </header>

      {/* User Info */}
      <div className="flex items-center gap-5 mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full p-1 shadow-md">
          <div className="w-full h-full bg-card rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-primary" />
          </div>
        </div>
        <div>
          <h2 className="text-xl font-bold font-display text-foreground">Aspirant</h2>
          <p className="text-sm text-muted-foreground">aspirant@example.com</p>
          <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
            Free Plan
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-10">
        {[
          { label: "Sets Done", value: "12", icon: Award, color: "text-amber-500", bg: "bg-amber-100" },
          { label: "Accuracy", value: "78%", icon: Target, color: "text-success", bg: "bg-success/20" },
          { label: "Streak", value: "5 Days", icon: Zap, color: "text-primary", bg: "bg-primary/20" },
        ].map((stat, i) => (
          <div key={i} className="bg-card rounded-2xl p-4 border border-border shadow-sm flex flex-col items-center justify-center text-center">
            <div className={`w-8 h-8 rounded-full ${stat.bg} ${stat.color} flex items-center justify-center mb-2`}>
              <stat.icon className="w-4 h-4" />
            </div>
            <div className="text-lg font-bold font-display">{stat.value}</div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Menu List */}
      <div className="space-y-6">
        <div>
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 px-2">Account</h3>
          <div className="bg-card rounded-3xl border border-border overflow-hidden shadow-sm">
            {[
              { icon: User, label: "Personal Information" },
              { icon: Shield, label: "Privacy & Security" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 active:bg-secondary transition-colors cursor-pointer border-b border-border last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-foreground" />
                  </div>
                  <span className="font-medium text-sm">{item.label}</span>
                </div>
                <ChevronRightIcon className="w-4 h-4 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 px-2">App Settings</h3>
          <div className="bg-card rounded-3xl border border-border overflow-hidden shadow-sm">
            {[
              { icon: Settings, label: "Preferences" },
              { icon: HelpCircle, label: "Help & Support" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 active:bg-secondary transition-colors cursor-pointer border-b border-border last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                    <item.icon className="w-4 h-4 text-foreground" />
                  </div>
                  <span className="font-medium text-sm">{item.label}</span>
                </div>
                <ChevronRightIcon className="w-4 h-4 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Logout */}
      <button className="mt-8 mb-6 w-full py-4 rounded-2xl flex items-center justify-center gap-2 text-destructive font-semibold bg-destructive/5 border border-destructive/20 active:bg-destructive/10 transition-colors">
        <LogOut className="w-5 h-5" />
        Log Out
      </button>
    </div>
  );
}

function ChevronRightIcon(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
