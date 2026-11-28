"use client";

import React from 'react';
import classes from './page.module.css';
import Button from '@/components/Button';
import { useEffect, useState } from 'react';
import Link from 'next/link';

interface SubmitFormState {
    isLoading: boolean;
    data: string | null;
    error: string | null;
}
const cities = [
    'Abeokuta',
    'Abuja',
    'Akure',
    'Benin',
    'Benue',
    'Calabar',
    'Enugu',
    'Ibadan',
    'Ife',
    'Ilorin',
    'Jos',
    'Lagos',
    'Port-Harcourt',
  ];
const universities = {
Abeokuta: [
    'Federal university of Agriculture Abeokuta',
    'Olabisi Onabanjo University',
    'Moshood Abiola Polytechnic Abeokuta',
    'Federal College of Education Osiele',
],
Akure: ['Federal University of Technology, Akure'],
Abuja: ['University of Abuja', 'Bingham university', 'Nile University'],
Benin: ['University of Benin', 'Benson Idahosa University'],
Benue: ['Benue State University', 'Joseph Sarwuan Tarka University'],
Calabar: [
    'University of Calabar',
    'University of Cross River',
    'Arthur Jarvis University',
    'College of Health Technology',
    'School of Nursing',
],
Enugu: [
    'University of Nigeria, Nsukka',
    'University of Nigeria, Enugu Campus (UNEC)',
    'Enugu State University of Science and Technology',
    'Federal College of Dental Technology and Therapy Enugu',
],
Ife: ['Obafemi Awolowo University', 'Oduduwa University'],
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
],
Kano: ['Skyline University'],
Lagos: [
    'University of Lagos',
    'Lagos State University',
    'Yaba College of Technology',
    'Lagos State University of Science and Technology, Ikorodu',
    'Lagos State Polytechnic, Ikorodu',
],
'Port-Harcourt': [
    'University of Port Harcourt',
    'Ignatius Ajuru University of Education',
    'Rivers State University',
],
Others: [] as string[],
};
//Federal universityÃ‚Â Oye-Ekiti (Ekiti), Bayero University (Kano), Ahmadu Bello University (Zaria)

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
  { value: 'AIESEC Member', label: 'AIESEC Member' },
  { value: 'AIESEC Event', label: 'AIESEC Event' },
  { value: 'Email', label: 'Email' },
  { value: 'Twitter', label: 'X' },
  { value: 'Instagram', label: 'Instagram' },
  { value: 'LinkedIn', label: 'Linkedin' },
];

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

  useEffect(() => {
    const selectedLocation = formData.school_location;
    if (selectedLocation) {
      setFormData((prevState) => {
        return {
          ...prevState,
          name_of_school: universities[selectedLocation][0] ?? '',
        };
      });
    }

    if (formData.academic_situation === 'graduate') {
      setFormData((prevState) => {
        return { ...prevState, name_of_school: '' };
      });
    }
  }, [formData?.school_location, formData.academic_situation]);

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
    if (!formRef.current?.checkValidity()) {
        showToast('error', 'You have empty field(s)');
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
            body: JSON.stringify(formData),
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
  
  const [showForm, setShowForm] = useState(false);

  return (
    <div className={classes.innerContainer}>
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
      <div className="flex flex-col gap-3 text-center text-white w-full sm:w-[90%] md:w-[80%] lg:w-[70%] mx-auto items-center px-3 md:px-0 mb-10 ">
        <h2 className="font-bold leading-[56px] text-5xl text-white mt-[50px] ">
          Ready to join the community?
        </h2>
        <p className="leading-8 text-xl font-light italic w-full xl:w-[75%]">
          Join one of our local teams and develop yourself through practical
          experiences in the world{`'`}s largest youth lead organisation
        </p>
        {!showForm && (
          <button
            className="bg-white text-[#037EF3] font-bold py-4 px-6 rounded-lg hover:bg-gray-100 transition duration-300 w-[90%] md:w-[30%] lg:w-[20%]"
            onClick={() => setShowForm(true)}
          >
            Get Started
          </button>
        )}
      </div>

      {showForm && (
        <div
          className={`${
            showForm && !submitForm.data ? classes.boxForm : ''
          } mx-auto sm:max-w-[500px] md:max-w-[550px] lg:max-w-[800px]`}
        >
          {submitForm.data ? (
            <div
              className="fixed top-0 left-0 w-full h-full bg-[#000000b7] flex justify-center items-center z-50"
              onClick={() =>
                setSubmitForm((prevState) => ({ ...prevState, data: null }))
              }
            >
              <div
                className={`bg-white flex flex-col lg:flex-row items-center lg:items-start justify-center gap-[30px] px-5 sm:px-8 py-5 sm:py-16 rounded-[20px] sm:rounded-[30px] shadow-lg w-[85%] sm:w-[70%] lg:w-[70%] relative `}
                onClick={(e) => e.stopPropagation()}
              >
                <button className='absolute top-[10px] right-[8px] sm:right-[20px] pointer-events-auto inline-flex cursor-pointer items-center justify-center p-1 text-black text-body font-medium lg:text-rd-body-02 ' onClick={() =>
                setSubmitForm((prevState) => ({ ...prevState, data: null }))
              } >X</button>
                <div>
                    <img src='/images/suveyPic.png' className='h-[176px] lg:h-[353px] w-[300px] lg:w-[600px] object-cover ' alt="Take the Suvey"/>
                </div>
                <div className='max-w-[300px] lg:max-w-[400px] h-full flex flex-col gap-[15px] text-center lg:text-left '>
                    <p className="text-[#5C5C5C] text-body font-medium lg:text-rd-body-02 ">Thank you for taking the first step toward joining AIESEC! Your registration was successful.</p>
                    <p className="text-[#5C5C5C] text-body font-medium lg:text-rd-body-02 ">Because your voice matters, we would like you to spare a few minutes to take the Youth Signal Survey.</p>
                    <Link className="pointer-events-auto inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-pill bg-aiesec-blue px-6 py-3 text-body font-medium leading-[19px] text-white transition-colors hover:bg-aiesec-blue/90 lg:h-17 lg:min-w-[191px] lg:px-8 lg:py-4 lg:text-rd-body-02 lg:leading-normal mt-[20px] " href="https://bit.ly/YSS_2026">Take the Survey</Link>
                </div>
              </div>
            </div>
          ) : (
            <form
              id="memberDetails"
              ref={formRef}
              onSubmit={(e) => {
                e.preventDefault();
              }}
            >
              <div className={`${classes.error}`}>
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
              <div className="flex flex-col gap-5">
                <h3 className="font-bold text-[32px] text-[#037EF3]">
                  Personal Information
                </h3>
                <div className={`${classes.One} flex flex-col md:flex-row`}>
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
                      placeholder="Last name"
                      value={formData.last_name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className={`${classes.One} flex flex-col md:flex-row`}>
                  <div
                    className={`${`${classes.oneChild}`}`}
                    data-error={!!formErrors.dobError}
                  >
                    {/* <label htmlFor="dbirth" className="font-bold">
                      Date of Birth
                    </label> */}
                    <input
                      type="date"
                      id="dob"
                      name="dob"
                      placeholder="Date of Birth"
                      value={formData.dob}
                      onChange={handleChange}
                      required
                    />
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
              <div className="flex flex-col gap-5">
                <h3 className="font-bold text-3xl md:text-[32px] text-[#037EF3]">
                  Academic Information
                </h3>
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
                    value={formData.school_location}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                    Location of academic institution
                    </option>
                    {cities.map((city) => (
                      <option value={city}>{city}</option>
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
                        : formData.school_location === 'Others'
                          ? 'none'
                          : 'block',
                  }}
                >
                  {/* Academic Institution Dropdown */}
                  {/* <label htmlFor="location" className="font-bold">
                    
                  </label> */}
                  <select
                    id="name_of_school"
                    name="name_of_school"
                    value={formData.name_of_school}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Name of Academic Institution
                    </option>
                    {formData?.school_location &&
                      universities[formData.school_location].map((city) => (
                        <option value={city}>{city}</option>
                      ))}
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
                  style={{
                    display:
                      formData.academic_situation === 'graduate'
                        ? 'none'
                        : formData.school_location === 'Others'
                          ? 'block'
                          : 'none',
                  }}
                >
                  <label htmlFor="institution" className="font-bold">
                    Can't find your State or University here? Please tell us.
                  </label>
                  <input
                    type="text"
                    id="other_names"
                    name="other_names"
                    placeholder="Covenant University, Ogun state"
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
              <div className="flex flex-col gap-5">
                <h3 className="font-bold text-[32px] text-[#037EF3]">
                  Personal Interests
                </h3>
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
                    aria-label="What skills do you have?"
                    placeholder="What skills do you have?*"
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
                    className="registration-dropdown"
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
                disabled={submitForm?.isLoading}
                onClick={() => handleSubmit()}
                loading={submitForm?.isLoading}
              >
                {' '}
                Send Application{' '}
              </Button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default FormContainer;
