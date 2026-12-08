import type { LicenseEntitlements, LicenseStatus } from "./types";

// Personal build: every feature is unlocked, with no license key, no seat
// limit and no call to an external licensing service.
const PERSONAL_LICENSE_STATUS: LicenseStatus = {
	plan: "team",
	state: "active",
	features: [],
	seatLimit: null,
	instanceId: "personal",
	instanceUrl: null,
	active: true,
	activatedAt: null,
	validatedAt: null,
};

const PERSONAL_ENTITLEMENTS: LicenseEntitlements = {
	plan: "team",
	canCustomizeBranding: true,
	canManageAccounts: true,
	canShareMailboxes: true,
	accountSeatLimit: null,
	canForwardEmail: true,
};

export async function getLicenseStatus(_env: CloudflareEnv): Promise<LicenseStatus> {
	return { ...PERSONAL_LICENSE_STATUS };
}

export async function getLicenseEntitlements(_env: CloudflareEnv): Promise<LicenseEntitlements> {
	return { ...PERSONAL_ENTITLEMENTS };
}
