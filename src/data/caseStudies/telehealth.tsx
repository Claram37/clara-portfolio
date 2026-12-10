import {
  Accessibility,
  BookOpenText,
  CircleAlert,
  ClipboardCheck,
  FlaskConical,
  House,
  IdCard,
  Info,
  Lightbulb,
  MessagesSquare,
  PhoneIncoming,
  PhoneMissed,
  Route,
  Sparkles,
  Users,
} from "lucide-react";
import concernsScreen from "@/assets/telehealth/explorations/concept-a-whats-troubling-you.png";
import whoCanHelpScreen from "@/assets/telehealth/explorations/concept-a-who-can-help.png";
import tapAndSpeakScreen from "@/assets/telehealth/explorations/concept-b-tap-and-speak.png";
import listeningScreen from "@/assets/telehealth/explorations/concept-b-listening.png";
import stepOneScreen from "@/assets/telehealth/explorations/concept-c-step-1.png";
import stepTwoScreen from "@/assets/telehealth/explorations/concept-c-step-2.png";
import joinNowScreen from "@/assets/telehealth/explorations/concept-d-join-now.png";
import checkDevicesScreen from "@/assets/telehealth/explorations/wire-4b-check-before-joining.png";
import Directions from "@/components/telehealth/Directions";
import Links from "@/components/telehealth/Links";
import Patients from "@/components/telehealth/Patients";
import telehealth from "@/data/projects/telehealth";
import type { TelehealthCaseStudy } from "@/data/projects/types";

const telehealthCaseStudy: TelehealthCaseStudy = {
  project: telehealth,
  intro:
    "A telehealth service for adults over 60 in Kenya. First-time and returning patients start in different places, and both end up answering the same call from their doctor.",
  details: [
    { label: "Role", value: "Product Designer" },
    { label: "Type", value: telehealth.kind },
    { label: "Platform", value: "Mobile app" },
    { label: "For", value: "Adults 60+ in Kenya" },
    { label: "Year", value: "2026" },
  ],
  chapters: [
    {
      id: "overview",
      label: "Overview",
      icon: Info,
      title: "The short version",
      body: [
        "A telehealth service in Kenya that helps adults over 60 find a doctor, book and attend a consultation, and understand what to do next.",
        "It supports two kinds of patients. First-time patients browse available doctors, with a guide for when they're unsure whom to choose. Returning patients go straight back to the doctors they've seen and rebook.",
      ],
      content: (
        <Links
          links={[
            {
              label: "Open the interactive prototype",
              href: "https://claude.ai/artifact/3XCVE1Y4pVHnT6ydVbp41B#first-visit",
            },
            {
              label: "Figma prototype",
              href: "https://www.figma.com/proto/Fk4Ox3wTrcqHQHz7RHdaY4/Telehealth-app?node-id=101-4370&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=101%3A4370&show-proto-sidebar=1",
            },
            {
              label: "Figma design",
              href: "https://www.figma.com/design/Fk4Ox3wTrcqHQHz7RHdaY4/Telehealth-app?node-id=0-1",
            },
          ]}
        />
      ),
      rows: {
        items: [
          {
            name: "Primary user",
            text: "Independent adults aged 60 and over.",
          },
          {
            name: "Supporting user",
            text: "A family member or caregiver, who helps now and then without taking away the patient's independence.",
          },
          {
            name: "Scope",
            text: "General practitioners and specialists, in a mobile-first app.",
          },
          {
            name: "Core promise",
            text: "Access healthcare professionals with confidence, without unnecessary complexity.",
          },
          {
            name: "Left out",
            text: "Emergency care, the caregiver's own flow, full health records, billing and in-person appointments, to keep the focus on the remote consultation.",
          },
        ],
      },
    },
    {
      id: "problem",
      label: "The problem",
      icon: CircleAlert,
      title: "Healthcare gets harder to reach with age",
      body: [
        "Accessing healthcare can get harder as people grow older, particularly when they're managing recurring health concerns or attending regular consultations.",
        "Even older adults who use their smartphones independently can find digital healthcare intimidating: complicated booking, unfamiliar medical terms, language barriers and uncertainty about how a virtual consultation works.",
      ],
      quote:
        "How might we make accessing and completing remote healthcare consultations simple, accessible and trustworthy for older adults, while preserving their independence?",
      rows: {
        label: "Pain points",
        items: [
          {
            name: "Reading",
            text: "Small text and dense information make screens hard to read.",
          },
          {
            name: "Tapping",
            text: "Reduced dexterity and complicated navigation make tasks hard to complete.",
          },
          {
            name: "Choosing a doctor",
            text: "Medical specialisations are hard to understand, and qualifications hard to judge.",
          },
          {
            name: "Booking",
            text: "Fear of making a mistake or booking the wrong appointment creates hesitation.",
          },
          {
            name: "Remembering",
            text: "Appointment dates, times and joining instructions are easy to forget.",
          },
          {
            name: "Connecting",
            text: "Poor connectivity or trouble joining a call can interrupt the consultation.",
          },
          {
            name: "Afterwards",
            text: "The doctor's recommendations are easily forgotten.",
          },
          {
            name: "Language",
            text: "Medical terms and an unfamiliar language make health information hard to understand.",
          },
        ],
      },
      columns: {
        label: "What I prioritised",
        items: [
          {
            title: "Finding and booking a doctor",
            text: "Browsing doctors, understanding their specialisations and booking with confidence, with guidance for patients who are unsure and quick rebooking for returning ones.",
          },
          {
            title: "Attending the consultation",
            text: "Clear confirmations, the doctor's details, reminders and simple joining instructions.",
          },
          {
            title: "Understanding what happens next",
            text: "An accessible summary of the doctor's recommendations and follow-up instructions, with reminders where they're needed.",
          },
        ],
      },
    },
    {
      id: "research",
      label: "Research",
      icon: BookOpenText,
      title: "What I learned",
      body: [
        "I reviewed research on older adults' use of telehealth, accessibility and conversational interfaces, then studied three telehealth services in Kenya.",
      ],
      rows: {
        label: "Three lessons",
        items: [
          {
            name: "Accessibility is the whole journey",
            text: "A review of 57 studies on older adults and telehealth (JMIR, 2020) found barriers in technical skill, cost, sight and hearing, support, privacy and trust. A simple-looking interface isn't enough: everything from finding a doctor to joining the call has to be accessible.",
          },
          {
            name: "People communicate differently",
            text: "The WHO and ITU's 2024 toolkit for accessible telehealth calls for services that fit different needs: readable content, clear instructions, other ways to interact and optional help.",
          },
          {
            name: "Voice can't be the only way in",
            text: "Voice and conversation can make technology more approachable, but recent reviews point to speech-recognition errors, trouble hearing replies and privacy concerns. Voice can help some older adults, but nothing important should depend on it.",
          },
        ],
      },
      columns: {
        label: "Three services I studied",
        items: [
          {
            title: "MYDAWA",
            text: "Patients book a free consultation and a licensed provider phones them, so there's no video call to find their way through.",
            note: "It led to the doctor calling the patient.",
          },
          {
            title: "Doctor in My Pocket",
            text: "Patients browse verified doctors by specialty, language and availability, see the fee before booking, and switch to audio when the internet is unreliable.",
            note: "It made browsing the main way to find a doctor, and shaped the doctor cards, the returning patient's homepage and the audio-only option.",
          },
          {
            title: "Hudumiwa",
            text: "Verified doctors by video, voice or chat, with digital prescriptions and mobile-money payments.",
            note: "It backed a choice of video, voice or an ordinary phone call, and a guide with tap-to-reply answers.",
          },
        ],
      },
    },
    {
      id: "patients",
      label: "Two patients",
      icon: Users,
      title: "One new to telehealth, one coming back",
      body: [
        "Both are independent, use their phones every day and may sometimes ask family for help. What sets them apart is whether they've used the service before.",
      ],
      content: (
        <Patients
          patients={[
            {
              name: "Grace, 68",
              tag: "First visit",
              card: "bg-telehealth-tint",
              about:
                "Retired teacher in Nairobi. Uses WhatsApp, calls and the internet on her Android phone.",
              text: "She has never had a virtual consultation and usually visits a clinic. She needs to know she's chosen a genuine doctor and booked the right appointment.",
              goal: "Complete her first consultation on her own, confident in her doctor and the instructions she gets.",
            },
            {
              name: "David, 72",
              tag: "Returning",
              card: "bg-surface",
              about:
                "Retired accountant. Makes calls, uses WhatsApp and joins video calls on his Android phone.",
              text: "He has already seen a general practitioner on the service, and prefers booking with a doctor he knows, without searching again.",
              goal: "Rebook a familiar doctor quickly, and manage his follow-ups without unnecessary steps.",
            },
          ]}
        />
      ),
    },
    {
      id: "directions",
      label: "Directions",
      icon: Route,
      title: "Four early directions",
      body: [
        "Before the high-fidelity designs, I explored different ways to find a doctor, book and join the consultation.",
      ],
      content: (
        <Directions
          directions={[
            {
              title: "Pick what's troubling you",
              verdict: "Partly kept",
              kept: true,
              text: "Patients picked what was troubling them, and we recommended a doctor with free times. It lives on in the specialisations and the helper, where patients choose a kind of doctor rather than a symptom.",
              screens: [
                {
                  src: concernsScreen,
                  alt: "An early home screen asking What is troubling you?, with tiles for joints and back, heart and blood pressure, sugar levels, breathing and chest, stomach and digestion, eyes and ears, and I'm not sure.",
                },
                {
                  src: whoCanHelpScreen,
                  alt: "Who can help with joints and back?, recommending a General Doctor (GP), with an orthopaedic doctor as the other option.",
                },
              ],
            },
            {
              title: "Speak your symptoms",
              verdict: "Dropped",
              kept: false,
              text: "Patients described their symptoms aloud, and we recommended a doctor. Speech-recognition errors and hearing difficulties made voice too risky as the only input.",
              screens: [
                {
                  src: tapAndSpeakScreen,
                  alt: "What is troubling you?, with a large microphone button to tap and speak in English or Kiswahili, and Type it instead.",
                },
                {
                  src: listeningScreen,
                  alt: "Listening, with the words heard so far: My knee has been hurting for three weeks. It is worse when I climb the stairs.",
                },
              ],
            },
            {
              title: "Answer step by step",
              verdict: "Kept as an option",
              kept: true,
              text: "Patients answered questions one at a time, then saw doctors with free times. It became the booking helper, an optional guide rather than the main flow, which would slow down patients who already know what they want.",
              screens: [
                {
                  src: stepOneScreen,
                  alt: "Step 1 of 5, What do you need help with?: a new health problem, a problem I already have, or a check-up or medicine review.",
                },
                {
                  src: stepTwoScreen,
                  alt: "Step 2 of 5, What kind of doctor do you need?: a General Doctor (GP) or a specialist.",
                },
              ],
            },
            {
              title: "Join the call yourself",
              verdict: "Replaced",
              kept: false,
              text: "Patients joined the call at the appointment time, after testing their camera and sound. Testing devices and joining on time added the complexity I was trying to remove, so now the doctor calls.",
              screens: [
                {
                  src: joinNowScreen,
                  alt: "A home screen with the appointment starting and a Join video call button, and a note that the doctor will phone if the video doesn't work.",
                },
                {
                  src: checkDevicesScreen,
                  alt: "A wireframe of Get ready: a camera preview, a camera check, a microphone check and Join now.",
                },
              ],
            },
          ]}
        />
      ),
    },
    {
      id: "homepages",
      label: "Homepages",
      icon: House,
      title: "A homepage for each patient",
      before: "Six decisions I made",
      body: [
        "The homepage changes with the patient's history. First-time patients see a prominent Find a doctor and the specialisations. Returning patients see their upcoming appointment and the doctors they've seen, ready to book again.",
      ],
      columns: {
        items: [
          {
            title: "Considered",
            text: "One homepage for everyone, or taking every patient straight to the doctor directory.",
          },
          {
            title: "Why",
            text: "First-time patients need guidance to find a doctor, while returning patients should reach a familiar doctor without repeating that search.",
          },
          {
            title: "Trade-off",
            text: "Two homepage states and the logic behind them, but each homepage fits the patient's immediate goal.",
          },
        ],
      },
    },
    {
      id: "doctor-cards",
      label: "Doctor cards",
      icon: IdCard,
      title: "Everything needed to book is on the card",
      body: [
        "Each card shows the doctor's photo and name, a verified badge, their specialisation, years of experience, languages, fee and next free time, with a prominent Book now.",
      ],
      columns: {
        items: [
          {
            title: "Considered",
            text: "Asking patients to open the full profile before they could book.",
          },
          {
            title: "Why",
            text: "Patients see what they need at a glance and book without extra taps or a wall of text. The verified badge helps them trust a doctor they haven't met.",
          },
          {
            title: "Trade-off",
            text: "Deciding what belonged on the card was tricky, and it made the cards denser. A clear hierarchy keeps them easy to scan.",
          },
        ],
      },
    },
    {
      id: "booking-helper",
      label: "Booking helper",
      icon: MessagesSquare,
      title: "A guide, one tap away",
      body: [
        "Browsing doctors is the main way in. A booking helper is there for any patient who's unsure whom to see, or wants to book without scrolling the whole directory.",
        "It asks one question at a time, and patients answer by tapping a reply, so they never have to type, speak or listen.",
      ],
      columns: {
        items: [
          {
            title: "Considered",
            text: "A directory with no help, a chatbot patients had to go through before seeing any doctors, and replying by voice or by typing.",
          },
          {
            title: "Why",
            text: "Patients choose how they find a doctor, and tapping a reply works for everyone. The research found speech-recognition errors and hearing difficulties are common for older adults using voice assistants.",
          },
          {
            title: "Trade-off",
            text: "Tapping through questions takes more steps than saying what you need in one sentence, and offering both ways adds to the interface. I'd test voice as an optional input, not a replacement.",
          },
        ],
      },
    },
    {
      id: "the-call",
      label: "The call",
      icon: PhoneIncoming,
      title: "At the appointment time, the doctor calls",
      body: [
        "The doctor calls the patient through the app. The call rings like any other and shows the doctor's name, photo and specialisation, and the patient answers with video or voice only.",
        "Reminders before the appointment say who will call, and when.",
      ],
      columns: {
        items: [
          {
            title: "Considered",
            text: "Patients joining a video call themselves at the appointment time, after allowing and testing their camera and microphone.",
          },
          {
            title: "Why",
            text: "Answering a call is something patients already do every day. Joining on time, granting permissions and testing devices added the complexity I was trying to remove.",
          },
          {
            title: "Trade-off",
            text: "Patients don't choose the exact moment the call comes, and some may ignore a caller they don't recognise. Reminders with the doctor's name and number, and notices when a doctor is late, reduce this. It also puts the work of calling and retrying on the doctor.",
          },
        ],
      },
    },
    {
      id: "missed-calls",
      label: "Missed calls",
      icon: PhoneMissed,
      title: "A missed call doesn't lose the visit",
      body: [
        "If the call doesn't connect, the appointment isn't lost: every way it can fail leads back to the consultation.",
      ],
    },
    {
      id: "afterwards",
      label: "Afterwards",
      icon: ClipboardCheck,
      title: "One summary, with the reminders set",
      body: [
        "After the call, the doctor's notes arrive as a summary in plain language: recommendations, prescriptions where needed, and follow-up instructions.",
        "Patients set every reminder in one tap, for their medication and for booking the follow-up, so nothing depends on their memory.",
      ],
      columns: {
        items: [
          {
            title: "Considered",
            text: "Giving patients a transcript of the consultation.",
          },
          {
            title: "Why",
            text: "A transcript would be too dense to take in. Patients need to come back to the instructions and understand them, rather than rely on their memory.",
          },
        ],
      },
    },
    {
      id: "accessibility",
      label: "Accessibility",
      icon: Accessibility,
      title: "Built for older eyes and hands",
      body: [
        "Older adults may have reduced vision or dexterity, or forget what they were told, so these shaped every screen.",
      ],
      rows: {
        items: [
          {
            name: "Type",
            text: "Body text is set in Atkinson Hyperlegible, a typeface designed for readers with low vision, with Inter for headings and buttons. Information comes in short sections under clear headings, and doctors' names, dates and times stand out.",
          },
          {
            name: "Contrast",
            text: "Text meets WCAG 2.2 AA: body text on white is 17.7:1, secondary text 7.6:1 and white on the teal buttons 6.0:1. Icons and outlines meet 3:1, and statuses use words and icons as well as colour.",
          },
          {
            name: "Touch targets",
            text: "Large buttons, well-spaced dates and times, and a Book now that's easy to tap. No action depends on a small icon alone.",
          },
          {
            name: "Fewer steps",
            text: "The date and time are picked on one screen, dates as cards and times grouped into morning, afternoon and evening, with a review before confirming.",
          },
          {
            name: "Feedback",
            text: "Unmistakable confirmations, clear error messages, and a notice when a doctor is late or a call is missed.",
          },
          {
            name: "Afterwards",
            text: "A summary with clear headings that keeps recommendations, prescriptions and follow-up apart, which patients can come back to.",
          },
        ],
      },
    },
    {
      id: "testing",
      label: "Testing",
      icon: FlaskConical,
      title: "How I'd test it",
      body: [
        "I'd run moderated, task-based tests with the interactive prototype, with participants thinking aloud, to find out whether older adults can complete the whole journey on their own.",
      ],
      rows: {
        items: [
          {
            name: "Who",
            text: "5 or 6 adults aged 60 and over, with different levels of digital confidence and accessibility needs, ideally including a few who've had a virtual consultation before.",
          },
          {
            name: "Tasks",
            text: "Book a first consultation, rebook a doctor seen before, then attend a consultation, find the next steps and set the reminders.",
          },
          {
            name: "Success",
            text: "Patients book without significant help, most from the card without opening the profile, know how they'll attend, and understand their instructions afterwards.",
          },
          {
            name: "Measures",
            text: "In each task: completion, time, errors, hints needed, confidence and hesitation. After launch: completed bookings, rebookings from Book again, calls answered first time, visits finished by phone call, missed appointments and summaries with reminders set.",
          },
        ],
      },
      columns: {
        label: "If the research says otherwise",
        items: [
          {
            title: "Kiswahili speakers struggle",
            text: "Add a language choice at the start, and begin in Kiswahili.",
          },
          {
            title: "Browsing beats the guide",
            text: "Make the guide less prominent, and improve search and filters.",
          },
          {
            title: "Tap-to-reply is hard",
            text: "Prioritise voice and typed answers.",
          },
          {
            title: "Summaries are hard to follow",
            text: "Simplify their structure, language and presentation.",
          },
        ],
      },
    },
    {
      id: "improve",
      label: "What I'd improve",
      icon: Lightbulb,
      title: "I'd test the incoming call first",
      body: [
        "It's designed to feel familiar, but I haven't yet validated whether older adults will recognise the caller, know how to answer, or know what to do if they miss it. Booking an appointment doesn't guarantee a patient can attend it.",
      ],
      rows: {
        label: "Weaknesses and risks",
        items: [
          {
            name: "English only",
            text: "Patients who don't read English well can't use the app on their own, even though they can choose a doctor who speaks Kiswahili. For a Kenyan service, this is the biggest gap.",
          },
          {
            name: "Several taps",
            text: "Tap-to-reply makes the helper usable by everyone, but it adds steps before booking and depends on reading the screen. Optional voice input could help with both, and it's one of the first things I'd test.",
          },
          {
            name: "Choosing a specialist",
            text: "Even with plain-language labels and the guide, some patients won't know which doctor they need. The guide must also stay within its limits and never make clinical decisions.",
          },
        ],
      },
    },
    {
      id: "ai",
      label: "Use of AI",
      icon: Sparkles,
      title: "How I used AI",
      body: [
        "I used Claude and ChatGPT to explore ideas and research, and Claude to build the interactive prototype from my Figma designs.",
      ],
      rows: {
        items: [
          {
            name: "Research",
            text: "Getting to useful studies, accessibility guidelines and comparable telehealth platforms quickly.",
          },
          {
            name: "Exploring",
            text: "Trying an idea for a screen took little time, so I could compare several options side by side and see what wouldn't work before choosing one.",
          },
          {
            name: "Prototype",
            text: "Claude built the interactive prototype from my Figma designs and the interactions I described. Going through the whole journey with realistic timing showed whether every edge case returns to the main flow.",
          },
          {
            name: "What stayed mine",
            text: "Every design decision. I designed all the screens, components, variations and edge cases in Figma, and made the UX decisions myself.",
          },
        ],
      },
    },
  ],
};

export default telehealthCaseStudy;
