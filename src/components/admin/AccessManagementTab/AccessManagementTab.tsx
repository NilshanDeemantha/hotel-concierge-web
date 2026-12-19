"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { toast } from "react-toastify";
import { AdminStatePanel } from "@/components/admin/AdminPrimitives";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { TextField } from "@/components/ui/TextField";
import { GRANULAR_PERMISSIONS, STAFF_ROLES } from "@/constants/permissions";
import { ACCESS_TEXT } from "@/content/admin/access";
import { ADMIN_TEXT } from "@/content/admin/common";
import {
  inviteStaffUser,
  listAccessUsersAndInvites,
  revokeStaffInvite,
  updateUserAccess,
} from "@/services/admin.service";
import type { BadgeVariant } from "@/styles/primitives";
import type {
  AccessUserRecord,
  InviteStaffResponse,
  InviteStatus,
  Permission,
  StaffInviteRecord,
  StaffRole,
} from "@/types/auth";
import { getErrorMessage } from "@/utils/errors";
import {
  AccessKpiCard,
  AccessKpiGrid,
  AccessKpiIcon,
  AccessKpiLabel,
  AccessKpiValue,
  AccessPageRoot,
  AccessSaveButton,
  AccessSectionCard,
  AccessSectionHeader,
  AccessSectionSubtitle,
  AccessSectionTitle,
  BadgeStrip,
  FilterGroup,
  FilterPill,
  InviteEmailRow,
  InviteFormGrid,
  InviteLinkBanner,
  InviteLinkHeading,
  InviteLinkMeta,
  InviteLinkUrl,
  InviteMeta,
  InviteRowCard,
  PermChipButton,
  RoleChipButton,
  SearchBox,
  SearchIconWrap,
  SearchInput,
  ToggleChipGrid,
  ToggleGroupBox,
  ToggleGroupLabel,
  ToolbarRow,
  UserActions,
  UserEmailText,
  UserHeaderRow,
  UserIdentity,
  UserList,
  UserNameText,
  UserRowCard,
} from "./AccessManagementTab.styles";

type UserFilter = "all" | "staff" | "guests";

const INVITE_BADGE_VARIANT: Record<InviteStatus, BadgeVariant> = {
  pending: "accent",
  used: "ok",
  revoked: "danger",
  expired: "neutral",
};

function toggleItem<T extends string>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function sameSet(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false;
  const setB = new Set(b);
  return a.every((item) => setB.has(item));
}

function UserAccessRow({
  record,
  onSaved,
}: {
  record: AccessUserRecord;
  onSaved: () => Promise<void>;
}) {
  const [roles, setRoles] = useState<StaffRole[]>(record.roles);
  const [permissions, setPermissions] = useState<Permission[]>(record.permissions);
  const [saving, setSaving] = useState(false);

  const dirty = !sameSet(roles, record.roles) || !sameSet(permissions, record.permissions);

  async function handleSave() {
    if (!dirty || saving) return;
    setSaving(true);
    try {
      await updateUserAccess({ uid: record.uid, roles, permissions });
      toast.success(ACCESS_TEXT.accessSavedToast(record.email || record.uid));
      await onSaved();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <UserRowCard>
      <UserHeaderRow>
        <UserIdentity>
          <UserNameText>{record.displayName || record.email || record.uid}</UserNameText>
          <UserEmailText>
            {record.email || "No email"} · UID {record.uid.slice(0, 10)}…
          </UserEmailText>
        </UserIdentity>
        <UserActions>
          {dirty ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={saving}
              onClick={() => {
                setRoles(record.roles);
                setPermissions(record.permissions);
              }}
            >
              {ACCESS_TEXT.resetAccessButton}
            </Button>
          ) : null}
          <AccessSaveButton
            type="button"
            variant={dirty ? "primary" : "outline"}
            size="sm"
            disabled={!dirty || saving}
            onClick={() => void handleSave()}
          >
            {saving ? ACCESS_TEXT.savingAccessButton : ACCESS_TEXT.saveAccessButton}
          </AccessSaveButton>
        </UserActions>
      </UserHeaderRow>

      <ToggleGroupBox>
        <ToggleGroupLabel>{ACCESS_TEXT.rolesHeading}</ToggleGroupLabel>
        <ToggleChipGrid>
          {STAFF_ROLES.map((role) => {
            const selected = roles.includes(role.id);
            return (
              <RoleChipButton
                key={role.id}
                type="button"
                $selected={selected}
                aria-pressed={selected}
                onClick={() => setRoles((prev) => toggleItem(prev, role.id))}
              >
                <Icon name={selected ? "check" : "shield"} size={13} strokeWidth={2.2} />
                <span>{role.label}</span>
              </RoleChipButton>
            );
          })}
        </ToggleChipGrid>
      </ToggleGroupBox>

      <ToggleGroupBox>
        <ToggleGroupLabel>{ACCESS_TEXT.permissionsHeading}</ToggleGroupLabel>
        <ToggleChipGrid>
          {GRANULAR_PERMISSIONS.map((perm) => {
            const selected = permissions.includes(perm.id);
            return (
              <PermChipButton
                key={perm.id}
                type="button"
                $selected={selected}
                aria-pressed={selected}
                title={perm.description}
                onClick={() => setPermissions((prev) => toggleItem(prev, perm.id))}
              >
                <Icon name={selected ? "check" : "key"} size={13} strokeWidth={2.1} />
                <span>{perm.label}</span>
              </PermChipButton>
            );
          })}
        </ToggleChipGrid>
      </ToggleGroupBox>
    </UserRowCard>
  );
}

/** Admin User Access Management tab: email sign-up invites and separated role vs. permission assignment. */
export function AccessManagementTab() {
  const [users, setUsers] = useState<AccessUserRecord[]>([]);
  const [invites, setInvites] = useState<StaffInviteRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRoles, setInviteRoles] = useState<StaffRole[]>(["roomService"]);
  const [invitePermissions, setInvitePermissions] = useState<Permission[]>([]);
  const [sendingInvite, setSendingInvite] = useState(false);
  const [latestInvite, setLatestInvite] = useState<InviteStaffResponse | null>(null);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<UserFilter>("all");
  const [revokingId, setRevokingId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      const data = await listAccessUsersAndInvites();
      setUsers(data.users);
      setInvites(data.invites);
      setLoadError(false);
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    listAccessUsersAndInvites().then(
      (data) => {
        if (!active) return;
        setUsers(data.users);
        setInvites(data.invites);
        setLoadError(false);
        setLoading(false);
      },
      () => {
        if (!active) return;
        setLoadError(true);
        setLoading(false);
      },
    );
    return () => {
      active = false;
    };
  }, []);

  const staffCount = useMemo(
    () => users.filter((u) => u.roles.length > 0 || u.permissions.length > 0).length,
    [users],
  );
  const pendingInvitesCount = useMemo(
    () => invites.filter((inv) => inv.status === "pending").length,
    [invites],
  );

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return users.filter((u) => {
      const isStaff = u.roles.length > 0 || u.permissions.length > 0;
      if (filter === "staff" && !isStaff) return false;
      if (filter === "guests" && isStaff) return false;
      if (!query) return true;
      return (
        u.email.toLowerCase().includes(query) ||
        u.displayName.toLowerCase().includes(query) ||
        u.uid.toLowerCase().includes(query)
      );
    });
  }, [users, filter, search]);

  async function handleSendInvite(event: FormEvent) {
    event.preventDefault();
    if (sendingInvite) return;
    setSendingInvite(true);
    try {
      const res = await inviteStaffUser({
        email: inviteEmail.trim(),
        roles: inviteRoles,
        permissions: invitePermissions,
      });
      setLatestInvite(res);
      setInviteEmail("");
      toast.success(
        res.emailSent
          ? ACCESS_TEXT.inviteEmailSentToast(res.email)
          : ACCESS_TEXT.inviteLinkReadyToast(res.email),
      );
      await loadData();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSendingInvite(false);
    }
  }

  async function handleCopyInvite() {
    if (!latestInvite?.inviteUrl) return;
    try {
      await navigator.clipboard.writeText(latestInvite.inviteUrl);
      toast.success(ACCESS_TEXT.copiedLinkToast);
    } catch {
      toast.info(latestInvite.inviteUrl);
    }
  }

  async function handleRevoke(inviteId: string) {
    if (revokingId) return;
    setRevokingId(inviteId);
    try {
      await revokeStaffInvite(inviteId);
      toast.success(ACCESS_TEXT.revokedToast);
      await loadData();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setRevokingId(null);
    }
  }

  if (loading) {
    return <AdminStatePanel icon="sparkles" role="status" message={ADMIN_TEXT.loading} />;
  }

  if (loadError) {
    return (
      <AdminStatePanel
        icon="shield"
        role="alert"
        message={ADMIN_TEXT.loadFailed}
        action={
          <Button type="button" variant="outline" size="sm" onClick={() => void loadData()}>
            {ADMIN_TEXT.retry}
          </Button>
        }
      />
    );
  }

  return (
    <AccessPageRoot>
      <AccessKpiGrid>
        <AccessKpiCard>
          <AccessKpiIcon aria-hidden="true">
            <Icon name="shield" size={20} strokeWidth={2} />
          </AccessKpiIcon>
          <div>
            <AccessKpiValue>{staffCount}</AccessKpiValue>
            <AccessKpiLabel>{ACCESS_TEXT.statStaff}</AccessKpiLabel>
          </div>
        </AccessKpiCard>
        <AccessKpiCard>
          <AccessKpiIcon aria-hidden="true">
            <Icon name="users" size={20} strokeWidth={2} />
          </AccessKpiIcon>
          <div>
            <AccessKpiValue>{users.length}</AccessKpiValue>
            <AccessKpiLabel>{ACCESS_TEXT.statTotalUsers}</AccessKpiLabel>
          </div>
        </AccessKpiCard>
        <AccessKpiCard>
          <AccessKpiIcon aria-hidden="true">
            <Icon name="email" size={20} strokeWidth={2} />
          </AccessKpiIcon>
          <div>
            <AccessKpiValue>{pendingInvitesCount}</AccessKpiValue>
            <AccessKpiLabel>{ACCESS_TEXT.statPendingInvites}</AccessKpiLabel>
          </div>
        </AccessKpiCard>
      </AccessKpiGrid>

      <AccessSectionCard>
        <AccessSectionHeader>
          <div>
            <AccessSectionTitle>{ACCESS_TEXT.inviteCardTitle}</AccessSectionTitle>
            <AccessSectionSubtitle>{ACCESS_TEXT.inviteCardSubtitle}</AccessSectionSubtitle>
          </div>
        </AccessSectionHeader>

        <InviteFormGrid onSubmit={handleSendInvite}>
          <InviteEmailRow>
            <TextField
              label={ACCESS_TEXT.emailLabel}
              type="email"
              required
              placeholder={ACCESS_TEXT.emailPlaceholder}
              value={inviteEmail}
              onChange={(event) => setInviteEmail(event.target.value)}
            />
            <Button type="submit" disabled={sendingInvite}>
              {sendingInvite ? ACCESS_TEXT.sendingInviteButton : ACCESS_TEXT.sendInviteButton}
            </Button>
          </InviteEmailRow>

          <ToggleGroupBox>
            <ToggleGroupLabel>{ACCESS_TEXT.rolesHeading}</ToggleGroupLabel>
            <ToggleChipGrid>
              {STAFF_ROLES.map((role) => {
                const selected = inviteRoles.includes(role.id);
                return (
                  <RoleChipButton
                    key={role.id}
                    type="button"
                    $selected={selected}
                    aria-pressed={selected}
                    title={role.description}
                    onClick={() => setInviteRoles((prev) => toggleItem(prev, role.id))}
                  >
                    <Icon name={selected ? "check" : "shield"} size={13} strokeWidth={2.2} />
                    <span>{role.label}</span>
                  </RoleChipButton>
                );
              })}
            </ToggleChipGrid>
          </ToggleGroupBox>

          <ToggleGroupBox>
            <ToggleGroupLabel>{ACCESS_TEXT.permissionsHeading}</ToggleGroupLabel>
            <ToggleChipGrid>
              {GRANULAR_PERMISSIONS.map((perm) => {
                const selected = invitePermissions.includes(perm.id);
                return (
                  <PermChipButton
                    key={perm.id}
                    type="button"
                    $selected={selected}
                    aria-pressed={selected}
                    title={perm.description}
                    onClick={() => setInvitePermissions((prev) => toggleItem(prev, perm.id))}
                  >
                    <Icon name={selected ? "check" : "key"} size={13} strokeWidth={2.1} />
                    <span>{perm.label}</span>
                  </PermChipButton>
                );
              })}
            </ToggleChipGrid>
          </ToggleGroupBox>
        </InviteFormGrid>

        {latestInvite ? (
          <InviteLinkBanner>
            <InviteLinkMeta>
              <InviteLinkHeading>
                {ACCESS_TEXT.latestInviteLabel} · {latestInvite.email}
              </InviteLinkHeading>
              <InviteLinkUrl>{latestInvite.inviteUrl}</InviteLinkUrl>
            </InviteLinkMeta>
            <Button type="button" variant="outline" size="sm" onClick={() => void handleCopyInvite()}>
              <Icon name="copy" size={14} strokeWidth={2} />
              <span>{ACCESS_TEXT.copyLinkButton}</span>
            </Button>
          </InviteLinkBanner>
        ) : null}
      </AccessSectionCard>

      <AccessSectionCard>
        <AccessSectionHeader>
          <div>
            <AccessSectionTitle>{ACCESS_TEXT.usersCardTitle}</AccessSectionTitle>
            <AccessSectionSubtitle>{ACCESS_TEXT.usersCardSubtitle}</AccessSectionSubtitle>
          </div>
        </AccessSectionHeader>

        <ToolbarRow>
          <FilterGroup>
            <FilterPill type="button" $active={filter === "all"} onClick={() => setFilter("all")}>
              {ACCESS_TEXT.filterAll} ({users.length})
            </FilterPill>
            <FilterPill type="button" $active={filter === "staff"} onClick={() => setFilter("staff")}>
              {ACCESS_TEXT.filterStaff} ({staffCount})
            </FilterPill>
            <FilterPill type="button" $active={filter === "guests"} onClick={() => setFilter("guests")}>
              {ACCESS_TEXT.filterGuests} ({users.length - staffCount})
            </FilterPill>
          </FilterGroup>

          <SearchBox>
            <SearchIconWrap aria-hidden="true">
              <Icon name="search" size={15} strokeWidth={2} />
            </SearchIconWrap>
            <SearchInput
              type="search"
              placeholder={ACCESS_TEXT.searchPlaceholder}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </SearchBox>
        </ToolbarRow>

        {filteredUsers.length === 0 ? (
          <AdminStatePanel icon="users" role="status" message={ACCESS_TEXT.noUsersMatch} />
        ) : (
          <UserList>
            {filteredUsers.map((record) => (
              <UserAccessRow
                key={`${record.uid}:${record.roles.join(",")}:${record.permissions.join(",")}`}
                record={record}
                onSaved={loadData}
              />
            ))}
          </UserList>
        )}
      </AccessSectionCard>

      <AccessSectionCard>
        <AccessSectionHeader>
          <div>
            <AccessSectionTitle>{ACCESS_TEXT.invitesCardTitle}</AccessSectionTitle>
            <AccessSectionSubtitle>{ACCESS_TEXT.invitesCardSubtitle}</AccessSectionSubtitle>
          </div>
        </AccessSectionHeader>

        {invites.length === 0 ? (
          <AdminStatePanel icon="email" role="status" message={ACCESS_TEXT.noInvites} />
        ) : (
          <UserList>
            {invites.map((inv) => (
              <InviteRowCard key={inv.inviteId}>
                <InviteMeta>
                  <UserNameText>{inv.email}</UserNameText>
                  <BadgeStrip>
                    <Badge variant={INVITE_BADGE_VARIANT[inv.status]} size="xs">
                      {inv.status}
                    </Badge>
                    {inv.roles.length > 0 ? (
                      inv.roles.map((r) => (
                        <Badge key={r} variant="neutral" size="xs">
                          Role: {r}
                        </Badge>
                      ))
                    ) : (
                      <Badge variant="neutral" size="xs">
                        {ACCESS_TEXT.noRoleBadge}
                      </Badge>
                    )}
                    {inv.permissions.map((p) => (
                      <Badge key={p} variant="neutral" size="xs">
                        Perm: {p}
                      </Badge>
                    ))}
                  </BadgeStrip>
                </InviteMeta>
                {inv.status === "pending" ? (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={revokingId === inv.inviteId}
                    onClick={() => void handleRevoke(inv.inviteId)}
                  >
                    {revokingId === inv.inviteId ? ACCESS_TEXT.revokingButton : ACCESS_TEXT.revokeButton}
                  </Button>
                ) : null}
              </InviteRowCard>
            ))}
          </UserList>
        )}
      </AccessSectionCard>
    </AccessPageRoot>
  );
}
