'use client';

import { useState } from 'react';
import PublicHeader from '@/components/public/PublicHeader';
import PublicFooter from '@/components/public/PublicFooter';
import Link from 'next/link';
import { ArrowLeft, Check, Eye, EyeOff, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { registerSchool } from '@/lib/auth';

const SCHOOL_TYPES = [
  'Public School',
  'Private School',
  'College Or University',
  'Learning Centre',
  'Training Institution',
  'Other'
];

const ACCESS_REQUIREMENTS = [
  { id: 'managed-accounts', label: 'School-managed accounts' },
  { id: 'licensed-devices', label: 'Licensed school devices' },
  { id: 'network-restriction', label: 'School network or IP restriction' },
  { id: 'classroom-access', label: 'Classroom or computer-lab access' },
  { id: 'teacher-supervised', label: 'Teacher-supervised access' },
];

export default function SchoolRegistrationPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    schoolName: '',
    schoolType: '',
    address: '',
    city: '',
    province: '',
    website: '',
    estimatedUsers: '',
    requestedDevices: '',
    representativeName: '',
    representativePosition: '',
    representativeEmail: '',
    contactNumber: '',
    accessRequirements: [] as string[],
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false,
    agreePrivacy: false,
    confirmAuthority: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAccessRequirementChange = (id: string) => {
    setFormData(prev => ({
      ...prev,
      accessRequirements: prev.accessRequirements.includes(id)
        ? prev.accessRequirements.filter(r => r !== id)
        : [...prev.accessRequirements, id]
    }));
  };

  const getPasswordStrength = (password: string) => {
    if (password.length === 0) return { strength: 0, label: '' };
    if (password.length < 6) return { strength: 1, label: 'Weak' };
    if (password.length < 8) return { strength: 2, label: 'Fair' };
    if (password.length >= 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)) {
      return { strength: 4, label: 'Strong' };
    }
    return { strength: 3, label: 'Good' };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    setIsSubmitting(true);

    const result = await registerSchool({
      schoolName: formData.schoolName,
      schoolType: formData.schoolType,
      address: formData.address,
      city: formData.city,
      province: formData.province,
      website: formData.website,
      estimatedUsers: parseInt(formData.estimatedUsers) || 0,
      requestedDevices: parseInt(formData.requestedDevices) || 0,
      representativeName: formData.representativeName,
      representativePosition: formData.representativePosition,
      representativeEmail: formData.representativeEmail,
      contactNumber: formData.contactNumber,
      accessRequirements: formData.accessRequirements,
      email: formData.email,
      password: formData.password,
    });

    setIsSubmitting(false);

    if (result.success) {
      setIsSuccess(true);
    } else {
      alert(result.error || 'Registration failed. Please try again.');
    }
  };

  if (isSuccess) {
    return (
      <main className="min-h-screen bg-[#FFFBF7]">
        <PublicHeader />

        <section className="pt-32 pb-20">
          <div className="container-main">
            <div className="max-w-xl mx-auto text-center">
              <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-12 h-12 text-green-500" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
                School Registration Submitted
              </h1>
              <p className="text-stone-600 text-lg mb-8">
                Your request has been received. The PAEC team will review your school details and contact your representative regarding licensing and access activation.
              </p>
              <Link href="/">
                <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 py-6 font-semibold">
                  Return To Home
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <PublicFooter />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFFBF7]">
      <PublicHeader />

      <section className="pt-32 pb-20">
        <div className="container-main">
          {/* Back button */}
          <Link
            href="/register"
            className="inline-flex items-center gap-2 text-stone-600 hover:text-orange-500 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to registration options
          </Link>

          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4" style={{ fontFamily: 'Oswald, sans-serif' }}>
                Register Your School
              </h1>
              <p className="text-stone-600 text-lg">
                Submit your school details to request licensed access to PAEC 360 Tour.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-orange-100">
              {/* Section A: School Information */}
              <div className="mb-10">
                <h2 className="text-xl font-bold text-stone-800 mb-6 pb-2 border-b border-orange-100" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  A. School Information
                </h2>

                <div className="grid gap-5">
                  <div>
                    <Label htmlFor="schoolName">School Name *</Label>
                    <Input
                      id="schoolName"
                      name="schoolName"
                      value={formData.schoolName}
                      onChange={handleInputChange}
                      required
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="schoolType">School Type *</Label>
                    <select
                      id="schoolType"
                      name="schoolType"
                      value={formData.schoolType}
                      onChange={handleInputChange}
                      required
                      className="mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <option value="">Select school type</option>
                      {SCHOOL_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="address">School Address *</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="mt-1.5"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="city">City / Municipality *</Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="province">Province *</Label>
                      <Input
                        id="province"
                        name="province"
                        value={formData.province}
                        onChange={handleInputChange}
                        required
                        className="mt-1.5"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="website">Official School Website</Label>
                    <Input
                      id="website"
                      name="website"
                      type="url"
                      value={formData.website}
                      onChange={handleInputChange}
                      placeholder="https://"
                      className="mt-1.5"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="estimatedUsers">Estimated Number of Users *</Label>
                      <Input
                        id="estimatedUsers"
                        name="estimatedUsers"
                        type="number"
                        min="1"
                        value={formData.estimatedUsers}
                        onChange={handleInputChange}
                        required
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="requestedDevices">Requested Licensed Devices *</Label>
                      <Input
                        id="requestedDevices"
                        name="requestedDevices"
                        type="number"
                        min="1"
                        value={formData.requestedDevices}
                        onChange={handleInputChange}
                        required
                        className="mt-1.5"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section B: School Representative */}
              <div className="mb-10">
                <h2 className="text-xl font-bold text-stone-800 mb-6 pb-2 border-b border-orange-100" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  B. School Representative
                </h2>

                <div className="grid gap-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="representativeName">Full Name *</Label>
                      <Input
                        id="representativeName"
                        name="representativeName"
                        value={formData.representativeName}
                        onChange={handleInputChange}
                        required
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="representativePosition">Position / Role *</Label>
                      <Input
                        id="representativePosition"
                        name="representativePosition"
                        value={formData.representativePosition}
                        onChange={handleInputChange}
                        required
                        className="mt-1.5"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <Label htmlFor="representativeEmail">Official Email Address *</Label>
                      <Input
                        id="representativeEmail"
                        name="representativeEmail"
                        type="email"
                        value={formData.representativeEmail}
                        onChange={handleInputChange}
                        required
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contactNumber">Contact Number *</Label>
                      <Input
                        id="contactNumber"
                        name="contactNumber"
                        type="tel"
                        value={formData.contactNumber}
                        onChange={handleInputChange}
                        required
                        className="mt-1.5"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section C: Access Requirements */}
              <div className="mb-10">
                <h2 className="text-xl font-bold text-stone-800 mb-6 pb-2 border-b border-orange-100" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  C. Access Requirements
                </h2>

                <div className="space-y-3">
                  {ACCESS_REQUIREMENTS.map(req => (
                    <label key={req.id} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={formData.accessRequirements.includes(req.id)}
                        onChange={() => handleAccessRequirementChange(req.id)}
                        className="w-5 h-5 rounded border-stone-300 text-orange-500 focus:ring-orange-500"
                      />
                      <span className="text-stone-700 group-hover:text-stone-900">{req.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Section D: Account Credentials */}
              <div className="mb-10">
                <h2 className="text-xl font-bold text-stone-800 mb-6 pb-2 border-b border-orange-100" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  D. Account Credentials
                </h2>

                <div className="grid gap-5">
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="mt-1.5"
                    />
                  </div>

                  <div>
                    <Label htmlFor="password">Password *</Label>
                    <div className="relative mt-1.5">
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                        minLength={6}
                        className="pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {formData.password && (
                      <div className="mt-2">
                        <div className="flex gap-1 mb-1">
                          {[1, 2, 3, 4].map(level => (
                            <div
                              key={level}
                              className={`h-1 flex-1 rounded ${
                                level <= passwordStrength.strength
                                  ? passwordStrength.strength <= 2
                                    ? 'bg-red-400'
                                    : passwordStrength.strength === 3
                                    ? 'bg-yellow-400'
                                    : 'bg-green-400'
                                  : 'bg-stone-200'
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-xs text-stone-500">Password strength: {passwordStrength.label}</p>
                      </div>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="confirmPassword">Confirm Password *</Label>
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      required
                      className="mt-1.5"
                    />
                    {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                      <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Section E: Consent */}
              <div className="mb-10">
                <h2 className="text-xl font-bold text-stone-800 mb-6 pb-2 border-b border-orange-100" style={{ fontFamily: 'Oswald, sans-serif' }}>
                  E. Consent
                </h2>

                <div className="space-y-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleInputChange}
                      required
                      className="w-5 h-5 rounded border-stone-300 text-orange-500 focus:ring-orange-500 mt-0.5"
                    />
                    <span className="text-stone-700">
                      I agree to the <Link href="#" className="text-orange-500 hover:underline">Terms of Use</Link> *
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="agreePrivacy"
                      checked={formData.agreePrivacy}
                      onChange={handleInputChange}
                      required
                      className="w-5 h-5 rounded border-stone-300 text-orange-500 focus:ring-orange-500 mt-0.5"
                    />
                    <span className="text-stone-700">
                      I agree to the <Link href="#" className="text-orange-500 hover:underline">Privacy Policy</Link> *
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="confirmAuthority"
                      checked={formData.confirmAuthority}
                      onChange={handleInputChange}
                      required
                      className="w-5 h-5 rounded border-stone-300 text-orange-500 focus:ring-orange-500 mt-0.5"
                    />
                    <span className="text-stone-700">
                      I confirm that I have the authority to submit this school registration request *
                    </span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting || !formData.agreeTerms || !formData.agreePrivacy || !formData.confirmAuthority}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-full py-6 font-semibold text-lg shadow-lg disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Submitting...
                  </>
                ) : (
                  'Submit School Registration'
                )}
              </Button>
            </form>
          </div>
        </div>
      </section>

      <PublicFooter />
    </main>
  );
}
