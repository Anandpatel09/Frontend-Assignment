import React from "react";
import { Search, BadgeIndianRupee, Plus, CircleUserRound, Menu } from "lucide-react";

function Header() {
  return (
    <header className="topbar">
      <div className="searchBox">
        <span>Find influencers to collaborate with</span>
        <Search size={18} strokeWidth={2} />
      </div>
      <div className="headerActions">
        <button className="upgrade">
          <BadgeIndianRupee size={13} />
          Upgrade
        </button>
        <button className="campaign">
          <Plus size={15} />
          Create Campaign
        </button>
        <div className="profilePill">
          <CircleUserRound size={25} fill="#dbeafe" color="#4e7bea" strokeWidth={1.8} />
          <Menu size={19} color="#111827" />
        </div>
      </div>
    </header>
  );
}

export default Header;
