"use client";

import React from 'react';
import classes from './page.module.css';
import Button from '@/components/Button';
import { useLayoutEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface SubmitFormState {
    isLoading: boolean;
    data: string | null;
    error: string | null;
}
const cities = [
    'Abeokuta',
    'Abuja',
    'Akure',
    'Awka',
    'Benin',
    'Calabar',
    'Ekiti',
    'Enugu',
    'Ibadan',
    'Ife',
    'Ilorin',
    'Jos',
    'Kano',
    'Lagos',
    'Port-Harcourt',
    'Zaria',
  ];
const universities = {
Abeokuta: [
    'Federal university of Agriculture Abeokuta',
    'Olabisi Onabanjo University',
    'Moshood Abiola Polytechnic Abeokuta',
    'Federal College of Education Osiele',
],
Akure: [
    'Federal University of Technology, Akure',
    'Ondo State University of Medicine (UNIMED)',
],
Abuja: [
    'University of Abuja',
    'Bingham university',
    'Nile University',
    'FCT College of Nursing Sciences Gwagwalada',
    'Miva Open University',
],
Awka: ['Nnamdi Azikiwe University (UNIZIK)', 'Chukwuemeka Odumegwu Ojukwu University'],
Benin: ['University of Benin', 'Benson Idahosa University'],
Calabar: [
    'University of Calabar',
    'University of Cross River',
    'Arthur Jarvis University',
    'College of Health Technology',
    'School of Nursing',
],
Ekiti: [
    'Ekiti State University',
    'Federal University Oye Ekiti (FUOYE)',
    'Federal University Oye Ekiti, Oye Campus',
    'Federal University Oye Ekiti, Ido Campus',
    'Afe Babalola University',
],
Enugu: [
    'University of Nigeria, Nsukka',
    'University of Nigeria, Enugu Campus (UNEC)',
    'Enugu State University of Science and Technology',
    'Federal College of Dental Technology and Therapy Enugu',
    'University of Nigeria Teaching Hospital (UNTH, Ituku Ozalla)',
    'Maduka University',
    'Institute of Management and Technology, Enugu (IMT)',
    'Godfrey Okoye University',
    'State University of Medical and Applied Sciences (SUMAS)',
],
Ife: [
    'Obafemi Awolowo University',
    'Oduduwa University',
    'University of Osun',
    'Adeleke University',
    'Osun State University',
],
Ibadan: [
    'University of Ibadan',
    'Lead City University',
    'McPherson University',
    'Dominican university',
],
Ilorin: [
    'University of Ilorin',
    'Kwara State University',
    'Kwara State Polytechnic',
    'Al-Hikmah University',
    'Landmark University',
],
Jos: [
    'University of Jos',
    'National Film Institute Jos',
    'ATBU Bauchi',
    'Plateau State University',
    'Plateau State Polytechnic',
],
Kano: ['Bayero University', 'Skyline University'],
Lagos: [
    'University of Lagos',
    'Lagos State University',
    'Yaba College of Technology',
    'Lagos State University of Science and Technology, Ikorodu',
    'Lagos State Polytechnic, Ikorodu',
    'Lagos University Teaching Hospital, Idi-Araba',
],
'Port-Harcourt': [
    'University of Port Harcourt',
    'Ignatius Ajuru University of Education',
    'Rivers State University',
],
Zaria: ['Ahmadu Bello University'],
};

// Use the more specific display names while preserving existing application values.
const schoolLabels: Record<string, string> = {
  'Federal University of Technology, Akure': 'Federal University of Technology, Akure (FUTA)',
  'Nile University': 'Nile University Abuja',
  'Plateau State University': 'Plateau State University, Bokkos',
  'University of Nigeria, Nsukka': 'University of Nigeria, Nsukka Campus',
};

type SchoolLocation = keyof typeof universities;

interface FormData {
    first_name: string;
    last_name: string;
    phone: string;
    email: string;
    dob: string;
    academic_situation: string;
    residence: string;
    school_location: SchoolLocation | '';
    other_names: string;
    name_of_school: string;
    course: string;
    level: string;
    aiesec_participation: string;
    event_participated: string;
    motivation: string;
    interest: string;
    skills: string;
    hear_about_recruitment: string;
}

const studyLevels = [
  '100 Level', '200 Level', '300 Level', '400 Level', '500 Level', '600 Level', 'N/A',
];

const referralSources = [
  { value: 'AIESEC Member - My friend', label: 'AIESEC Member - My friend' },
  { value: 'AIESEC Member - Physical Outreach', label: 'AIESEC Member - Physical Outreach' },
  { value: 'AIESEC Event', label: 'AIESEC Event' },
  { value: 'Email', label: 'Email' },
  { value: 'Twitter', label: 'X' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'LinkedIn', label: 'Linkedin' },
  { value: 'TikTok', label: 'TikTok' },
  { value: 'WhatsApp', label: 'WhatsApp' },
];

const sectionHeadingClass = 'mb-5 text-subheading text-aiesec-blue md:mb-0 lg:text-adaptive-36 lg:leading-[1.2]';
const nonBlankPattern = '.*\\S.*';

const FormContainer = () => {
    const [notification, setNotification] = useState<{
        type: 'success' | 'error';
        message: string;
    } | null>(null);
    
    const showToast = (type: 'success' | 'error', message: string) => {
        setNotification({ type, message });
        setTimeout(() => {
            setNotification(null);
        }, 4000);
    };
    
  const [submitForm, setSubmitForm] = useState<SubmitFormState>({
    isLoading: false,
    data: null,
    error: null,
  });
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistSubmitting, setWaitlistSubmitting] = useState(false);
  const [waitlistFeedback, setWaitlistFeedback] = useState('');

  const formRef = React.useRef<HTMLFormElement>(null);
  const incompleteDialogRef = React.useRef<HTMLDialogElement>(null);
  // Keep native submission disabled until React can handle the form.
  const [isFormValid, setIsFormValid] = useState<boolean | null>(null);

  const [formData, setFormData] = React.useState<FormData>({
    first_name: '',
    last_name: '',
    phone: '',
    email: '',
    dob: '',
    academic_situation: '',
    residence: '',
    school_location: '',
    other_names: '',
    name_of_school: '',
    course: '',
    level: '',
    aiesec_participation: '',
    event_participated: '',
    motivation: '',
    interest: '',
    skills: '',
    hear_about_recruitment: '',
  });

  const isGraduate = formData.academic_situation === 'graduate';
  const needsSchoolName = !isGraduate && formData.name_of_school === 'Others';

  useLayoutEffect(() => {
    setIsFormValid(formRef.current?.matches(':valid') ?? false);
  }, [formData, submitForm.data]);

  const [formErrors] = React.useState({
    first_nameError: '',
    last_nameError: '',
    phoneError: '',
    emailError: '',
    dobError: '',
    academic_situationError: '',
    residenceError: '',
    school_locationError: '',
    name_of_schoolError: '',
    courseError: '',
    levelError: '',
    aiesec_participationError: '',
    event_participatedError: '',
    motivationError: '',
    interestError: '',
    skillsError: '',
    hear_about_recruitmentError: '',
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
      ...(name === 'school_location' || name === 'academic_situation' ? { name_of_school: '', other_names: '' } : {}),
      ...(name === 'name_of_school' ? { other_names: '' } : {}),
      ...(name === 'aiesec_participation' && value === 'no' ? { event_participated: '' } : {}),
    }));
  };

  const handleWaitlistSubmit = async () => {
    const trimmedEmail = waitlistEmail.trim();
    const webhookUrl = process.env.REACT_APP_MEMBERSHIP_WAITLIST_WEBHOOK_URL;
    const googleFormUrl =
      process.env.REACT_APP_MEMBERSHIP_WAITLIST_GOOGLE_FORM_URL;
    const googleFormEmailEntry =
      process.env.REACT_APP_MEMBERSHIP_WAITLIST_GOOGLE_FORM_EMAIL_ENTRY;

    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setWaitlistFeedback('Please enter a valid email address.');
      return;
    }

    if (!webhookUrl && (!googleFormUrl || !googleFormEmailEntry)) {
      setWaitlistFeedback('Membership waitlist is not configured yet.');
      return;
    }

    try {
      setWaitlistSubmitting(true);
      setWaitlistFeedback('');

      if (googleFormUrl && googleFormEmailEntry) {
        const formData = new FormData();
        formData.append(googleFormEmailEntry, trimmedEmail);

        await fetch(googleFormUrl, {
          method: 'POST',
          mode: 'no-cors',
          body: formData,
        });
      } else if (webhookUrl) {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: trimmedEmail,
            source: 'membership_waitlist',
            createdAt: new Date().toISOString(),
          }),
        });

        if (!response.ok) {
          throw new Error('Failed to submit');
        }
      } else {
        throw new Error('Waitlist endpoint is not configured.');
      }

      showToast('success', 'You have been added to the waitlist.');
      setWaitlistEmail('');
    } catch (error) {
      setWaitlistFeedback('Unable to join the waitlist right now. Please try again.');
    } finally {
      setWaitlistSubmitting(false);
    }
  };

  const INITIAL_FORM_DATA: FormData = {
    first_name: '',
    last_name: '',
    dob: '',
    email: '',
    phone: '',
    academic_situation: '',
    residence: '',
    school_location: '',
    name_of_school: '',
    other_names: '',
    course: '',
    level: '',
    aiesec_participation: '',
    event_participated: '',
    motivation: '',
    interest: '',
    skills: '',
    hear_about_recruitment: '',
  };
  
  const handleSubmit = async () => {
    if (submitForm.isLoading) return;
    const form = formRef.current;
    if (!form?.checkValidity()) return;
    const application = { ...INITIAL_FORM_DATA, ...Object.fromEntries(new FormData(form)) };
    if (application.name_of_school === 'Others') {
      application.other_names = application.other_names.trim();
      application.name_of_school = application.other_names;
    }

    const hasAcademicDetails = application.academic_situation === 'graduate'
      ? cities.includes(application.residence)
      : application.academic_situation === 'student' && cities.includes(application.school_location) &&
        [application.name_of_school, application.course, application.level].every(value => value.trim() !== '');
    if (!hasAcademicDetails) {
      setSubmitForm({
        isLoading: false,
        data: null,
        error: application.academic_situation === 'graduate'
          ? 'Select your city of residence before sending your application.'
          : 'Complete your school location, institution, course and level before sending your application.',
      });
      return;
    }
  
    setSubmitForm({ isLoading: true, data: null, error: null });
  
    try {
        const response = await fetch(
            'https://ain-backend.fly.dev/api/recruitment',
            {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(application),
            }
        );
    
        const data = await response.json();
    
        if (!response.ok) {
            throw new Error(data?.detail || 'Something went wrong');
        }
    
        showToast('success', data.detail);
        setSubmitForm({ isLoading: false, data: data.detail, error: null });
        setFormData(INITIAL_FORM_DATA);
    } catch (err) {
        const errorMessage =
        err instanceof Error ? err.message : 'Unable to submit form';
  
        showToast('error', errorMessage);
        setSubmitForm({
            isLoading: false,
            data: null,
            error: errorMessage,
        });
    }
  };
  
  return (
    <div className="bg-white lg:bg-aiesec-blue lg:py-10">
      {/* <div className={classes.roles}>
        <div className={classes.topImage}>
          <img src="/images/AIESECMember.svg" alt="AIESEC member logo" loading="lazy" />
        </div>
        <div className={classes.rolesText}>
          <h4>
            Recruitment{' ' }
            <br className={classes.mobileTitleBreak} />
            isn't open yet...
          </h4>
          <h5>But you can get ahead</h5>
          <p className={classes.waitlistCopy}>
            Join the waitlist and get early access to everything. <br /> We'll
            notify you the moment applications go live
          </p>
          <input
            type="email"
            placeholder="example@gmail.com"
            className={classes.waitlistInput}
            value={waitlistEmail}
            onChange={(event) => setWaitlistEmail(event.target.value)}
          />
          <button
            type="button"
            className={classes.waitlistButton}
            onClick={handleWaitlistSubmit}
            disabled={waitlistSubmitting}
          >
            {waitlistSubmitting ? 'Joining...' : 'Join Waitlist'}
          </button>
          {waitlistFeedback && (
            <p className={classes.waitlistFeedback}>{waitlistFeedback}</p>
          )}
        </div>
      </div> */}
        <div
          className={`mx-auto w-full lg:max-w-[800px] ${
            !submitForm.data ? 'rounded-none bg-white px-10 py-7.5 lg:rounded-[10px] lg:px-20 lg:py-15' : ''
          }`}
        >
          {submitForm.data ? (
            <div
              className="fixed top-0 left-0 w-full h-full bg-[#000000b7] flex justify-center items-center z-50"
              onClick={() =>
                setSubmitForm((prevState) => ({ ...prevState, data: null }))
              }
            >
              <div
                className="relative flex max-h-[calc(100dvh-2rem)] w-[85%] flex-col items-center gap-7.5 overflow-y-auto rounded-[20px] bg-white px-5 pt-10 pb-5 shadow-lg sm:w-[70%] sm:rounded-[30px] sm:px-8 sm:py-16 lg:flex-row lg:justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <Link
                  href="/"
                  aria-label="Return to homepage"
                  className="absolute top-[10px] right-[8px] sm:right-[20px] pointer-events-auto inline-flex cursor-pointer items-center justify-center p-1 text-black text-body font-medium lg:text-rd-body-02"
                >
                  X
                </Link>
                <div className="w-full max-w-[300px] shrink-0 lg:min-w-0 lg:max-w-[600px] lg:flex-[3]">
                  <Image src="/images/suveyPic.png" alt="Youth Signal Survey: Speak up!" width={791} height={467} sizes="(min-width: 1512px) 600px, (min-width: 1024px) 42vw, 300px" className="block h-auto w-full object-contain" />
                </div>
                <div className="flex w-full max-w-[300px] flex-col gap-[15px] text-center text-body text-[#5C5C5C] lg:min-w-0 lg:max-w-[400px] lg:flex-[2] lg:text-left lg:text-adaptive-24 lg:leading-[1.5]">
                    <p>Thank you for taking the first step toward joining AIESEC! Your registration was successful.</p>
                    <p>Because your voice matters, we would like you to spare a few minutes to take the Youth Signal Survey.</p>
                    <Link className="mt-5 inline-flex w-full items-center justify-center rounded-pill bg-aiesec-blue px-6 py-3 font-medium leading-[1.2] text-white transition-colors hover:bg-aiesec-blue/90 lg:h-17 lg:px-8 lg:py-4" href="https://bit.ly/YSS_2026">Take the Survey</Link>
                </div>
              </div>
            </div>
          ) : (
            <form
              id="memberDetails"
              className="[&_:is(input,select)]:font-sans [&_:is(input,select)]:font-normal"
              ref={formRef}
              onInvalid={(event) => {
                event.preventDefault();
                const dialog = incompleteDialogRef.current;
                if (dialog && !dialog.open) dialog.showModal();
              }}
              onSubmit={(e) => {
                e.preventDefault();
                void handleSubmit();
              }}
            >
              <h1 className="sr-only">Membership registration</h1>
              <div className={`${classes.error} empty:hidden`}>
                {submitForm?.error && (
                  <div
                  role="alert"
                  className="flex items-center gap-2 rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800 capitalize"
                >
                  <span className="font-bold">!</span>
                  <span>{submitForm.error}</span>
                </div>
                )}
              </div>
              <div className="flex flex-col md:gap-5 max-md:[&_input]:block max-md:[&_input]:h-12 max-md:[&_input]:min-w-0 max-md:[&_input]:max-w-full">
                <h2 className={sectionHeadingClass}>
                  Personal Information
                </h2>
                <div className="contents md:grid md:grid-cols-2 md:gap-x-6 lg:gap-x-[6%]">
                  <div
                    className={`${`${classes.oneChild}`}`}
                    data-error={!!formErrors.first_nameError}
                  >
                    {/* <label htmlFor="fname" className="font-bold">
                      First name
                    </label> */}
                    <input
                      type="text"
                      id="first_name"
                      name="first_name"
                      pattern={nonBlankPattern}
                      placeholder="First Name"
                      value={formData.first_name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div
                    className={`${`${classes.oneChild}`}`}
                    data-error={!!formErrors.last_nameError}
                  >
                    {/* <label htmlFor="lname" className="font-bold">
                      Last name
                    </label> */}
                    <input
                      type="text"
                      id="last_name"
                      name="last_name"
                      pattern={nonBlankPattern}
                      placeholder="Last name"
                      value={formData.last_name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="contents md:grid md:grid-cols-2 md:gap-x-6 lg:gap-x-[6%]">
                  <div
                    className={`${classes.oneChild} relative`}
                    data-error={!!formErrors.dobError}
                  >
                    <input
                      className="peer max-md:appearance-none"
                      type="date"
                      id="dob"
                      name="dob"
                      placeholder="Date of Birth"
                      value={formData.dob}
                      onChange={handleChange}
                      required
                    />
                    <label
                      htmlFor="dob"
                      className="pointer-events-none absolute inset-y-0 right-10 left-3 mt-[5px] mb-[15px] flex items-center bg-[#f9f9f9] font-sans font-normal text-aiesec-neutral-700 peer-focus-within:opacity-0 peer-valid:opacity-0"
                    >
                      Date of Birth
                    </label>
                  </div>
                  <div
                    className={`${classes.oneChild}`}
                    data-error={!!formErrors.phoneError}
                  >
                    {/* <label htmlFor="phone" className="font-bold">
                      Phone Number
                    </label> */}
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      pattern={nonBlankPattern}
                      placeholder="Phone Number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div
                  className={`${classes.oneChild}`}
                  data-error={!!formErrors.emailError}
                >
                  {/* <label htmlFor="email" className="font-bold">
                    Email Address
                  </label> */}
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="mt-4 flex flex-col md:gap-5 lg:mt-6">
                <h2 className={sectionHeadingClass}>
                  Academic Information
                </h2>
                <div
                  className={`${classes.oneChild}`}
                  data-error={!!formErrors.academic_situationError}
                >
                  {/* <label htmlFor="acad" className="font-bold">
                    
                  </label> */}
                  <select
                    className="registration-dropdown"
                    aria-label="Academic Situation"
                    id="academic_situation"
                    name="academic_situation"
                    required
                    value={formData.academic_situation}
                    onChange={handleChange}
                  >
                    <option value="" disabled hidden>
                      Academic Situation
                    </option>
                    <option value="graduate">Graduate</option>
                    <option value="student">Undergraduate</option>
                  </select>
                </div>
                <div
                  className={`${classes.oneChild}`}
                  data-error={!!formErrors.residenceError}
                  style={{
                    display:
                      formData.academic_situation === 'graduate'
                        ? 'block'
                        : 'none',
                  }}
                >
                  {/* <label htmlFor="residence" className="font-bold">
                    Not a Student? Where do you reside?
                  </label> */}
                  {/* <input
                    type="text"
                    id="residence"
                    name="residence"
                    placeholder="Lafia"
                    value={formData.residence}
                    onChange={handleChange}
                  /> */}
                  <select
                    className="registration-dropdown [--menu-gap:8px] [--menu-padding:10px]"
                    aria-label="Where do you live?"
                    id="residence"
                    name="residence"
                    required
                    disabled={!isGraduate}
                    value={formData.residence}
                    onChange={handleChange}
                  >
                    <option value="" disabled hidden>
                      Where do you live?
                    </option>
                    {cities.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
                <div
                  className={`${classes.oneChild}`}
                  data-error={!!formErrors.school_locationError}
                  style={{
                    display:
                      formData.academic_situation === 'graduate'
                        ? 'none'
                        : 'block',
                  }}
                >
                  {/* <label htmlFor="location" className="font-bold">
                    Location of academic institution
                  </label> */}
                  <select
                    id="school_location"
                    name="school_location"
                    required
                    disabled={isGraduate}
                    value={formData.school_location}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                    Location of academic institution
                    </option>
                    {cities.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>
                <div
                  className={`${classes.oneChild}`}
                  data-error={!!formErrors.school_locationError}
                  style={{
                    display: isGraduate ? 'none' : 'block',
                  }}
                >
                  {/* Academic Institution Dropdown */}
                  {/* <label htmlFor="location" className="font-bold">
                    
                  </label> */}
                  <select
                    id="name_of_school"
                    name="name_of_school"
                    required
                    disabled={isGraduate}
                    value={formData.name_of_school}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Name of Academic Institution
                    </option>
                    {formData?.school_location &&
                      universities[formData.school_location].map((university) => (
                        <option key={university} value={university}>{schoolLabels[university] ?? university}</option>
                      ))}
                    {formData.school_location && <option value="Others">Others</option>}
                  </select>
                  {/* Name of academic institution plain text */}
                  {/* <label for="location" className="font-bold">
                    Name of academic institution
                  </label>
                  <input
                    type="text"
                    id="name_of_school"
                    name="name_of_school"
                    placeholder="Enter your Institution"
                    value={formData.name_of_school}
                    onChange={handleChange}
                  /> */}
                </div>
                <div
                  className={`${classes.oneChild}`}
                  data-error={!!formErrors.name_of_schoolError}
                  hidden={!needsSchoolName}
                >
                  <label htmlFor="other_names" className="sr-only">Name of your academic institution</label>
                  <input
                    type="text"
                    id="other_names"
                    name="other_names"
                    placeholder="Enter the name of your academic institution"
                    required
                    disabled={!needsSchoolName}
                    pattern={nonBlankPattern}
                    value={formData.other_names}
                    onChange={handleChange}
                  />
                </div>
                <div
                  className={`${classes.oneChild}`}
                  data-error={!!formErrors.courseError}
                  style={{
                    display:
                      formData.academic_situation === 'graduate'
                        ? 'none'
                        : 'block',
                  }}
                >
                  {/* <label htmlFor="course" className="font-bold">
                    Course of Study
                  </label> */}
                  <input
                    type="text"
                    id="course"
                    name="course"
                    required
                    disabled={isGraduate}
                    pattern={nonBlankPattern}
                    placeholder="Course of Study"
                    value={formData.course}
                    onChange={handleChange}
                  />
                </div>
                <div
                  className={`${classes.oneChild}`}
                  data-error={!!formErrors.levelError}
                  style={{
                    display:
                      formData.academic_situation === 'graduate'
                        ? 'none'
                        : 'block',
                  }}
                >
                  {/* <label htmlFor="level" className="font-bold">
                    Level of Study
                  </label> */}
                  <select
                    className="registration-dropdown min-h-12"
                    aria-label="Level of Study"
                    id="level"
                    name="level"
                    required
                    disabled={isGraduate}
                    value={formData.level}
                    onChange={handleChange}
                  >
                    <option value="" disabled hidden>Level of Study</option>
                    {studyLevels.map((level) => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-4 mb-6 flex flex-col md:gap-5 lg:mt-6">
                <h2 className={sectionHeadingClass}>
                  Personal Interests
                </h2>
                <div
                  className={`${classes.oneChild}`}
                  data-error={!!formErrors.aiesec_participationError}
                >
                  {/* <label htmlFor="event" className="font-bold">
                    Have you participated in any AIESEC event(s) before?
                  </label> */}
                  <select
                    className="registration-dropdown"
                    aria-label="Have you participated in any AIESEC event(s) before?"
                    id="aiesec_participation"
                    name="aiesec_participation"
                    value={formData.aiesec_participation}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled hidden>
                      Have you participated in any AIESEC event(s) before?
                    </option>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
                {formData.aiesec_participation === 'yes' && (
                  <div
                    className={`${classes.oneChild}`}
                    data-error={!!formErrors.event_participatedError}
                  >
                    <input
                      type="text"
                      id="event_participated"
                      name="event_participated"
                      required
                      pattern={nonBlankPattern}
                      aria-label="Which AIESEC event(s)?"
                      placeholder="Which AIESEC event(s)?"
                      value={formData.event_participated}
                      onChange={handleChange}
                    />
                  </div>
                )}
                <div
                  className={`${classes.oneChild}`}
                  data-error={!!formErrors.motivationError}
                >
                  {/* <label htmlFor="motivation" className="font-bold">
                    What is your motivation for joining AIESEC?
                  </label> */}
                  <input
                    type="text"
                    id="motivation"
                    name="motivation"
                    pattern={nonBlankPattern}
                    placeholder="What is your motivation for joining AIESEC?"
                    value={formData.motivation}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div
                  className={`${classes.oneChild}`}
                  data-error={!!formErrors.interestError}
                >
                  {/* <label htmlFor="interest" className="font-bold">
                    Which of these are you interested in?
                  </label> */}
                  <select
                    className="registration-dropdown [--menu-width:298px]"
                    aria-label="Which of these are you interested in?"
                    id="interest"
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled hidden>
                      Which of these are you interested in?
                    </option>
                    <option value="human_resources">Human Resources</option>
                    <option value="partnerships_and_business">
                      Partnership &amp; Business Development
                    </option>
                    <option value="program_management">
                      Program Management
                    </option>
                    <option value="marketing">Marketing</option>
                    <option value="finance">Finance</option>
                    <option value="sales">Sales Operation</option>
                  </select>
                </div>
                <div
                  className={`${classes.oneChild}`}
                  data-error={!!formErrors.skillsError}
                >
                  <input
                    type="text"
                    id="skills"
                    name="skills"
                    pattern={nonBlankPattern}
                    aria-label="What skills do you have?"
                    placeholder="What skills do you have?"
                    value={formData.skills}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div
                  className={`${classes.oneChild}`}
                  data-error={!!formErrors.hear_about_recruitmentError}
                >
                  {/* <label htmlFor="channel" className="font-bold">
                    How did you hear about recruitment?
                  </label> */}
                  <select
                    className="registration-dropdown [--menu-width:298px]"
                    aria-label="How did you hear about recruitment?"
                    id="hear_about_recruitment"
                    name="hear_about_recruitment"
                    value={formData.hear_about_recruitment}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled hidden>
                      How did you hear about recruitment?
                    </option>
                    {referralSources.map(({ value, label }) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <Button
                disabled={isFormValid === null}
                loading={submitForm.isLoading}
                muted={isFormValid === false}
              >
                Send Application
              </Button>
            </form>
          )}
          <dialog
            ref={incompleteDialogRef}
            role="alertdialog"
            aria-labelledby="incomplete-application-title"
            aria-describedby="incomplete-application-message"
            className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-white p-6 text-center text-aiesec-neutral-800 shadow-lg backdrop:bg-black/50"
            onClose={() => formRef.current?.querySelector<HTMLElement>(':invalid')?.focus()}
          >
            <h2 id="incomplete-application-title" className="text-xl font-bold">
              Complete your application
            </h2>
            <p id="incomplete-application-message" className="mt-2 text-body">
              Please answer all required questions and check your answers before submitting.
            </p>
            <form method="dialog" className="mt-6">
              <Button>Back to form</Button>
            </form>
          </dialog>
        </div>
    </div>
  );
};

export default FormContainer;
