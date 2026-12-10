import { Stethoscope } from "lucide-react";
import Phone from "@/components/mockups/Phone";
import Zoom from "@/components/mockups/Zoom";
import callSoonPhone from "@/assets/telehealth/home-call-in-5-minutes-phone.png";
import incomingCallPhone from "@/assets/telehealth/incoming-video-call-phone.png";
import doctorCardZoom from "@/assets/telehealth/doctor-card-zoom.png";
import safariSpirits from "./safariSpirits";
import type { Project } from "./types";

const callSoonAlt =
  "Grace's home five minutes before her appointment: Dr. Jennifer Carter, cardiologist, will call this phone at 10:30 AM, so she just answers it like any other call";

const telehealth: Project = {
  name: "Telehealth",
  kind: "Design challenge",
  icon: Stethoscope,
  caption: "Telehealth for adults over 60 in Kenya, where the doctor calls them.",
  caseStudy: "/work/telehealth",
  theme: {
    tile: "bg-tab-teal",
    tint: "bg-tab-teal-tint",
    stage:
      "bg-telehealth bg-radial-[at_28%_35%] from-telehealth-glow to-transparent",
    caption: "text-paper",
    link: "text-telehealth-label",
    dark: true,
  },
  visual: (
    <>
      <Phone
        src={callSoonPhone}
        alt={callSoonAlt}
        shadow="shadow-telehealth"
        className="absolute top-[10%] left-[6.41%] w-[25.64%]"
      />
      <Phone
        src={incomingCallPhone}
        alt="A video call from Dr. Jennifer Carter for the 10:30 AM appointment, with Answer, Answer with voice only and Can't talk now"
        shadow="shadow-telehealth"
        className="absolute top-[20%] left-[33.33%] w-[25.64%]"
      />
      <Zoom
        src={doctorCardZoom}
        alt="Dr. Jennifer Carter's card: verified, cardiologist, speaks English and Swahili, 12 years, available today at 4:00 PM, KES 1,000 per session, with View profile and Book now"
        shadow="shadow-telehealth"
        className="absolute top-[12.5%] left-[65.38%] w-[26.92%]"
      />
    </>
  ),
  peek: (
    <Phone
      src={callSoonPhone}
      alt={callSoonAlt}
      shadow="shadow-telehealth"
      className="absolute top-[8%] left-[31.67%] w-[63.33%]"
    />
  ),
  next: safariSpirits,
};

export default telehealth;
