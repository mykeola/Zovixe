'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Lead } from '@/types';
import { apiClient } from '@/lib/api-client';
import { useAuth } from '@/context/AuthContext';
import {
  Plus,
  Search,
  Phone,
  Mail,
  Building,
  Calendar,
  MessageSquare,
  CheckCircle2,
  Trash2,
  Edit2,
  Send,
  RefreshCw,
  UserCheck,
  Sparkles,
  ExternalLink,
  Layers,
  DollarSign,
  Clock,
  Target,
  AlertTriangle,
  FileText,
  ChevronRight,
  Eye,
} from 'lucide-react';

export function LeadsCRMView() {
  const { user } = useAuth();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Modals & Drawers
  const [selectedLeadDetails, setSelectedLeadDetails] = useState<Lead | null>(null);
  const [outreachModalLead, setOutreachModalLead] = useState<Lead | null>(null);
  const [outreachChannel, setOutreachChannel] = useState<'email' | 'phone' | 'linkedin' | 'whatsapp' | 'in_person'>('email');
  const [outreachNotes, setOutreachNotes] = useState<string>('');
  const [outreachStatus, setOutreachStatus] = useState<string>('contacted');
  const [isSubmittingOutreach, setIsSubmittingOutreach] = useState<boolean>(false);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [createForm, setCreateForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    business_model: 'B2B SaaS / Product',
    team_size: '11 - 50',
    revenue_range: '$500k - $2M',
    service_interest: 'Custom Web Platform & Scalable Architecture',
    primary_bottleneck: '',
    budget_range: '$10,000 - $25,000',
    timeline: 'Within 30 Days',
    target_roi: '',
    message: '',
    status: 'new',
  });
  const [isCreatingLead, setIsCreatingLead] = useState<boolean>(false);

  const fetchLeads = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await apiClient.getAdminLeads({
        status: statusFilter,
        search,
      });
      if (res.success && res.data) {
        setLeads(res.data);
      }
    } catch (err) {
      console.error('Failed to load leads:', err);
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, search]);

  useEffect(() => {
    let active = true;
    fetchLeads();
    return () => {
      active = false;
    };
  }, [fetchLeads]);

  const handleOutreachSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!outreachModalLead || !outreachNotes.trim()) return;

    setIsSubmittingOutreach(true);
    try {
      const res = await apiClient.logLeadOutreach(outreachModalLead.id, {
        channel: outreachChannel,
        notes: outreachNotes,
        status: outreachStatus,
      });

      if (res.success && res.data) {
        setLeads((prev) =>
          prev.map((l) => (l.id === outreachModalLead.id ? res.data! : l))
        );
        if (selectedLeadDetails?.id === outreachModalLead.id) {
          setSelectedLeadDetails(res.data);
        }
        setOutreachModalLead(null);
        setOutreachNotes('');
      } else {
        alert(res.message || 'Failed to log outreach.');
      }
    } catch (err) {
      alert('Error connecting to CRM service.');
    } finally {
      setIsSubmittingOutreach(false);
    }
  };

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!createForm.name || !createForm.email) return;

    setIsCreatingLead(true);
    try {
      const res = await apiClient.createAdminLead(createForm);
      if (res.success && res.data) {
        setLeads((prev) => [res.data!, ...prev]);
        setIsCreateModalOpen(false);
        setCreateForm({
          name: '',
          email: '',
          phone: '',
          company: '',
          website: '',
          business_model: 'B2B SaaS / Product',
          team_size: '11 - 50',
          revenue_range: '$500k - $2M',
          service_interest: 'Custom Web Platform & Scalable Architecture',
          primary_bottleneck: '',
          budget_range: '$10,000 - $25,000',
          timeline: 'Within 30 Days',
          target_roi: '',
          message: '',
          status: 'new',
        });
      } else {
        alert(res.message || 'Failed to record lead.');
      }
    } catch (err) {
      alert('Network failure recording lead.');
    } finally {
      setIsCreatingLead(false);
    }
  };

  const handleDeleteLead = async (lead: Lead) => {
    if (!window.confirm(`Delete consultation lead for "${lead.name}"?`)) return;

    try {
      const res = await apiClient.deleteAdminLead(lead.id);
      if (res.success) {
        setLeads((prev) => prev.filter((l) => l.id !== lead.id));
        if (selectedLeadDetails?.id === lead.id) {
          setSelectedLeadDetails(null);
        }
      } else {
        alert(res.message || 'Failed to delete lead.');
      }
    } catch (err) {
      alert('Network error deleting lead.');
    }
  };

  // Pre-load recovery email templates for Personal Assistant
  const applyRecoveryTemplate = (lead: Lead) => {
    setOutreachChannel('email');
    if (!lead.is_completed || lead.status === 'partial') {
      const stepName =
        lead.qualification_step === 1
          ? 'Step 1 (Contact Captured)'
          : lead.qualification_step === 2
          ? 'Step 2 (Company & Scale)'
          : lead.qualification_step === 3
          ? 'Step 3 (Operational Bottlenecks)'
          : 'Funnel Incomplete';

      setOutreachNotes(
        `Hi ${lead.name},\n\n` +
        `Thank you for starting our systems architecture questionnaire for ${lead.company || 'your brand'}.\n\n` +
        `We noticed you paused around ${stepName}. As a consultancy studio, we understand scaling priorities can shift during the day. ` +
        `We'd love to help you complete your assessment or simply jump on a brief 15-minute alignment call to address your growth priorities.\n\n` +
        `Would later this week work for a brief intro?\n\n` +
        `Best regards,\nPersonal Assistant / Lead Strategy\nZovixe Digital Studio`
      );
      setOutreachStatus('contacted');
    } else {
      setOutreachNotes(
        `Hi ${lead.name},\n\n` +
        `Thank you for completing your systems consultation questionnaire for ${lead.company || 'your team'}.\n\n` +
        `Our Lead Architect reviewed your bottleneck profile ("${lead.primary_bottleneck || lead.service_interest || 'Systems Architecture'}") ` +
        `and your budget/timeline objectives (${lead.budget_range || 'Standard Scope'}).\n\n` +
        `We've prepared our discovery notes and would like to lock in our 30-minute strategy call. ` +
        `Please confirm if this Thursday or Friday afternoon suits your schedule.\n\n` +
        `Best regards,\nPersonal Assistant / Lead Strategy\nZovixe Digital Studio`
      );
      setOutreachStatus('contacted');
    }
  };

  const getStatusBadge = (lead: Lead) => {
    if (!lead.is_completed || lead.status === 'partial') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
          <AlertTriangle className="w-3 h-3 text-amber-400" />
          Partial (Step {lead.qualification_step || 1} Drop-off)
        </span>
      );
    }

    switch (lead.status) {
      case 'new':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/30">
            NEW INQUIRY
          </span>
        );
      case 'contacted':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-[#F5C518]/15 text-[#F5C518] border border-[#F5C518]/30 font-semibold">
            CONTACTED
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
            IN PROGRESS
          </span>
        );
      case 'qualified':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            QUALIFIED
          </span>
        );
      case 'closed_won':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-green-500/25 text-green-300 border border-green-500/40 font-bold">
            CLOSED WON
          </span>
        );
      case 'closed_lost':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/30">
            CLOSED LOST
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rounded-full bg-neutral-800 text-neutral-400 border border-neutral-700">
            {lead.status.replace('_', ' ').toUpperCase()}
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            Leads CRM & Outreach
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#1F1F1F] text-[#F5C518] border border-[#2E2E2E]">
              {leads.length} Active Leads
            </span>
          </h1>
          <p className="text-sm text-neutral-400 mt-1">
            Personal Assistant lead pipeline: track multi-step qualification, recover drop-offs, and log multi-channel outreach.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs shadow-md shadow-[#F5C518]/20 transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Lead Manually
        </button>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 bg-[#141414] border border-[#222222] rounded-2xl">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search leads by name, email, company, bottleneck..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#F5C518]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-neutral-400 font-medium">Pipeline Stage:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-xs text-white focus:outline-none focus:border-[#F5C518]"
          >
            <option value="all">All Pipeline Stages</option>
            <option value="partial">⚠️ Partial Drop-offs (Incomplete)</option>
            <option value="qualified">✓ Fully Qualified Applications</option>
            <option value="new">New Inquiries</option>
            <option value="contacted">Contacted</option>
            <option value="in_progress">In Progress</option>
            <option value="closed_won">Closed / Won</option>
            <option value="closed_lost">Closed / Lost</option>
          </select>

          <button
            type="button"
            onClick={fetchLeads}
            title="Refresh list"
            className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-[#1A1A1A] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Leads Table */}
      <div className="border border-[#222222] rounded-3xl bg-[#141414] overflow-hidden">
        {isLoading ? (
          <div className="p-16 text-center text-neutral-400">
            <div className="w-8 h-8 border-2 border-neutral-700 border-t-[#F5C518] rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs font-mono uppercase tracking-wider">Accessing lead pipeline...</p>
          </div>
        ) : leads.length === 0 ? (
          <div className="p-16 text-center">
            <UserCheck className="w-8 h-8 text-[#F5C518] mx-auto mb-3" />
            <p className="text-white font-bold">No leads in this stage</p>
            <p className="text-xs text-neutral-500 mt-1">
              Multi-step inquiries started on the website automatically sync here even if abandoned.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#222222] bg-[#0E0E0E] text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Contact Details</th>
                  <th className="py-3.5 px-4">Company & Bottleneck</th>
                  <th className="py-3.5 px-4">Funnel Stage</th>
                  <th className="py-3.5 px-4">Budget & Timeline</th>
                  <th className="py-3.5 px-4">Last Outreach</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F1F1F] text-xs text-neutral-300">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[#1A1A1A] transition-colors group">
                    {/* Contact */}
                    <td className="py-4 px-5">
                      <div>
                        <button
                          type="button"
                          onClick={() => setSelectedLeadDetails(lead)}
                          className="font-bold text-white group-hover:text-[#F5C518] transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                        >
                          {lead.name}
                          <Eye className="w-3 h-3 text-neutral-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                        <div className="flex flex-col gap-0.5 text-[11px] text-neutral-400 mt-1">
                          <span className="flex items-center gap-1">
                            <Mail className="w-3 h-3 text-neutral-500" />
                            {lead.email}
                          </span>
                          {lead.phone && (
                            <span className="flex items-center gap-1 font-mono text-[10px]">
                              <Phone className="w-3 h-3 text-neutral-500" />
                              {lead.phone}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Company & Bottlenecks */}
                    <td className="py-4 px-4">
                      <div className="text-xs max-w-xs">
                        <div className="flex items-center gap-1.5 text-white font-bold">
                          <Building className="w-3 h-3 text-[#F5C518]" />
                          <span>{lead.company || 'Not Specified'}</span>
                          {lead.website && (
                            <a
                              href={lead.website.startsWith('http') ? lead.website : `https://${lead.website}`}
                              target="_blank"
                              rel="noreferrer"
                              className="text-neutral-500 hover:text-[#F5C518]"
                              title="Visit Website"
                            >
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                        </div>
                        <p className="text-neutral-400 mt-0.5 line-clamp-1">
                          {lead.primary_bottleneck || lead.service_interest || 'General Consultation'}
                        </p>
                        {lead.tech_stack && lead.tech_stack.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {lead.tech_stack.slice(0, 2).map((t, idx) => (
                              <span
                                key={idx}
                                className="text-[9px] font-mono px-1.5 py-0.5 bg-neutral-900 border border-neutral-700 rounded text-neutral-300"
                              >
                                {t}
                              </span>
                            ))}
                            {lead.tech_stack.length > 2 && (
                              <span className="text-[9px] text-neutral-500">
                                +{lead.tech_stack.length - 2} more
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Stage Badge */}
                    <td className="py-4 px-4">{getStatusBadge(lead)}</td>

                    {/* Budget & Timeline */}
                    <td className="py-4 px-4">
                      {lead.budget_range ? (
                        <div>
                          <p className="font-semibold text-white">{lead.budget_range}</p>
                          <p className="text-[10px] text-neutral-400 flex items-center gap-1 mt-0.5">
                            <Clock className="w-2.5 h-2.5 text-[#F5C518]" />
                            {lead.timeline || 'Flexible'}
                          </p>
                        </div>
                      ) : (
                        <span className="text-neutral-500 text-[11px] italic">Not reached yet</span>
                      )}
                    </td>

                    {/* Last Outreach */}
                    <td className="py-4 px-4 text-neutral-400">
                      {lead.last_contacted_at ? (
                        <div>
                          <p className="text-white font-mono font-medium">
                            {new Date(lead.last_contacted_at).toLocaleDateString()}
                          </p>
                          <p className="text-[10px] text-neutral-500 uppercase tracking-wider">
                            {lead.contact_channel || 'Outreach'}
                          </p>
                        </div>
                      ) : (
                        <span className="text-neutral-500 italic">No outreach logged</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Quick Reach Out Button */}
                        <button
                          type="button"
                          onClick={() => {
                            setOutreachModalLead(lead);
                            applyRecoveryTemplate(lead);
                          }}
                          title="Reach Out / Log Contact"
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black text-xs font-bold shadow-sm transition-all cursor-pointer"
                        >
                          <Send className="w-3 h-3" />
                          <span>Reach Out</span>
                        </button>

                        {/* View Full Profile */}
                        <button
                          type="button"
                          onClick={() => setSelectedLeadDetails(lead)}
                          title="View Qualification Brief"
                          className="p-1.5 rounded-xl text-neutral-400 hover:text-white hover:bg-[#252525] transition-colors cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {/* Delete Lead */}
                        <button
                          type="button"
                          onClick={() => handleDeleteLead(lead)}
                          title="Delete Lead"
                          className="p-1.5 rounded-xl text-neutral-400 hover:text-red-400 hover:bg-[#252525] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ========================================================
          LEAD QUALIFICATION DOSSIER DRAWER / MODAL
         ======================================================== */}
      {selectedLeadDetails && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-[#141414] border border-[#222222] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-[#222222] flex items-center justify-between bg-[#0E0E0E]">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {selectedLeadDetails.name}
                  </h3>
                  {getStatusBadge(selectedLeadDetails)}
                </div>
                <p className="text-xs text-neutral-400 mt-1 flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Mail className="w-3 h-3 text-[#F5C518]" />
                    {selectedLeadDetails.email}
                  </span>
                  {selectedLeadDetails.phone && (
                    <span className="flex items-center gap-1 font-mono">
                      <Phone className="w-3 h-3 text-neutral-500" />
                      {selectedLeadDetails.phone}
                    </span>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLeadDetails(null)}
                className="text-neutral-400 hover:text-white text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs text-neutral-300">
              {/* Drop-off notice if partial */}
              {!selectedLeadDetails.is_completed && (
                <div className="p-3.5 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-start gap-2.5 text-amber-300">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-400" />
                  <div>
                    <p className="font-bold">Partial Funnel Abandonment Detected</p>
                    <p className="text-[11px] text-amber-200/80 mt-0.5">
                      This visitor started the consultation funnel and successfully submitted Step 1 contact information, but dropped off at Step {selectedLeadDetails.qualification_step || 1}. Use the pre-built email template to invite them to finish or schedule directly.
                    </p>
                  </div>
                </div>
              )}

              {/* 1. Company & Scale */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-[#F5C518]" />
                  Company & Scale Profile
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 bg-[#0A0A0A] p-4 rounded-2xl border border-[#222222]">
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Company</span>
                    <p className="font-semibold text-white mt-0.5">
                      {selectedLeadDetails.company || '—'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Website</span>
                    <p className="font-semibold text-white mt-0.5">
                      {selectedLeadDetails.website ? (
                        <a
                          href={selectedLeadDetails.website.startsWith('http') ? selectedLeadDetails.website : `https://${selectedLeadDetails.website}`}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[#F5C518] hover:underline flex items-center gap-1"
                        >
                          Visit <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      ) : (
                        '—'
                      )}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Business Model</span>
                    <p className="font-semibold text-white mt-0.5">
                      {selectedLeadDetails.business_model || '—'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Team Size</span>
                    <p className="font-semibold text-white mt-0.5">
                      {selectedLeadDetails.team_size || '—'}
                    </p>
                  </div>
                </div>
              </div>

              {/* 2. Systems & Bottlenecks */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#F5C518]" />
                  Systems Architecture & Bottlenecks
                </h4>
                <div className="bg-[#0A0A0A] p-4 rounded-2xl border border-[#222222] space-y-3">
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Primary Focus Bottleneck</span>
                    <p className="font-bold text-[#F5C518] mt-0.5 text-sm">
                      {selectedLeadDetails.primary_bottleneck || selectedLeadDetails.service_interest || 'General Architecture'}
                    </p>
                  </div>

                  {selectedLeadDetails.tech_stack && selectedLeadDetails.tech_stack.length > 0 && (
                    <div>
                      <span className="text-[10px] text-neutral-500 uppercase block mb-1">
                        Client Tech Stack
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedLeadDetails.tech_stack.map((t, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-1 rounded-full bg-[#1A1A1A] border border-[#333333] text-white font-mono text-[11px]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedLeadDetails.message && (
                    <div>
                      <span className="text-[10px] text-neutral-500 uppercase block mb-1">
                        Client Description & Scope Notes
                      </span>
                      <p className="text-neutral-300 bg-[#141414] p-3 rounded-xl border border-[#262626] leading-relaxed">
                        {selectedLeadDetails.message}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* 3. Budget, Velocity & 90-Day ROI */}
              <div className="space-y-2">
                <h4 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-[#F5C518]" />
                  Commercial Alignment & ROI Goals
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 bg-[#0A0A0A] p-4 rounded-2xl border border-[#222222]">
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Budget Bracket</span>
                    <p className="font-bold text-white mt-0.5">
                      {selectedLeadDetails.budget_range || '—'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Kickoff Velocity</span>
                    <p className="font-semibold text-white mt-0.5">
                      {selectedLeadDetails.timeline || '—'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-500 uppercase">Target 90-Day ROI</span>
                    <p className="font-semibold text-white mt-0.5">
                      {selectedLeadDetails.target_roi || '—'}
                    </p>
                  </div>
                </div>
              </div>

              {/* 4. Outreach Activity History */}
              {selectedLeadDetails.outreach_notes && (
                <div className="space-y-2">
                  <h4 className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#F5C518]" />
                    Outreach & Follow-Up Log
                  </h4>
                  <div className="p-4 rounded-2xl bg-[#0A0A0A] border border-[#222222] text-[11px]">
                    <pre className="text-neutral-300 whitespace-pre-wrap font-sans leading-relaxed">
                      {selectedLeadDetails.outreach_notes}
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {/* Footer with quick action buttons */}
            <div className="p-4 border-t border-[#222222] bg-[#0E0E0E] flex items-center justify-between">
              <span className="text-[11px] text-neutral-500">
                Created: {new Date(selectedLeadDetails.created_at).toLocaleString()}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedLeadDetails(null)}
                  className="px-4 py-2 rounded-full text-neutral-400 hover:text-white text-xs"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const lead = selectedLeadDetails;
                    setSelectedLeadDetails(null);
                    setOutreachModalLead(lead);
                    applyRecoveryTemplate(lead);
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs shadow-md transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  Reach Out / Log Activity
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          LOG OUTREACH MODAL (With 1-Click Recovery Email Templates)
         ======================================================== */}
      {outreachModalLead && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#141414] border border-[#222222] rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-[#222222] flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Reach Out to {outreachModalLead.name}
                </h3>
                <p className="text-xs text-neutral-400 mt-0.5">
                  Recipient:{' '}
                  <span className="text-[#F5C518] font-bold">{outreachModalLead.email}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOutreachModalLead(null)}
                className="text-neutral-400 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleOutreachSubmit} className="p-6 space-y-4 text-xs">
              {/* Channel Selector */}
              <div>
                <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-2">
                  Outreach Channel
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {(['email', 'phone', 'linkedin', 'whatsapp', 'in_person'] as const).map(
                    (channel) => (
                      <button
                        key={channel}
                        type="button"
                        onClick={() => setOutreachChannel(channel)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold capitalize border transition-all ${
                          outreachChannel === channel
                            ? 'bg-[#F5C518] text-black border-[#F5C518] shadow-sm'
                            : 'bg-[#0A0A0A] text-neutral-400 border-[#2A2A2A] hover:text-white hover:bg-[#1A1A1A]'
                        }`}
                      >
                        {channel.replace('_', ' ')}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Pipeline Stage update */}
              <div>
                <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                  Update Pipeline Status
                </label>
                <select
                  value={outreachStatus}
                  onChange={(e) => setOutreachStatus(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                >
                  <option value="contacted">Contacted (Outreach or Follow-up Sent)</option>
                  <option value="in_progress">In Progress (Active Discovery / Call Scheduled)</option>
                  <option value="qualified">Qualified (Scope & Budget Approved)</option>
                  <option value="proposal_sent">Proposal Sent</option>
                  <option value="closed_won">Closed / Won</option>
                  <option value="closed_lost">Closed / Lost</option>
                </select>
              </div>

              {/* Template Quick Actions */}
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold text-neutral-300 uppercase tracking-wider">
                  Interaction Notes / Email Body *
                </label>
                <button
                  type="button"
                  onClick={() => applyRecoveryTemplate(outreachModalLead)}
                  className="text-[11px] text-[#F5C518] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3" />
                  Auto-Fill Email Template
                </button>
              </div>

              <textarea
                rows={5}
                required
                placeholder="Log your email copy, phone discussion points, or next scheduled steps..."
                value={outreachNotes}
                onChange={(e) => setOutreachNotes(e.target.value)}
                className="w-full p-4 rounded-2xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518] leading-relaxed font-sans"
              />

              {/* Previous Log Preview */}
              {outreachModalLead.outreach_notes && (
                <div className="p-3.5 rounded-2xl bg-[#0A0A0A] border border-[#222222] text-[11px]">
                  <p className="font-bold text-[#F5C518] mb-1 uppercase tracking-wider text-[10px]">
                    Previous Activity Log:
                  </p>
                  <pre className="text-neutral-400 whitespace-pre-wrap font-sans leading-relaxed line-clamp-3">
                    {outreachModalLead.outreach_notes}
                  </pre>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#1F1F1F]">
                <button
                  type="button"
                  onClick={() => setOutreachModalLead(null)}
                  className="px-4 py-2 rounded-full text-neutral-400 hover:text-white text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingOutreach}
                  className="px-6 py-2.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs shadow-md shadow-[#F5C518]/20 transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isSubmittingOutreach ? 'Saving...' : 'Record Outreach'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================
          CREATE MANUAL LEAD MODAL
         ======================================================== */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#141414] border border-[#222222] rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-[#222222] flex items-center justify-between">
              <h3 className="text-lg font-bold text-white tracking-tight">Record Inbound Lead</h3>
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="text-neutral-400 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateLead} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                  Client Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jonathan Reynolds"
                  value={createForm.name}
                  onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="jonathan@company.com"
                    value={createForm.email}
                    onChange={(e) => setCreateForm({ ...createForm, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    placeholder="+1 (555) 000-0000"
                    value={createForm.phone}
                    onChange={(e) => setCreateForm({ ...createForm, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                    Company
                  </label>
                  <input
                    type="text"
                    placeholder="Reynolds Corp"
                    value={createForm.company}
                    onChange={(e) => setCreateForm({ ...createForm, company: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                    Website URL
                  </label>
                  <input
                    type="text"
                    placeholder="https://reynolds.com"
                    value={createForm.website}
                    onChange={(e) => setCreateForm({ ...createForm, website: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                    Budget Bracket
                  </label>
                  <select
                    value={createForm.budget_range}
                    onChange={(e) => setCreateForm({ ...createForm, budget_range: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                  >
                    <option value="$5,000 - $10,000">$5,000 - $10,000 (Sprint Audit)</option>
                    <option value="$10,000 - $25,000">$10,000 - $25,000 (Core Build)</option>
                    <option value="$25,000 - $50,000">$25,000 - $50,000 (Full Transformation)</option>
                    <option value="$50,000+">$50,000+ (Enterprise Retainer)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                    Primary Bottleneck
                  </label>
                  <input
                    type="text"
                    placeholder="Custom Web Platform & Scalability"
                    value={createForm.primary_bottleneck}
                    onChange={(e) => setCreateForm({ ...createForm, primary_bottleneck: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-300 uppercase tracking-wider mb-1.5">
                  Consultation Request Message
                </label>
                <textarea
                  rows={3}
                  placeholder="Client project description and scope..."
                  value={createForm.message}
                  onChange={(e) => setCreateForm({ ...createForm, message: e.target.value })}
                  className="w-full p-4 rounded-2xl bg-[#0A0A0A] border border-[#2A2A2A] text-white text-xs focus:outline-none focus:border-[#F5C518]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#1F1F1F]">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-full text-neutral-400 hover:text-white text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreatingLead}
                  className="px-6 py-2.5 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs shadow-md shadow-[#F5C518]/20 transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isCreatingLead ? 'Recording...' : 'Create Lead'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
