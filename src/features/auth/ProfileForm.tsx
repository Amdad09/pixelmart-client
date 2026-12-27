'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import {
    ArrowLeft,
    CalendarDays,
    CheckCircle2,
    Mail,
    Pencil,
    Phone,
    ShieldCheck,
    Store,
    UserRound,
} from 'lucide-react';
import { toast } from 'sonner';

import ImageUpload from '@/components/shared/ImageUpload';
import type { UploadedImage } from '@/services/uploads.service';
import {
    usersService,
    type SellerProfile,
    type UpdateSellerProfile,
    type UpdateUserProfile,
    type UserProfile,
    type UserRole,
} from '@/services/users.service';

interface ProfileFormProps {
    role: UserRole;
}

const emptySellerProfile: SellerProfile = {
    userId: '',
    storeName: '',
    storeDescription: '',
    storeLogo: '',
};

const getImageValue = (url?: string): UploadedImage | null => {
    return url ? { url, publicId: '' } : null;
};

const getInitials = (name: string) => {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();
};

const formatDate = (date?: string) => {
    if (!date) return 'Not available';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return 'Not available';
    }

    return parsedDate.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
};

const roleLabels: Record<UserRole, string> = {
    buyer: 'Buyer Account',
    seller: 'Seller Account',
    admin: 'Administrator',
};

export default function ProfileForm({ role }: ProfileFormProps) {
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [sellerProfile, setSellerProfile] =
        useState<SellerProfile>(emptySellerProfile);

    const [savedProfile, setSavedProfile] = useState<UserProfile | null>(null);
    const [savedSellerProfile, setSavedSellerProfile] =
        useState<SellerProfile>(emptySellerProfile);

    const [profileImage, setProfileImage] = useState<UploadedImage | null>(
        null,
    );
    const [storeLogo, setStoreLogo] = useState<UploadedImage | null>(null);

    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const loadProfile = async () => {
            try {
                setIsLoading(true);

                const response = await usersService.getMyProfile();
                const user = response.data;

                setProfile(user);
                setSavedProfile(user);
                setProfileImage(getImageValue(user.image));

                if (role === 'seller') {
                    const sellerResponse =
                        await usersService.getSellerProfile();

                    setSellerProfile(sellerResponse.data);
                    setSavedSellerProfile(sellerResponse.data);
                    setStoreLogo(getImageValue(sellerResponse.data.storeLogo));
                }
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : 'Failed to load profile',
                );
            } finally {
                setIsLoading(false);
            }
        };

        loadProfile();
    }, [role]);

    const handleProfileChange = (
        field: 'name' | 'phone' | 'bio',
        value: string,
    ) => {
        setProfile((current) =>
            current ? { ...current, [field]: value } : current,
        );
    };

    const handleSellerChange = (
        field: 'storeName' | 'storeDescription',
        value: string,
    ) => {
        setSellerProfile((current) => ({
            ...current,
            [field]: value,
        }));
    };

    const handleEdit = () => {
        if (!profile) return;

        setSavedProfile(profile);
        setSavedSellerProfile(sellerProfile);
        setIsEditing(true);
    };

    const handleCancel = () => {
        if (savedProfile) {
            setProfile(savedProfile);
            setProfileImage(getImageValue(savedProfile.image));
        }

        setSellerProfile(savedSellerProfile);
        setStoreLogo(getImageValue(savedSellerProfile.storeLogo));
        setIsEditing(false);
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!profile) return;

        if (!profile.name.trim()) {
            toast.error('Name is required');
            return;
        }

        if (role === 'seller' && !sellerProfile.storeName.trim()) {
            toast.error('Store name is required');
            return;
        }

        const profilePayload: UpdateUserProfile = {
            name: profile.name.trim(),
            image: profileImage?.url || '',
            phone: profile.phone || '',
            bio: profile.bio || '',
        };

        setIsSaving(true);

        try {
            const profileResponse =
                await usersService.updateMyProfile(profilePayload);

            const updatedProfile = profileResponse.data;

            let updatedSellerProfile = sellerProfile;

            if (role === 'seller') {
                const sellerPayload: UpdateSellerProfile = {
                    storeName: sellerProfile.storeName.trim(),
                    storeDescription: sellerProfile.storeDescription || '',
                    storeLogo: storeLogo?.url || '',
                };

                const sellerResponse =
                    await usersService.updateSellerProfile(sellerPayload);

                updatedSellerProfile = sellerResponse.data;
            }

            setProfile(updatedProfile);
            setSavedProfile(updatedProfile);
            setSellerProfile(updatedSellerProfile);
            setSavedSellerProfile(updatedSellerProfile);

            setProfileImage(getImageValue(updatedProfile.image));
            setStoreLogo(getImageValue(updatedSellerProfile.storeLogo));

            setIsEditing(false);
            toast.success('Profile updated successfully');
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Failed to update profile',
            );
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex min-h-[400px] items-center justify-center">
                <div className="size-9 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="rounded-2xl border bg-card p-8 text-center">
                <UserRound className="mx-auto mb-3 size-10 text-muted-foreground" />
                <h2 className="font-semibold">Profile unavailable</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                    We could not load your profile information.
                </p>
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-5xl space-y-6 pb-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-primary">
                        Account Settings
                    </p>
                    <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                        {isEditing ? 'Edit Profile' : 'My Profile'}
                    </h1>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Manage your personal information and account details.
                    </p>
                </div>

                {!isEditing ? (
                    <button
                        type="button"
                        onClick={handleEdit}
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                    >
                        <Pencil className="size-4" />
                        Edit Profile
                    </button>
                ) : (
                    <button
                        type="button"
                        onClick={handleCancel}
                        disabled={isSaving}
                        className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition hover:bg-muted disabled:opacity-50"
                    >
                        <ArrowLeft className="size-4" />
                        Back to Profile
                    </button>
                )}
            </div>

            {!isEditing ? (
                <>
                    <section className="overflow-hidden rounded-2xl border bg-card">
                        <div className="h-32 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent" />

                        <div className="px-5 pb-6 sm:px-8">
                            <div className="-mt-12 flex flex-wrap items-end justify-between gap-4">
                                <div className="flex items-end gap-4">
                                    <div className="relative flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-card bg-muted text-2xl font-bold">
                                        {profile.image ? (
                                            <Image
                                                src={profile.image}
                                                alt={profile.name}
                                                fill
                                                unoptimized
                                                sizes="96px"
                                                className="object-cover"
                                            />
                                        ) : (
                                            getInitials(profile.name || 'U')
                                        )}
                                    </div>

                                    <div className="pb-1">
                                        <h2 className="text-xl font-bold">
                                            {profile.name}
                                        </h2>
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {profile.email}
                                        </p>
                                    </div>
                                </div>

                                <span className="mb-1 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold capitalize text-primary">
                                    <ShieldCheck className="size-4" />
                                    {roleLabels[role]}
                                </span>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-2xl border bg-card p-5 sm:p-7">
                        <div className="mb-6 flex items-center gap-3">
                            <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                                <UserRound className="size-5" />
                            </div>
                            <div>
                                <h2 className="font-semibold">
                                    Personal Information
                                </h2>
                                <p className="text-sm text-muted-foreground">
                                    Your basic account information
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <InfoItem
                                icon={<UserRound />}
                                label="Full Name"
                                value={profile.name}
                            />
                            <InfoItem
                                icon={<Mail />}
                                label="Email Address"
                                value={profile.email}
                            />
                            <InfoItem
                                icon={<Phone />}
                                label="Phone Number"
                                value={profile.phone}
                            />
                            <InfoItem
                                icon={<CalendarDays />}
                                label="Member Since"
                                value={formatDate(profile.createdAt)}
                            />
                        </div>

                        <div className="mt-6 border-t pt-5">
                            <p className="mb-2 text-sm font-medium">About</p>
                            <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
                                {profile.bio || 'No bio added yet.'}
                            </p>
                        </div>
                    </section>

                    {role === 'seller' && (
                        <section className="rounded-2xl border bg-card p-5 sm:p-7">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="rounded-xl bg-primary/10 p-2.5 text-primary">
                                    <Store className="size-5" />
                                </div>
                                <div>
                                    <h2 className="font-semibold">
                                        Store Information
                                    </h2>
                                    <p className="text-sm text-muted-foreground">
                                        Your public seller identity
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-4">
                                <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border bg-muted text-xl font-bold">
                                    {sellerProfile.storeLogo ? (
                                        <Image
                                            src={sellerProfile.storeLogo}
                                            alt={sellerProfile.storeName}
                                            fill
                                            unoptimized
                                            sizes="80px"
                                            className="object-cover"
                                        />
                                    ) : (
                                        <Store className="size-8 text-muted-foreground" />
                                    )}
                                </div>

                                <div>
                                    <h3 className="font-semibold">
                                        {sellerProfile.storeName ||
                                            'Your Store'}
                                    </h3>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Seller Store
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 border-t pt-5">
                                <p className="mb-2 text-sm font-medium">
                                    Store Description
                                </p>
                                <p className="whitespace-pre-wrap text-sm leading-7 text-muted-foreground">
                                    {sellerProfile.storeDescription ||
                                        'No store description added yet.'}
                                </p>
                            </div>
                        </section>
                    )}

                    <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-muted/30 p-5">
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="size-5 text-green-600" />
                            <div>
                                <p className="text-sm font-semibold">
                                    Account Information
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    Your account role and email are protected.
                                </p>
                            </div>
                        </div>
                        <span className="text-xs font-medium text-muted-foreground">
                            {roleLabels[role]}
                        </span>
                    </section>
                </>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                    <section className="rounded-2xl border bg-card p-5 sm:p-7">
                        <div className="mb-6">
                            <h2 className="font-semibold">Profile Photo</h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Choose a photo that represents you.
                            </p>
                        </div>

                        <ImageUpload
                            value={profileImage}
                            onChange={setProfileImage}
                            uploadType="profile"
                        />
                    </section>

                    <section className="space-y-5 rounded-2xl border bg-card p-5 sm:p-7">
                        <div>
                            <h2 className="font-semibold">
                                Personal Information
                            </h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Update your account details.
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <FormField label="Full Name" required>
                                <input
                                    value={profile.name}
                                    onChange={(event) =>
                                        handleProfileChange(
                                            'name',
                                            event.target.value,
                                        )
                                    }
                                    required
                                    maxLength={80}
                                    placeholder="Your full name"
                                    className="form-input"
                                />
                            </FormField>

                            <FormField label="Email Address">
                                <input
                                    value={profile.email}
                                    readOnly
                                    className="form-input cursor-not-allowed bg-muted text-muted-foreground"
                                />
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Email address cannot be changed here.
                                </p>
                            </FormField>

                            <FormField label="Phone Number">
                                <input
                                    type="tel"
                                    value={profile.phone || ''}
                                    onChange={(event) =>
                                        handleProfileChange(
                                            'phone',
                                            event.target.value,
                                        )
                                    }
                                    maxLength={20}
                                    placeholder="Enter phone number"
                                    className="form-input"
                                />
                            </FormField>

                            <FormField label="Account Role">
                                <input
                                    value={roleLabels[role]}
                                    readOnly
                                    className="form-input cursor-not-allowed bg-muted text-muted-foreground"
                                />
                            </FormField>
                        </div>

                        <FormField label="Bio">
                            <textarea
                                value={profile.bio || ''}
                                onChange={(event) =>
                                    handleProfileChange(
                                        'bio',
                                        event.target.value,
                                    )
                                }
                                maxLength={300}
                                rows={4}
                                placeholder="Tell us a little about yourself..."
                                className="form-input resize-none"
                            />
                            <p className="text-right text-xs text-muted-foreground">
                                {(profile.bio || '').length}/300
                            </p>
                        </FormField>
                    </section>

                    {role === 'seller' && (
                        <>
                            <section className="rounded-2xl border bg-card p-5 sm:p-7">
                                <div className="mb-6">
                                    <h2 className="font-semibold">
                                        Store Logo
                                    </h2>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Upload your store or brand logo.
                                    </p>
                                </div>

                                <ImageUpload
                                    value={storeLogo}
                                    onChange={setStoreLogo}
                                    uploadType="storeLogo"
                                />
                            </section>

                            <section className="space-y-5 rounded-2xl border bg-card p-5 sm:p-7">
                                <div>
                                    <h2 className="font-semibold">
                                        Store Information
                                    </h2>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        Manage your seller store details.
                                    </p>
                                </div>

                                <FormField label="Store Name" required>
                                    <input
                                        value={sellerProfile.storeName}
                                        onChange={(event) =>
                                            handleSellerChange(
                                                'storeName',
                                                event.target.value,
                                            )
                                        }
                                        required
                                        maxLength={80}
                                        placeholder="Enter store name"
                                        className="form-input"
                                    />
                                </FormField>

                                <FormField label="Store Description">
                                    <textarea
                                        value={
                                            sellerProfile.storeDescription || ''
                                        }
                                        onChange={(event) =>
                                            handleSellerChange(
                                                'storeDescription',
                                                event.target.value,
                                            )
                                        }
                                        maxLength={500}
                                        rows={4}
                                        placeholder="Describe your store..."
                                        className="form-input resize-none"
                                    />
                                    <p className="text-right text-xs text-muted-foreground">
                                        {
                                            (
                                                sellerProfile.storeDescription ||
                                                ''
                                            ).length
                                        }
                                        /500
                                    </p>
                                </FormField>
                            </section>
                        </>
                    )}

                    <div className="flex flex-wrap justify-end gap-3 rounded-2xl border bg-card p-4 sm:p-5">
                        <button
                            type="button"
                            onClick={handleCancel}
                            disabled={isSaving}
                            className="rounded-xl border px-5 py-2.5 text-sm font-semibold transition hover:bg-muted disabled:opacity-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={isSaving}
                            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isSaving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}

function InfoItem({
    icon,
    label,
    value,
}: {
    icon: React.ReactNode;
    label: string;
    value?: string;
}) {
    return (
        <div className="flex items-start gap-3">
            <div className="rounded-lg bg-muted p-2 text-muted-foreground [&_svg]:size-4">
                {icon}
            </div>
            <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="mt-1 break-words text-sm font-medium">
                    {value || 'Not provided'}
                </p>
            </div>
        </div>
    );
}

function FormField({
    label,
    required = false,
    children,
}: {
    label: string;
    required?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-2">
            <label className="block text-sm font-medium">
                {label}
                {required && <span className="ml-1 text-destructive">*</span>}
            </label>
            {children}
        </div>
    );
}
