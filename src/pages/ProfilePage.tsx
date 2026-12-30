import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User as UserIcon, Save, MapPin, Award, Sprout } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { CROP_CATEGORIES, UDUPI_LOCATIONS } from '../lib/format';
import { CropCategory } from '../types';
import { GIBadge, OrganicBadge, VerifiedBadge } from '../components/Badges';
import { EmptyState } from '../components/EmptyState';

export function ProfilePage() {
  const { currentUser, updateProfile } = useApp();

  const [name, setName] = useState(currentUser?.name ?? '');
  const [phone, setPhone] = useState(currentUser?.phone ?? '');
  const [location, setLocation] = useState(currentUser?.location ?? 'Shankarapura');
  const [farmName, setFarmName] = useState(currentUser?.farmName ?? '');
  const [farmSizeAcres, setFarmSizeAcres] = useState(currentUser?.farmSizeAcres ?? 2);
  const [experienceYears, setExperienceYears] = useState(currentUser?.experienceYears ?? 5);
  const [cropsGrown, setCropsGrown] = useState<CropCategory[]>(currentUser?.cropsGrown ?? ['Udupi Mallige']);
  const [bio, setBio] = useState(currentUser?.bio ?? '');
  const [companyName, setCompanyName] = useState(currentUser?.companyName ?? '');
  const [giRegistered, setGiRegistered] = useState(currentUser?.giRegistered ?? false);
  const [organicCertified, setOrganicCertified] = useState(currentUser?.organicCertified ?? false);

  if (!currentUser) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <EmptyState
          icon={UserIcon}
          title="Sign in to view your profile"
          description="Manage your farm location, crop specialties, GI certifications, or buyer company details."
          action={
            <Link to="/auth" className="btn-primary">
              Go to Sign In
            </Link>
          }
        />
      </div>
    );
  }

  const toggleCrop = (c: CropCategory) => {
    setCropsGrown((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: name.trim(),
      phone: phone.trim(),
      location,
      ...(currentUser.role === 'farmer'
        ? {
            farmName: farmName.trim(),
            farmSizeAcres,
            experienceYears,
            cropsGrown,
            bio: bio.trim(),
            giRegistered,
            organicCertified,
          }
        : {
            companyName: companyName.trim(),
          }),
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-brand-mid">
          Account &amp; Profile
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-ink mt-1">
          {currentUser.role === 'farmer' ? 'Farmer Profile' : 'Account Profile'}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Preview Card */}
        <div className="lg:col-span-4 card p-6 text-center space-y-3">
          <div className="h-20 w-20 rounded-3xl bg-brand-deep text-white text-3xl font-extrabold flex items-center justify-center mx-auto shadow-card">
            {currentUser.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-brand-ink">
              {currentUser.role === 'buyer' && currentUser.companyName
                ? currentUser.companyName
                : currentUser.name}
            </h2>
            <p className="text-xs text-gray-500 mt-0.5 uppercase font-bold tracking-wider">
              {currentUser.role} • Joined {currentUser.joinedDate}
            </p>
          </div>
          <p className="text-xs text-gray-600 inline-flex items-center justify-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-brand-deep" />
            {currentUser.location}
          </p>
          <div className="flex flex-wrap justify-center gap-1.5 pt-1">
            {currentUser.verified && <VerifiedBadge label="Verified" />}
            {currentUser.giRegistered && <GIBadge />}
            {currentUser.organicCertified && <OrganicBadge />}
          </div>
          {currentUser.role === 'farmer' && (
            <div className="pt-3 border-t border-brand-border text-xs text-gray-600 space-y-1.5 text-left">
              <p className="flex items-center gap-2">
                <Sprout className="h-4 w-4 text-brand-deep" />
                <span>Farm size: <strong>{currentUser.farmSizeAcres ?? 0} acres</strong></span>
              </p>
              <p className="flex items-center gap-2">
                <Award className="h-4 w-4 text-brand-deep" />
                <span>Experience: <strong>{currentUser.experienceYears ?? 0} years</strong></span>
              </p>
              {currentUser.payoutPlaceholder && (
                <p className="text-[11px] text-gray-500 pt-1">{currentUser.payoutPlaceholder}</p>
              )}
            </div>
          )}
        </div>

        {/* Edit Form */}
        <form onSubmit={handleSave} className="lg:col-span-8 card p-6 sm:p-8 space-y-4">
          <h3 className="text-lg font-extrabold text-brand-ink">Edit Profile Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label-field">Full Name</label>
              <input type="text" className="input-field" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div>
              <label className="label-field">Phone (Sample)</label>
              <input type="text" className="input-field" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {currentUser.role === 'farmer' ? (
              <>
                <div>
                  <label className="label-field">Farm Name</label>
                  <input type="text" className="input-field" value={farmName} onChange={(e) => setFarmName(e.target.value)} />
                </div>
                <div>
                  <label className="label-field">Village / Location</label>
                  <select className="input-field" value={location} onChange={(e) => setLocation(e.target.value)}>
                    {UDUPI_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                  </select>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="label-field">Company Name</label>
                  <input type="text" className="input-field" value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
                </div>
                <div>
                  <label className="label-field">City / Hub</label>
                  <input type="text" className="input-field" value={location} onChange={(e) => setLocation(e.target.value)} />
                </div>
              </>
            )}
          </div>

          {currentUser.role === 'farmer' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-field">Farm Area (Acres)</label>
                  <input type="number" step="0.1" min={0.1} className="input-field" value={farmSizeAcres} onChange={(e) => setFarmSizeAcres(Number(e.target.value))} />
                </div>
                <div>
                  <label className="label-field">Years of Experience</label>
                  <input type="number" min={0} className="input-field" value={experienceYears} onChange={(e) => setExperienceYears(Number(e.target.value))} />
                </div>
              </div>

              <div>
                <label className="label-field">Crops Grown</label>
                <div className="flex flex-wrap gap-2">
                  {CROP_CATEGORIES.map((c) => {
                    const active = cropsGrown.includes(c);
                    return (
                      <button
                        type="button"
                        key={c}
                        onClick={() => toggleCrop(c)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                          active
                            ? 'bg-brand-deep text-white border-brand-deep'
                            : 'bg-white text-gray-600 border-brand-border hover:border-brand-deep/40'
                        }`}
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="label-field">About Your Farm</label>
                <textarea rows={3} className="input-field" value={bio} onChange={(e) => setBio(e.target.value)} />
              </div>

              <div className="flex flex-wrap gap-6">
                <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input type="checkbox" checked={giRegistered} onChange={(e) => setGiRegistered(e.target.checked)} className="h-4 w-4 text-brand-deep rounded" />
                  GI-Tag Registered Grower
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                  <input type="checkbox" checked={organicCertified} onChange={(e) => setOrganicCertified(e.target.checked)} className="h-4 w-4 text-brand-deep rounded" />
                  Organic / Chemical-Free Farming
                </label>
              </div>
            </>
          )}

          <div className="pt-3 border-t border-brand-border flex justify-end">
            <button type="submit" className="btn-primary">
              <Save className="h-4 w-4" />
              Save Profile Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
