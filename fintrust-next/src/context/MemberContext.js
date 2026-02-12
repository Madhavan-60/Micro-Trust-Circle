"use client";

import { createContext, useContext, useState, useCallback } from "react";

const initialMembers = [
  { id: 1, name: "Madhavan", role: "Admin", score: 95, contributed: 8000, loans: 0, avatar: "M", status: "active", email: "madhavan@fintrust.io", phone: "+91 98765 43210", joinDate: "2026-01-05" },
];

const initialPendingRequests = [];

const initialLoanRequests = [];

const initialNotifications = [
  { id: 1, type: "system", title: "Welcome to FINTRUST", message: "Your trust circle is ready. Start inviting members!", time: "Just now", read: false },
];

const MemberContext = createContext(null);

export function MemberProvider({ children }) {
  const [members, setMembers] = useState(initialMembers);
  const [pendingRequests, setPendingRequests] = useState(initialPendingRequests);
  const [loanRequests, setLoanRequests] = useState(initialLoanRequests);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activityLog, setActivityLog] = useState([
    { id: 1, action: "Circle Created", detail: "FINTRUST trust circle was created", time: "Jan 5, 2026", actor: "Madhavan" },
  ]);

  const approveMember = useCallback((requestId) => {
    setPendingRequests((prev) => {
      const req = prev.find((r) => r.id === requestId);
      if (!req) return prev;
      const newMember = {
        id: Date.now(),
        name: req.name,
        role: "Member",
        score: 50,
        contributed: 0,
        loans: 0,
        avatar: req.name[0],
        status: "active",
        email: req.email,
        phone: req.phone,
        joinDate: new Date().toISOString().split("T")[0],
      };
      setMembers((m) => [...m, newMember]);
      setActivityLog((l) => [{ id: Date.now(), action: "Member Approved", detail: `${req.name} was approved to the circle`, time: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), actor: "Madhavan" }, ...l]);
      addNotification("member", "Member Approved", `${req.name} has been approved to join the circle`);
      return prev.filter((r) => r.id !== requestId);
    });
  }, []);

  const rejectMember = useCallback((requestId) => {
    setPendingRequests((prev) => {
      const req = prev.find((r) => r.id === requestId);
      if (req) {
        setActivityLog((l) => [{ id: Date.now(), action: "Member Rejected", detail: `${req.name}'s join request was declined`, time: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), actor: "Madhavan" }, ...l]);
      }
      return prev.filter((r) => r.id !== requestId);
    });
  }, []);

  const removeMember = useCallback((memberId) => {
    setMembers((prev) => {
      const member = prev.find((m) => m.id === memberId);
      if (member) {
        setActivityLog((l) => [{ id: Date.now(), action: "Member Removed", detail: `${member.name} was removed from the circle`, time: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), actor: "Madhavan" }, ...l]);
        addNotification("alert", "Member Removed", `${member.name} has been removed from the circle`);
      }
      return prev.filter((m) => m.id !== memberId);
    });
  }, []);

  const changeRole = useCallback((memberId, newRole) => {
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id === memberId) {
          setActivityLog((l) => [{ id: Date.now(), action: "Role Changed", detail: `${m.name}'s role changed to ${newRole}`, time: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), actor: "Madhavan" }, ...l]);
          return { ...m, role: newRole };
        }
        return m;
      })
    );
  }, []);

  const approveLoan = useCallback((loanId) => {
    setLoanRequests((prev) =>
      prev.map((l) => {
        if (l.id === loanId) {
          setActivityLog((log) => [{ id: Date.now(), action: "Loan Approved", detail: `₹${l.amount.toLocaleString()} loan approved for ${l.memberName}`, time: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), actor: "Madhavan" }, ...log]);
          addNotification("loan", "Loan Approved", `₹${l.amount.toLocaleString()} loan for ${l.memberName} has been approved`);
          return { ...l, status: "approved" };
        }
        return l;
      })
    );
  }, []);

  const declineLoan = useCallback((loanId) => {
    setLoanRequests((prev) =>
      prev.map((l) => {
        if (l.id === loanId) {
          setActivityLog((log) => [{ id: Date.now(), action: "Loan Declined", detail: `₹${l.amount.toLocaleString()} loan declined for ${l.memberName}`, time: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), actor: "Madhavan" }, ...log]);
          return { ...l, status: "declined" };
        }
        return l;
      })
    );
  }, []);

  const addNotification = useCallback((type, title, message) => {
    setNotifications((prev) => [
      { id: Date.now(), type, title, message, time: "Just now", read: false },
      ...prev,
    ]);
  }, []);

  const markNotificationRead = useCallback((id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <MemberContext.Provider
      value={{
        members,
        pendingRequests,
        loanRequests,
        notifications,
        activityLog,
        unreadCount,
        approveMember,
        rejectMember,
        removeMember,
        changeRole,
        approveLoan,
        declineLoan,
        addNotification,
        markNotificationRead,
        markAllRead,
      }}
    >
      {children}
    </MemberContext.Provider>
  );
}

export function useMemberContext() {
  const ctx = useContext(MemberContext);
  if (!ctx) throw new Error("useMemberContext must be used within MemberProvider");
  return ctx;
}
